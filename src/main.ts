import './styles/main.css';
import gsap from 'gsap';

import { CONFIG, formatWithName, getRecipientName, LovePhrase } from './config';
import { initTelegramMiniApp, triggerHaptic } from './utils/telegram';
import { SoundEngine } from './audio/SoundEngine';
import { HeartScene, SculptureMode } from './scene/HeartScene';

const RING_CIRCUMFERENCE = 2 * Math.PI * 64;

class VelvetHeartExperience {
  private readonly appRoot = document.getElementById('app') as HTMLDivElement;
  private readonly canvas = document.getElementById('scene-canvas') as HTMLCanvasElement;

  // Act 1 DOM
  private readonly actIntro = document.getElementById('act-intro') as HTMLElement;
  private readonly introGreeting = document.getElementById('intro-greeting') as HTMLParagraphElement;
  private readonly unlockBtn = document.getElementById('unlock-trigger') as HTMLButtonElement;
  private readonly unlockHint = document.getElementById('unlock-hint') as HTMLParagraphElement;
  private readonly ringProgress = document.getElementById(
    'ring-progress'
  ) as unknown as SVGCircleElement;

  // Top Bar DOM (Language Scanner + Mute)
  private readonly langSpotlight = document.getElementById('lang-spotlight') as HTMLDivElement;
  private readonly spotlightLang = document.getElementById('spotlight-lang') as HTMLSpanElement;
  private readonly spotlightPhrase = document.getElementById('spotlight-phrase') as HTMLSpanElement;
  private readonly soundToggleBtn = document.getElementById('sound-toggle') as HTMLButtonElement;

  // Act 2 DOM
  private readonly gestureHint = document.getElementById('heart-gesture-hint') as HTMLParagraphElement;
  private readonly modeSwitcher = document.getElementById('mode-switcher') as HTMLDivElement;
  private readonly modeButtons = Array.from(
    document.querySelectorAll<HTMLButtonElement>('.mode-btn')
  );
  private readonly readLetterBtn = document.getElementById('btn-read-letter') as HTMLButtonElement;

  // Act 3 DOM
  private readonly actLetter = document.getElementById('act-letter') as HTMLElement;
  private readonly letterCard = document.getElementById('letter-card') as HTMLElement;
  private readonly letterDedication = document.getElementById('letter-dedication') as HTMLElement;
  private readonly letterLinesContainer = document.getElementById('letter-lines') as HTMLDivElement;
  private readonly letterActions = document.querySelector('.letter-actions') as HTMLDivElement;
  private readonly backHeartBtn = document.getElementById('btn-back-heart') as HTMLButtonElement;
  private readonly sendSparkBtn = document.getElementById('btn-send-spark') as HTMLButtonElement;

  private readonly sound = new SoundEngine();
  private readonly scene: HeartScene;

  private currentAct: 1 | 2 | 3 = 1;
  private isTransitioning = false;

  // Hold-to-Unlock state
  private isHolding = false;
  private isAutoCompletingTap = false;
  private holdPointerId: number | null = null;
  private holdStartTime = 0;
  private holdStartX = 0;
  private holdStartY = 0;
  private holdProgress = 0;
  private holdRafId = 0;
  private hapticStage = 0;

  // Auto-transition Act 2 -> Act 3 timer
  private autoClimaxTimer: number | null = null;
  private hasVisitedLetter = false;
  private hasInteractedWithHeart = false;

  // Zentry 3D Card Tilt state
  private cardTargetRotX = 0;
  private cardTargetRotY = 0;
  private cardCurRotX = 0;
  private cardCurRotY = 0;

  constructor() {
    this.populatePersonalizedCopy();

    initTelegramMiniApp(() => {
      this.scene.resize();
    });

    this.scene = new HeartScene(this.canvas, {
      onHeartbeat: (phase) => {
        this.sound.triggerHeartbeat(phase);
      },
      onHeartTap: (panX) => {
        triggerHaptic('light');
        this.sound.playInteractiveChime(panX);
        this.fadeGestureHintOnUse();
        this.deferAutoClimaxIfActive();
      },
      onMotionEnergy: (energy) => {
        this.sound.setMotionEnergy(energy);
        if (energy > 0.25) {
          this.fadeGestureHintOnUse();
        }
      },
      onUserInteract: () => {
        this.deferAutoClimaxIfActive();
      },
      onLanguageFocus: (phrase) => {
        this.updateLanguageSpotlight(phrase);
      },
    });

    this.bindEvents();
    this.setupZentryCardTilt();
    this.setupDesktopCursor();
    this.playIntroEntrance();
  }

