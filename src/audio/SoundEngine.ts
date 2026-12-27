/**
 * 100% процедурный саундскейп на Web Audio API (без внешних MP3/WAV):
 * - Алгоритмический стерео-ревербератор (бархатный зал)
 * - Реактивный гармонический riser при удержании кольца в Акте 1
 * - Тёплый дышащий эмбиент-пэд (Fmaj9), реагирующий на скорость вращения 3D-сердца
 * - Приглушённый физиологический двойной удар сердца (lub-dub)
 * - Кристальные гармонические перезвоны при тапах и фейерверке в Акте 3
 */
export class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private reverbNode: ConvolverNode | null = null;
  private padFilter: BiquadFilterNode | null = null;
  private padBus: GainNode | null = null;
  private chargeGain: GainNode | null = null;
  private chargeFilter: BiquadFilterNode | null = null;

  private isMuted = false;
  private isSoundscapeActive = false;
  private chimeStep = 0;
  private actMode: 1 | 2 | 3 = 1;
  private lastFocusTickMs = 0;

  // F-Lydian / Fmaj9 crystalline scale (Hz)
  private readonly chimeScale = [
    523.25, // C5
    587.33, // D5
    659.25, // E5
    698.46, // F5
    783.99, // G5
    880.0, // A5
    1046.5, // C6
    1174.66, // D6
    1318.51, // E6
  ];

  /**
   * Вызывается строго внутри первого пользовательского жеста (pointerdown/click),
   * чтобы AudioContext стартовал мгновенно без предупреждений браузера.
   */
  public ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;

    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;

      const ctx = new AudioCtx();
      this.ctx = ctx;

      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.value = -16;
      compressor.knee.value = 22;
      compressor.ratio.value = 3.5;
      compressor.attack.value = 0.015;
      compressor.release.value = 0.25;
      compressor.connect(ctx.destination);

      const master = ctx.createGain();
      master.gain.value = this.isMuted ? 0 : 0.82;
      master.connect(compressor);
      this.masterGain = master;

      this.reverbNode = this.createVelvetReverb(ctx, 3.1, 2.4);
      const reverbWet = ctx.createGain();
      reverbWet.gain.value = 0.52;
      this.reverbNode.connect(reverbWet);
      reverbWet.connect(master);

      this.setupChargeVoices(ctx);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    return this.ctx;
  }

  private createVelvetReverb(
    ctx: AudioContext,
    durationSec: number,
    decay: number
  ): ConvolverNode {
    const sampleRate = ctx.sampleRate;
    const length = Math.floor(sampleRate * durationSec);
    const impulse = ctx.createBuffer(2, length, sampleRate);

    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      let prev = 0;
      for (let i = 0; i < length; i++) {
        const t = i / length;
        // Smooth low-passed noise tail for warm studio hall character
        const white = Math.random() * 2 - 1;
        prev = prev * 0.74 + white * 0.26;
        const env = Math.pow(1 - t, decay) * (1 - Math.exp(-i / (sampleRate * 0.018)));
        data[i] = prev * env * 0.65;
      }
    }

    const convolver = ctx.createConvolver();
    convolver.buffer = impulse;
    return convolver;
  }

  private setupChargeVoices(ctx: AudioContext): void {
    if (!this.masterGain || !this.reverbNode) return;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 200;
    filter.Q.value = 2.2;

    const gain = ctx.createGain();
    gain.gain.value = 0.0001;

    filter.connect(gain);
    gain.connect(this.masterGain);
    gain.connect(this.reverbNode);

    const freqs = [174.61, 261.63, 392.0]; // F3, C4, G4 fifth-stack shimmer
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 1 ? 'triangle' : 'sine';
      osc.frequency.value = f;
      osc.detune.value = (idx - 1) * 5;
      const vGain = ctx.createGain();
      vGain.gain.value = idx === 2 ? 0.14 : 0.24;
      osc.connect(vGain);
      vGain.connect(filter);
      osc.start();
    });

    this.chargeFilter = filter;
    this.chargeGain = gain;
  }

  /**
   * Плавный звуковой подъём во время удержания кольца в Акте 1 (0..1)
   */
  public setHoldProgress(progress: number): void {
    const ctx = this.ctx;
    if (!ctx || !this.chargeGain || !this.chargeFilter) return;

    const clamped = Math.max(0, Math.min(1, progress));
    const now = ctx.currentTime;

    if (clamped <= 0.005) {
      this.chargeGain.gain.setTargetAtTime(0.0001, now, 0.08);
      this.chargeFilter.frequency.setTargetAtTime(190, now, 0.1);
    } else {
      const targetGain = 0.02 + clamped * 0.14;
      const targetFreq = 210 + Math.pow(clamped, 1.55) * 1450;
      this.chargeGain.gain.setTargetAtTime(targetGain, now, 0.045);
      this.chargeFilter.frequency.setTargetAtTime(targetFreq, now, 0.045);
    }
  }

  /**
   * Запускает основной атмосферный саундскейп в момент разблокировки (Акт 1 -> Акт 2)
   */
  public startAmbientSoundscape(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || !this.reverbNode) return;

    // Fade out charge riser cleanly
    this.setHoldProgress(0);

    if (!this.isSoundscapeActive) {
      this.isSoundscapeActive = true;
      this.actMode = 2;

      const padFilter = ctx.createBiquadFilter();
      padFilter.type = 'lowpass';
      padFilter.frequency.value = 260;
      padFilter.Q.value = 0.85;

      const padBus = ctx.createGain();
      padBus.gain.setValueAtTime(0.0001, ctx.currentTime);
      padBus.gain.exponentialRampToValueAtTime(0.22, ctx.currentTime + 2.6);

      padFilter.connect(padBus);
      padBus.connect(this.masterGain);
      padBus.connect(this.reverbNode);

      // Slow breathing LFO on the ambient pad filter
      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.095;
      const lfoDepth = ctx.createGain();
      lfoDepth.gain.value = 135;
      lfo.connect(lfoDepth);
      lfoDepth.connect(padFilter.frequency);
      lfo.start();

      // Warm Fmaj9 chord voicing: F2, C3, F3, A3, E4, G4
      const voices: Array<{ freq: number; type: OscillatorType; detune: number; level: number }> = [
        { freq: 87.31, type: 'sine', detune: -3, level: 0.34 },
        { freq: 130.81, type: 'sine', detune: 4, level: 0.24 },
        { freq: 174.61, type: 'triangle', detune: -6, level: 0.18 },
        { freq: 220.0, type: 'triangle', detune: 5, level: 0.15 },
        { freq: 329.63, type: 'sine', detune: -4, level: 0.11 },
        { freq: 392.0, type: 'sine', detune: 7, level: 0.08 },
      ];

      voices.forEach((v) => {
        const osc = ctx.createOscillator();
        osc.type = v.type;
        osc.frequency.value = v.freq;
        osc.detune.value = v.detune;

        const vGain = ctx.createGain();
        vGain.gain.value = v.level;

        osc.connect(vGain);
        vGain.connect(padFilter);
        osc.start();
      });

      padFilter.frequency.setTargetAtTime(520, ctx.currentTime + 0.2, 1.4);

      this.padFilter = padFilter;
      this.padBus = padBus;
    }

    // Blooming crystalline arpeggio on unlock
    const unlockNotes = [349.23, 440.0, 523.25, 659.25, 783.99, 1046.5];
    unlockNotes.forEach((freq, i) => {
      this.scheduleCrystalVoice(freq, 0.07 + i * 0.085, 0.095 - i * 0.008, (i - 2.5) * 0.22);
    });
  }

  /**
   * Модулирует яркость эмбиент-пэда от угловой скорости вращения сердца (0..1)
   */
  public setMotionEnergy(energy: number): void {
    if (!this.ctx || !this.padFilter || !this.isSoundscapeActive) return;
    const clamped = Math.max(0, Math.min(1, energy));
    const baseCutoff = this.actMode === 3 ? 640 : 490;
    const targetCutoff = baseCutoff + clamped * 680;
    this.padFilter.frequency.setTargetAtTime(targetCutoff, this.ctx.currentTime, 0.14);
  }

  public setActMode(act: 1 | 2 | 3): void {
    this.actMode = act;
    if (!this.ctx || !this.padBus || !this.padFilter) return;
    const now = this.ctx.currentTime;
    if (act === 3) {
      this.padBus.gain.setTargetAtTime(0.25, now, 0.8);
      this.padFilter.frequency.setTargetAtTime(660, now, 0.9);
      // Gentle ethereal transition chord shimmer
      [523.25, 659.25, 880.0, 1046.5].forEach((f, idx) => {
        this.scheduleCrystalVoice(f, idx * 0.12, 0.065, (idx - 1.5) * 0.28);
      });
    } else if (act === 2) {
      this.padBus.gain.setTargetAtTime(0.22, now, 0.6);
      this.padFilter.frequency.setTargetAtTime(490, now, 0.7);
    }
  }

  /**
   * Мягкий реалистичный двойной удар сердца (lub-dub), синхронизированный с 3D-сердцем
   */
  public triggerHeartbeat(phase: 'lub' | 'dub'): void {
    const ctx = this.ctx;
    if (!ctx || !this.masterGain || !this.isSoundscapeActive || this.isMuted) return;

    const now = ctx.currentTime;
    const isLub = phase === 'lub';
    const intensityScale = this.actMode === 3 ? 0.55 : 1.0;

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    const startFreq = isLub ? 68 : 56;
    const endFreq = isLub ? 33 : 29;
    const duration = isLub ? 0.16 : 0.13;

    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);

    // Subtle warm body harmonic
    const bodyOsc = ctx.createOscillator();
    bodyOsc.type = 'triangle';
    bodyOsc.frequency.setValueAtTime(startFreq * 1.5, now);
    bodyOsc.frequency.exponentialRampToValueAtTime(endFreq * 1.25, now + duration * 0.85);

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.value = isLub ? 118 : 98;
    lowpass.Q.value = 1.1;

    const env = ctx.createGain();
    const peak = (isLub ? 0.26 : 0.17) * intensityScale;
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peak, now + 0.016);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration + 0.05);

    const bodyGain = ctx.createGain();
    bodyGain.gain.value = 0.22;

    osc.connect(lowpass);
    bodyOsc.connect(bodyGain);
    bodyGain.connect(lowpass);
    lowpass.connect(env);
    env.connect(this.masterGain);

    osc.start(now);
    bodyOsc.start(now);
    osc.stop(now + duration + 0.07);
    bodyOsc.stop(now + duration + 0.07);
  }

  /**
   * Мелодичная кристальная нота при касании сердца
   */
  public playInteractiveChime(pan = 0): void {
    if (!this.ctx || this.isMuted) return;
    const note = this.chimeScale[this.chimeStep % this.chimeScale.length];
    const shimmerOctave = this.chimeScale[(this.chimeStep + 4) % this.chimeScale.length];
    this.chimeStep++;

    this.scheduleCrystalVoice(note, 0, 0.095, pan);
    this.scheduleCrystalVoice(shimmerOctave * 2, 0.035, 0.028, -pan * 0.6);
  }

  /**
   * Эфирный перелив при 3D-морфинге между Сердцем, Галактикой и Бесконечностью
   */
  public playMorphTransition(modeIndex: number): void {
    if (!this.ctx || this.isMuted) return;
    const chords: number[][] = [
      [349.23, 440.0, 523.25, 659.25], // Сердце (Fmaj7)
      [392.0, 523.25, 587.33, 783.99], // Галактика (Gsus4/C)
      [440.0, 523.25, 659.25, 880.0], // Бесконечность (Am7/F)
    ];
    const notes = chords[modeIndex % chords.length];
    notes.forEach((freq, idx) => {
      this.scheduleCrystalVoice(freq, idx * 0.055, 0.058, (idx - 1.5) * 0.3);
    });
  }

  /**
   * Тончайший стеклянный микро-отклик при смене языка в пространственном сканере
   */
  public playLanguageFocusTick(): void {
    if (!this.ctx || this.isMuted || !this.isSoundscapeActive) return;
    const nowMs = performance.now();
    if (nowMs - this.lastFocusTickMs < 260) return;
    this.lastFocusTickMs = nowMs;

    const note = this.chimeScale[(this.chimeStep++) % this.chimeScale.length];
    this.scheduleCrystalVoice(note * 2, 0, 0.016, 0);
  }

  /**
   * Праздничный каскад перезвонов для кнопки «Отправить искру ✦»
   */
  public playSparkCascade(): void {
    if (!this.ctx || this.isMuted) return;
    const pattern = [523.25, 659.25, 783.99, 880.0, 1046.5, 1318.51, 1567.98];
    pattern.forEach((freq, idx) => {
      const pan = Math.sin(idx * 1.3) * 0.55;
      this.scheduleCrystalVoice(freq, idx * 0.068, 0.082 - idx * 0.006, pan);
    });
  }

  private scheduleCrystalVoice(
    freq: number,
    delaySec: number,
    peakGain: number,
    panValue = 0
  ): void {
    const ctx = this.ctx;
    if (!ctx || !this.masterGain || !this.reverbNode) return;

    const start = ctx.currentTime + Math.max(0, delaySec);
    const decay = 1.65;

    const fundamental = ctx.createOscillator();
    fundamental.type = 'sine';
    fundamental.frequency.setValueAtTime(freq, start);

    // Soft glass harmonic partial (2.995x gives warm celesta/bell shimmer)
    const partial = ctx.createOscillator();
    partial.type = 'sine';
    partial.frequency.setValueAtTime(freq * 2.995, start);

    const partialEnv = ctx.createGain();
    partialEnv.gain.setValueAtTime(0.0001, start);
    partialEnv.gain.linearRampToValueAtTime(peakGain * 0.22, start + 0.006);
    partialEnv.gain.exponentialRampToValueAtTime(0.0001, start + 0.28);

    const mainEnv = ctx.createGain();
    mainEnv.gain.setValueAtTime(0.0001, start);
    mainEnv.gain.linearRampToValueAtTime(Math.max(0.005, peakGain), start + 0.01);
    mainEnv.gain.exponentialRampToValueAtTime(0.0001, start + decay);

    const panner = ctx.createStereoPanner();
    panner.pan.setValueAtTime(Math.max(-0.85, Math.min(0.85, panValue)), start);

    fundamental.connect(mainEnv);
    partial.connect(partialEnv);
    partialEnv.connect(panner);
    mainEnv.connect(panner);

    panner.connect(this.masterGain);
    panner.connect(this.reverbNode);

    fundamental.start(start);
    partial.start(start);
    fundamental.stop(start + decay + 0.05);
    partial.stop(start + 0.32);
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (this.ctx && this.masterGain) {
      const target = this.isMuted ? 0.0001 : 0.82;
      this.masterGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.09);
    }
    return this.isMuted;
  }

  public getMuted(): boolean {
    return this.isMuted;
  }
}