  private populatePersonalizedCopy(): void {
    const name = getRecipientName();
    document.title = formatWithName(CONFIG.introGreetingTemplate, name);

    const parts = CONFIG.introGreetingTemplate.split('{name}');
    this.introGreeting.textContent = '';
    if (parts.length === 2) {
      this.introGreeting.append(document.createTextNode(parts[0]));
      const span = document.createElement('span');
      span.className = 'recipient-accent';
      span.textContent = name;
      this.introGreeting.append(span);
      this.introGreeting.append(document.createTextNode(parts[1]));
    } else {
      this.introGreeting.textContent = formatWithName(CONFIG.introGreetingTemplate, name);
    }

    this.unlockHint.textContent = CONFIG.unlockHint;
    this.unlockBtn.setAttribute('aria-label', CONFIG.unlockHint);
    this.letterDedication.textContent = formatWithName(CONFIG.letterDedicationTemplate, name);

    this.letterLinesContainer.innerHTML = '';
    CONFIG.confessionLines.forEach((line, index) => {
      const p = document.createElement('p');
      const isLast = index === CONFIG.confessionLines.length - 1;
      p.className = isLast
        ? 'confession-line confession-line--climax'
        : 'confession-line';
      p.textContent = line;
      this.letterLinesContainer.appendChild(p);
    });

    this.setRingProgress(0);
  }

  private updateLanguageSpotlight(phrase: LovePhrase): void {
    if (this.spotlightPhrase.textContent === phrase.text) return;

    this.spotlightPhrase.classList.add('is-switching');
    this.sound.playLanguageFocusTick();

    window.setTimeout(() => {
      this.spotlightLang.textContent = phrase.lang.toUpperCase();
      this.spotlightPhrase.textContent = phrase.text;
      this.spotlightPhrase.classList.remove('is-switching');
    }, 90);
  }

  private playIntroEntrance(): void {
    gsap.fromTo(
      [this.introGreeting, this.unlockBtn, this.unlockHint],
      { opacity: 0, y: 14, filter: 'blur(8px)' },
      {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 1.1,
        stagger: 0.14,
        ease: 'power3.out',
      }
    );
  }

  private bindEvents(): void {
    const onResize = () => this.scene.resize();
    window.addEventListener('resize', onResize, { passive: true });
    window.visualViewport?.addEventListener('resize', onResize, { passive: true });

    window.addEventListener('contextmenu', (e) => {
      e.preventDefault();
    });

    this.actIntro.addEventListener('pointerdown', this.onIntroPointerDown);
    window.addEventListener('pointerup', this.onIntroPointerUp);
    window.addEventListener('pointercancel', this.onIntroPointerUp);

    this.unlockBtn.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && this.currentAct === 1 && !this.isTransitioning) {
        e.preventDefault();
        this.sound.ensureContext();
        this.autoCompleteUnlock();
      }
    });

    this.soundToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.sound.ensureContext();
      const muted = this.sound.toggleMute();
      this.soundToggleBtn.setAttribute('aria-pressed', String(muted));
      triggerHaptic('soft');
    });

    // Переключение между 3D-скульптурами (Сердце / Галактика / Бесконечность)
    this.modeButtons.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (this.currentAct !== 2) return;

        const mode = Number(btn.dataset.mode || 0) as SculptureMode;
        this.modeButtons.forEach((b) => b.classList.toggle('is-active', b === btn));

        triggerHaptic('medium');
        this.sound.playMorphTransition(mode);
        this.scene.setSculptureMode(mode);
        this.deferAutoClimaxIfActive();
      });
    });

    this.readLetterBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (this.currentAct !== 2 || this.isTransitioning) return;
      triggerHaptic('light');
      this.enterAct3Letter();
    });

    this.backHeartBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (this.currentAct !== 3 || this.isTransitioning) return;
      triggerHaptic('light');
      this.returnToAct2Heart();
    });

    this.sendSparkBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (this.currentAct !== 3) return;
      triggerHaptic('success');
      this.sound.playSparkCascade();
      this.scene.launchCelebrationSparks();

      gsap.fromTo(
        this.letterCard,
        {
          boxShadow:
            '0 30px 95px rgba(255, 110, 158, 0.42), inset 0 1px 0 rgba(255, 240, 220, 0.4)',
        },
        {
          boxShadow:
            '0 30px 85px rgba(0, 0, 0, 0.82), inset 0 1px 0 rgba(255, 255, 255, 0.18)',
          duration: 1.2,
          ease: 'power2.out',
        }
      );
    });
  }

  /**
   * Живой 3D-наклон карточки признания и голографический блик (в духе Zentry)
   */
  private setupZentryCardTilt(): void {
    window.addEventListener(
      'pointermove',
      (e) => {
        if (this.currentAct !== 3) return;
        const rect = this.letterCard.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;

        const relX = (e.clientX - rect.left) / rect.width;
        const relY = (e.clientY - rect.top) / rect.height;

        const clampedX = Math.max(-0.5, Math.min(1.5, relX));
        const clampedY = Math.max(-0.5, Math.min(1.5, relY));

        this.cardTargetRotY = (clampedX - 0.5) * 11;
        this.cardTargetRotX = (0.5 - clampedY) * 10;

        this.letterCard.style.setProperty('--glare-x', `${(clampedX * 100).toFixed(1)}%`);
        this.letterCard.style.setProperty('--glare-y', `${(clampedY * 100).toFixed(1)}%`);
      },
      { passive: true }
    );

    window.addEventListener(
      'pointerup',
      () => {
        this.cardTargetRotX = 0;
        this.cardTargetRotY = 0;
      },
      { passive: true }
    );

    const tiltLoop = () => {
      if (this.currentAct === 3 && !this.isTransitioning) {
        this.cardCurRotX += (this.cardTargetRotX - this.cardCurRotX) * 0.12;
        this.cardCurRotY += (this.cardTargetRotY - this.cardCurRotY) * 0.12;
        this.letterCard.style.transform = `rotateX(${this.cardCurRotX.toFixed(2)}deg) rotateY(${this.cardCurRotY.toFixed(2)}deg)`;
      }
      window.requestAnimationFrame(tiltLoop);
    };
    window.requestAnimationFrame(tiltLoop);
  }

  private readonly onIntroPointerDown = (e: PointerEvent): void => {
    if (this.currentAct !== 1 || this.isTransitioning || this.isAutoCompletingTap) return;
    if (e.target instanceof Element && e.target.closest('#sound-toggle')) return;

    this.sound.ensureContext();
    this.soundToggleBtn.dataset.visible = 'true';

    this.isHolding = true;
    this.holdPointerId = e.pointerId;
    this.holdStartTime = performance.now();
    this.holdStartX = e.clientX;
    this.holdStartY = e.clientY;
    this.hapticStage = 0;

    gsap.killTweensOf(this);
    this.actIntro.classList.add('is-holding');
    this.unlockBtn.classList.add('is-holding');

    triggerHaptic('soft');

    window.cancelAnimationFrame(this.holdRafId);
    this.holdRafId = window.requestAnimationFrame(this.updateHoldLoop);
  };

  private readonly updateHoldLoop = (): void => {
    if (!this.isHolding || this.currentAct !== 1 || this.isTransitioning) return;

    const elapsed = performance.now() - this.holdStartTime;
    const nextProgress = Math.min(1, elapsed / CONFIG.holdDurationMs);
    this.applyHoldProgress(nextProgress);

    if (nextProgress >= 0.32 && this.hapticStage < 1) {
      this.hapticStage = 1;
      triggerHaptic('light');
    } else if (nextProgress >= 0.64 && this.hapticStage < 2) {
      this.hapticStage = 2;
      triggerHaptic('medium');
    } else if (nextProgress >= 0.88 && this.hapticStage < 3) {
      this.hapticStage = 3;
      triggerHaptic('rigid');
    }

    if (nextProgress >= 1) {
      this.isHolding = false;
      this.completeUnlockToAct2();
      return;
    }

    this.holdRafId = window.requestAnimationFrame(this.updateHoldLoop);
  };

  private readonly onIntroPointerUp = (e: PointerEvent): void => {
    if (!this.isHolding || e.pointerId !== this.holdPointerId) return;

    this.isHolding = false;
    this.holdPointerId = null;
    window.cancelAnimationFrame(this.holdRafId);

    if (this.currentAct !== 1 || this.isTransitioning) return;

    const pressDuration = performance.now() - this.holdStartTime;
    const travel = Math.hypot(e.clientX - this.holdStartX, e.clientY - this.holdStartY);

    if ((pressDuration < 340 && travel < 20) || this.holdProgress >= 0.76) {
      this.autoCompleteUnlock();
      return;
    }

    this.actIntro.classList.remove('is-holding');
    this.unlockBtn.classList.remove('is-holding');

    const proxy = { p: this.holdProgress };
    gsap.to(proxy, {
      p: 0,
      duration: 0.45,
      ease: 'power2.out',
      onUpdate: () => {
        if (this.isHolding || this.currentAct !== 1) return;
        this.applyHoldProgress(proxy.p);
      },
    });
  };

  private autoCompleteUnlock(): void {
    if (this.isAutoCompletingTap || this.currentAct !== 1 || this.isTransitioning) return;
    this.isAutoCompletingTap = true;
    this.actIntro.classList.add('is-holding');
    this.unlockBtn.classList.add('is-holding');

    const proxy = { p: this.holdProgress };
    const remainingDuration = Math.max(0.42, (1 - this.holdProgress) * 0.85);

    gsap.to(proxy, {
      p: 1,
      duration: remainingDuration,
      ease: 'power2.inOut',
      onUpdate: () => {
        this.applyHoldProgress(proxy.p);
        if (proxy.p >= 0.55 && this.hapticStage < 2) {
          this.hapticStage = 2;
          triggerHaptic('medium');
        }
      },
      onComplete: () => {
        this.isAutoCompletingTap = false;
        this.completeUnlockToAct2();
      },
    });
  }

  private applyHoldProgress(progress: number): void {
    this.holdProgress = Math.max(0, Math.min(1, progress));
    this.setRingProgress(this.holdProgress);
    this.scene.setHoldProgress(this.holdProgress);
    this.sound.setHoldProgress(this.holdProgress);
  }

  private setRingProgress(progress: number): void {
    const offset = RING_CIRCUMFERENCE * (1 - Math.max(0, Math.min(1, progress)));
    this.ringProgress.style.strokeDashoffset = offset.toFixed(2);
  }

  private completeUnlockToAct2(): void {
    if (this.currentAct !== 1 || this.isTransitioning) return;
    this.isTransitioning = true;
    this.currentAct = 2;
    this.appRoot.dataset.act = '2';

    triggerHaptic('success');
    this.soundToggleBtn.dataset.visible = 'true';
    this.langSpotlight.dataset.visible = 'true';
    this.sound.startAmbientSoundscape();

    this.actIntro.style.pointerEvents = 'none';

    gsap.to(this.unlockBtn, {
      scale: 1.28,
      opacity: 0,
      filter: 'blur(10px)',
      duration: 0.55,
      ease: 'power3.in',
    });

    gsap.to([this.introGreeting, this.unlockHint], {
      opacity: 0,
      y: -10,
      filter: 'blur(8px)',
      duration: 0.48,
      ease: 'power2.in',
      onComplete: () => {
        this.actIntro.style.visibility = 'hidden';
      },
    });

    this.scene.transitionToHeart(() => {
      this.isTransitioning = false;
      this.scheduleAutoClimax(9200);
    });

    gsap.to(this.gestureHint, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      delay: 1.1,
      ease: 'power3.out',
    });

    gsap.to(this.modeSwitcher, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      delay: 1.35,
      ease: 'power3.out',
      onStart: () => {
        this.modeSwitcher.style.pointerEvents = 'auto';
      },
    });

    gsap.to(this.readLetterBtn, {
      opacity: 1,
      y: 0,
      duration: 0.95,
      delay: 1.65,
      ease: 'power3.out',
      onStart: () => {
        this.readLetterBtn.style.pointerEvents = 'auto';
      },
    });
  }

  private fadeGestureHintOnUse(): void {
    if (this.hasInteractedWithHeart) return;
    this.hasInteractedWithHeart = true;
    gsap.to(this.gestureHint, {
      opacity: 0.38,
      duration: 0.8,
      ease: 'power2.out',
    });
  }

  private scheduleAutoClimax(delayMs: number): void {
    this.clearAutoClimax();
    if (this.hasVisitedLetter || this.currentAct !== 2) return;

    this.autoClimaxTimer = window.setTimeout(() => {
      if (this.currentAct !== 2 || this.hasVisitedLetter || this.isTransitioning) return;
      if (this.scene.isUserDragging()) {
        this.scheduleAutoClimax(3200);
        return;
      }
      this.enterAct3Letter();
    }, delayMs);
  }

  private deferAutoClimaxIfActive(): void {
    if (!this.hasVisitedLetter && this.currentAct === 2 && this.autoClimaxTimer !== null) {
      this.scheduleAutoClimax(7800);
    }
  }

  private clearAutoClimax(): void {
    if (this.autoClimaxTimer !== null) {
      window.clearTimeout(this.autoClimaxTimer);
      this.autoClimaxTimer = null;
    }
  }

  private enterAct3Letter(): void {
    if (this.currentAct !== 2 || this.isTransitioning) return;
    this.isTransitioning = true;
    this.hasVisitedLetter = true;
    this.clearAutoClimax();

    this.currentAct = 3;
    this.appRoot.dataset.act = '3';
    this.sound.setActMode(3);
    this.langSpotlight.dataset.visible = 'false';

    this.readLetterBtn.style.pointerEvents = 'none';
    this.modeSwitcher.style.pointerEvents = 'none';
    gsap.to([this.gestureHint, this.modeSwitcher, this.readLetterBtn], {
      opacity: 0,
      y: 12,
      duration: 0.4,
      ease: 'power2.in',
    });

    this.scene.transitionToLetter();

    const lines = Array.from(
      this.letterLinesContainer.querySelectorAll<HTMLElement>('.confession-line')
    );

    this.actLetter.style.visibility = 'visible';
    this.actLetter.setAttribute('aria-hidden', 'false');
    this.cardCurRotX = 0;
    this.cardCurRotY = 0;
    this.cardTargetRotX = 0;
    this.cardTargetRotY = 0;

    gsap.set(this.actLetter, { opacity: 1 });
    gsap.set(this.letterCard, { opacity: 0, y: 18, scale: 0.975 });
    gsap.set(lines, { opacity: 0, y: 12, filter: 'blur(10px)' });
    gsap.set(this.letterActions, { opacity: 0, y: 10 });

    const tl = gsap.timeline({
      delay: 0.28,
      onComplete: () => {
        this.isTransitioning = false;
      },
    });

    tl.to(this.letterCard, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.85,
      ease: 'power3.out',
    })
      .to(
        lines,
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 0.88,
          stagger: 0.34,
          ease: 'power3.out',
        },
        '-=0.45'
      )
      .to(
        this.letterActions,
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: 'power3.out',
        },
        '-=0.4'
      );
  }

  private returnToAct2Heart(): void {
    if (this.currentAct !== 3 || this.isTransitioning) return;
    this.isTransitioning = true;
    this.currentAct = 2;
    this.appRoot.dataset.act = '2';
    this.sound.setActMode(2);
    this.langSpotlight.dataset.visible = 'true';

    gsap.to([this.letterCard, this.letterActions], {
      opacity: 0,
      y: 12,
      duration: 0.42,
      ease: 'power2.in',
      onComplete: () => {
        this.actLetter.style.visibility = 'hidden';
        this.actLetter.setAttribute('aria-hidden', 'true');
      },
    });

    this.scene.transitionBackToHeart(() => {
      this.isTransitioning = false;
    });

    gsap.to(this.gestureHint, {
      opacity: 0.55,
      y: 0,
      duration: 0.75,
      delay: 0.55,
      ease: 'power3.out',
    });

    gsap.to(this.modeSwitcher, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      delay: 0.62,
      ease: 'power3.out',
      onStart: () => {
        this.modeSwitcher.style.pointerEvents = 'auto';
      },
    });

    gsap.to(this.readLetterBtn, {
      opacity: 1,
      y: 0,
      duration: 0.85,
      delay: 0.7,
      ease: 'power3.out',
      onStart: () => {
        this.readLetterBtn.style.pointerEvents = 'auto';
      },
    });
  }

  private setupDesktopCursor(): void {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return;
    }

    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.setAttribute('aria-hidden', 'true');
    this.appRoot.appendChild(cursor);

    let targetX = -100;
    let targetY = -100;
    let curX = -100;
    let curY = -100;
    let hideTimer = 0;

    window.addEventListener(
      'pointermove',
      (e) => {
        if (e.pointerType !== 'mouse') {
          cursor.classList.remove('is-visible');
          return;
        }
        targetX = e.clientX;
        targetY = e.clientY;
        cursor.classList.add('is-visible');

        const isHoveringBtn =
          e.target instanceof Element && Boolean(e.target.closest('button'));
        cursor.classList.toggle('is-hover', isHoveringBtn);

        window.clearTimeout(hideTimer);
        hideTimer = window.setTimeout(() => {
          cursor.classList.remove('is-visible');
        }, 1600);
      },
      { passive: true }
    );

    const loop = () => {
      curX += (targetX - curX) * 0.22;
      curY += (targetY - curY) * 0.22;
      cursor.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0)`;
      window.requestAnimationFrame(loop);
    };
    window.requestAnimationFrame(loop);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new VelvetHeartExperience();
});
