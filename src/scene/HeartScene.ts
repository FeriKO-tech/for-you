import * as THREE from 'three';
import gsap from 'gsap';

import { LovePhrase } from '../config';
import { HeartbeatClock } from './heartMath';
import { CrystalHeart } from './CrystalHeart';
import { ParticleHeart } from './ParticleHeart';
import { KineticTypography } from './KineticTypography';
import { SparkSystem } from './SparkSystem';

export type SculptureMode = 0 | 1 | 2; // 0: Сердце, 1: Галактика, 2: Бесконечность

export interface SceneCallbacks {
  onHeartbeat?: (phase: 'lub' | 'dub') => void;
  onHeartTap?: (panX: number) => void;
  onMotionEnergy?: (energy: number) => void;
  onUserInteract?: () => void;
  onLanguageFocus?: (phrase: LovePhrase) => void;
}

/**
 * Сверхлёгкий полноэкранный бархатно-обсидиановый фон (#060208) с мягкой рубиновой аурой
 */
function createVelvetBackdropMesh(): {
  mesh: THREE.Mesh;
  material: THREE.ShaderMaterial;
} {
  const geo = new THREE.PlaneGeometry(2, 2);
  const material = new THREE.ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uPulse: { value: 0 },
      uForm: { value: 0 },
      uHalo: { value: 0 },
      uAspect: { value: 1 },
      uPointerNdc: { value: new THREE.Vector2(0, 0) },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.9999, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uPulse;
      uniform float uForm;
      uniform float uHalo;
      uniform float uAspect;
      uniform vec2 uPointerNdc;

      varying vec2 vUv;

      void main() {
        vec2 centered = (vUv - 0.5) * 2.0;
        vec2 p = centered;
        p.x *= max(0.65, min(1.5, uAspect));

        float dist = length(p - uPointerNdc * 0.12);

        vec3 obsidian = vec3(0.0235, 0.0078, 0.0314); // #060208
        vec3 deepPlum = vec3(0.058, 0.009, 0.038);
        vec3 rubyGlow = vec3(0.135, 0.014, 0.056);

        float radial = exp(-dist * dist * (1.35 - uHalo * 0.3));
        float pulseBoost = (0.3 + uForm * 0.7) * (0.85 + uPulse * 0.25);

        vec3 color = mix(obsidian, deepPlum, radial * 0.75);
        color += rubyGlow * (pow(radial, 2.4) * 0.38 * pulseBoost);

        gl_FragColor = vec4(color, 1.0);
      }
    `,
  });

  const mesh = new THREE.Mesh(geo, material);
  mesh.frustumCulled = false;
  mesh.renderOrder = -10;
  return { mesh, material };
}

export class HeartScene {
  private readonly callbacks: SceneCallbacks;

  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;

  private readonly backdrop: ReturnType<typeof createVelvetBackdropMesh>;
  private readonly heartGroup = new THREE.Group();
  private readonly crystalHeart: CrystalHeart;
  private readonly particleHeart: ParticleHeart;
  private readonly typography: KineticTypography;
  private readonly sparkSystem: SparkSystem;
  private readonly heartbeatClock = new HeartbeatClock();

  public readonly animState = {
    pull: 0,
    form: 0,
    burst: 0,
    halo: 0,
    morphGalaxy: 0,
    morphInfinity: 0,
    morphTurbulence: 0,
    cameraZoomOffset: 0.75,
    cameraFov: 42,
  };

  private sculptureMode: SculptureMode = 0;
  private baseCameraZ = 9.0;
  private pointScale = 85;
  private haloScaleX = 1.15;
  private haloScaleY = 1.0;

  // Скульптурное вращение: плавное фронтальное покачивание в покое + полное 360° вращение с инерцией
  private userRotY = -0.14;
  private rotX = 0.05;
  private velY = 0;
  private velX = 0;
  private isDragging = false;
  private activePointerId: number | null = null;
  private dragStartX = 0;
  private dragStartY = 0;
  private lastDragX = 0;
  private lastDragY = 0;
  private pointerDownTime = 0;
  private totalDragTravel = 0;
  private lastTrailEmitMs = 0;

  private readonly raycaster = new THREE.Raycaster();
  private readonly pointerNdc = new THREE.Vector2(0, 0);
  private readonly pointerTargetLocal = new THREE.Vector3(0, 0, 10);
  private readonly pointerSmoothLocal = new THREE.Vector3(0, 0, 10);
  private pointerTargetActive = 0;
  private pointerSmoothActive = 0;
  private readonly tapOriginLocal = new THREE.Vector3();
  private tapWaveRadius = -1;

  private readonly tmpVec3 = new THREE.Vector3();
  private readonly tmpTrailWorld = new THREE.Vector3();
  private readonly tmpNormal = new THREE.Vector3();
  private readonly invHeartMatrix = new THREE.Matrix4();
  private readonly heartPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);

  private currentAct: 1 | 2 | 3 = 1;
  private rafId = 0;
  private lastTimeSec = 0;
  private elapsedSec = 0;

  constructor(canvas: HTMLCanvasElement, callbacks: SceneCallbacks = {}) {
    this.callbacks = callbacks;

    const width = Math.max(1, window.innerWidth);
    const height = Math.max(1, window.innerHeight);
    // Оптимальный DPR до 1.75: идеальная чёткость ретины при стабильных 60-120 FPS без перегрева
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
      stencil: false,
    });
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(width, height, false);
    this.renderer.setClearColor('#060208', 1);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;

    this.scene = new THREE.Scene();

    this.camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    this.scene.add(this.camera);

    this.backdrop = createVelvetBackdropMesh();
    this.scene.add(this.backdrop.mesh);

    this.scene.add(this.heartGroup);

    this.crystalHeart = new CrystalHeart();
    this.heartGroup.add(this.crystalHeart.group);

    this.particleHeart = new ParticleHeart();
    this.heartGroup.add(this.particleHeart.points);

    const maxAniso = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());
    this.typography = new KineticTypography(maxAniso, (phrase) => {
      this.callbacks.onLanguageFocus?.(phrase);
    });
    this.heartGroup.add(this.typography.group);

    this.sparkSystem = new SparkSystem();
    this.scene.add(this.sparkSystem.points);

    this.updateResponsiveMetrics(width, height);
    this.bindInteractionEvents();

    this.lastTimeSec = performance.now() * 0.001;
    this.tick();
  }

  public resize(): void {
    const width = Math.max(1, window.innerWidth);
    const height = Math.max(1, window.innerHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);

    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(width, height, false);

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();

    this.updateResponsiveMetrics(width, height);
  }

  private updateResponsiveMetrics(width: number, height: number): void {
    const aspect = width / Math.max(1, height);
    const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(42 * 0.5));

    const zForHeight = 3.18 / tanHalfFov;
    const zForWidth = 2.62 / (tanHalfFov * Math.max(0.34, aspect));
    this.baseCameraZ = Math.max(zForHeight, zForWidth);

    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    // Тонкий ювелирный масштаб точек без засвета
    this.pointScale = height * dpr * 0.088;

    if (aspect < 0.85) {
      this.haloScaleX = 0.92;
      this.haloScaleY = 1.48;
    } else {
      this.haloScaleX = Math.min(1.5, 0.95 + aspect * 0.28);
      this.haloScaleY = 0.98;
    }

    this.backdrop.material.uniforms.uAspect.value = aspect;
  }

  public setHoldProgress(progress: number): void {
    if (this.currentAct !== 1) return;
    const p = THREE.MathUtils.clamp(progress, 0, 1);
    this.animState.pull = p;
    this.animState.cameraZoomOffset = 0.75 - p * 0.85;
    // Портальное натяжение перспективы (FOV warp в духе Zentry / Active Theory)
    this.animState.cameraFov = 42 + p * 11;
  }

  /**
   * Акт 1 -> Акт 2: Гиперпространственный портальный прорыв во вспышку рождения 3D-сердца
   */
  public transitionToHeart(onComplete?: () => void): void {
    this.currentAct = 2;
    gsap.killTweensOf(this.animState);

    const tl = gsap.timeline({ onComplete });

    tl.to(this.animState, {
      pull: 1,
      cameraZoomOffset: -0.55,
      cameraFov: 56,
      duration: 0.16,
      ease: 'power2.in',
    })
      .call(() => {
        this.sparkSystem.emitTapBurst(
          new THREE.Vector3(0, 0, 0),
          new THREE.Vector3(0, 0.15, 1).normalize(),
          75
        );
      })
      .to(
        this.animState,
        {
          burst: 0.78,
          cameraFov: 38,
          duration: 0.24,
          ease: 'power3.out',
        },
        '>'
      )
      .to(
        this.animState,
        {
          burst: 0,
          cameraFov: 42,
          duration: 1.15,
          ease: 'expo.out',
        },
        '>'
      )
      .to(
        this.animState,
        {
          form: 1,
          cameraZoomOffset: 0,
          duration: 2.1,
          ease: 'power3.out',
        },
        0.16
      );

    this.velY = 0.32;
  }

  /**
   * Интерактивный вихревой 3D-морфинг между Сердцем (0), Галактикой (1) и Бесконечностью (2)
   */
  public setSculptureMode(mode: SculptureMode): void {
    if (this.sculptureMode === mode || this.currentAct !== 2) return;
    this.sculptureMode = mode;

    const targetGalaxy = mode === 1 ? 1 : 0;
    const targetInfinity = mode === 2 ? 1 : 0;

    gsap.killTweensOf(this.animState, 'morphGalaxy,morphInfinity,morphTurbulence,cameraFov');

    // Вихревой импульс турбулентности + FOV-дыхание при перестройке материи
    gsap.fromTo(
      this.animState,
      { morphTurbulence: 0.05 },
      {
        morphTurbulence: 1,
        duration: 0.38,
        ease: 'power2.out',
        yoyo: true,
        repeat: 1,
      }
    );

    gsap.to(this.animState, {
      morphGalaxy: targetGalaxy,
      morphInfinity: targetInfinity,
      duration: 1.35,
      ease: 'power3.inOut',
    });

    gsap.fromTo(
      this.animState,
      { cameraFov: 45.5 },
      { cameraFov: 42, duration: 1.1, ease: 'expo.out' }
    );

    // Мягкий импульс вращения и всплеск искр из ядра при смене формы
    this.velY += mode === 1 ? 0.65 : 0.42;
    this.sparkSystem.emitTapBurst(
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 0.3, 1).normalize(),
      38
    );
  }

  public transitionToLetter(onComplete?: () => void): void {
    this.currentAct = 3;
    this.isDragging = false;
    this.pointerTargetActive = 0;
    gsap.killTweensOf(this.animState);

    gsap.to(this.animState, {
      halo: 1,
      cameraZoomOffset: -1.1,
      cameraFov: 44,
      duration: 1.45,
      ease: 'power3.inOut',
      onComplete,
    });
  }

  public transitionBackToHeart(onComplete?: () => void): void {
    this.currentAct = 2;
    gsap.killTweensOf(this.animState);

    gsap.to(this.animState, {
      halo: 0,
      cameraZoomOffset: 0,
      cameraFov: 42,
      duration: 1.25,
      ease: 'power3.inOut',
      onComplete,
    });
    this.velY = 0.28;
  }

  public launchCelebrationSparks(): void {
    const aspect = window.innerWidth / Math.max(1, window.innerHeight);
    const spanX = aspect < 0.85 ? 1.55 : 2.6;
    const spanY = aspect < 0.85 ? 2.5 : 1.85;
    this.sparkSystem.emitCelebrationFireworks(spanX, spanY);
  }

  public isUserDragging(): boolean {
    return this.isDragging;
  }

  private bindInteractionEvents(): void {
    window.addEventListener('pointerdown', this.handlePointerDown, { passive: true });
    window.addEventListener('pointermove', this.handlePointerMove, { passive: true });
    window.addEventListener('pointerup', this.handlePointerUp, { passive: true });
    window.addEventListener('pointercancel', this.handlePointerUp, { passive: true });
  }

  private isInteractiveUiTarget(target: EventTarget | null): boolean {
    if (!(target instanceof Element)) return false;
    return Boolean(target.closest('button, a, .mode-switcher, .letter-card'));
  }

  private updatePointerRayAndTrail(clientX: number, clientY: number, dx: number, dy: number): void {
    const w = Math.max(1, window.innerWidth);
    const h = Math.max(1, window.innerHeight);
    this.pointerNdc.set((clientX / w) * 2 - 1, -(clientY / h) * 2 + 1);
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);

    // Живой шлейф звёздной пыли за движением пальца / мыши в 3D-пространстве
    const nowMs = performance.now();
    if (Math.hypot(dx, dy) > 3 && nowMs - this.lastTrailEmitMs > 26 && this.currentAct !== 3) {
      this.lastTrailEmitMs = nowMs;
      if (this.raycaster.ray.intersectPlane(this.heartPlane, this.tmpTrailWorld)) {
        this.sparkSystem.emitPointerTrail(
          this.tmpTrailWorld,
          (dx / w) * 14,
          -(dy / h) * 14
        );
      }
    }

    if (this.currentAct !== 2) {
      this.pointerTargetActive = 0;
      return;
    }

    this.invHeartMatrix.copy(this.heartGroup.matrixWorld).invert();
    const hits =
      this.sculptureMode === 0
        ? this.raycaster.intersectObject(this.crystalHeart.hitMesh, false)
        : [];

    if (hits.length > 0) {
      this.pointerTargetLocal.copy(hits[0].point).applyMatrix4(this.invHeartMatrix);
      this.pointerTargetActive = 1;
    } else if (this.raycaster.ray.intersectPlane(this.heartPlane, this.tmpVec3)) {
      this.tmpVec3.applyMatrix4(this.invHeartMatrix);
      if (this.tmpVec3.length() < 2.8) {
        this.pointerTargetLocal.copy(this.tmpVec3);
        this.pointerTargetActive = 0.82;
        return;
      }
      this.pointerTargetActive = 0;
    } else {
      this.pointerTargetActive = 0;
    }
  }

  private readonly handlePointerDown = (e: PointerEvent): void => {
    this.updatePointerRayAndTrail(e.clientX, e.clientY, 0, 0);

    if (this.currentAct !== 2 || this.isInteractiveUiTarget(e.target)) {
      return;
    }

    if (this.activePointerId !== null) return;

    this.activePointerId = e.pointerId;
    this.isDragging = true;
    this.dragStartX = e.clientX;
    this.dragStartY = e.clientY;
    this.lastDragX = e.clientX;
    this.lastDragY = e.clientY;
    this.totalDragTravel = 0;
    this.pointerDownTime = performance.now();

    this.callbacks.onUserInteract?.();
  };

  private readonly handlePointerMove = (e: PointerEvent): void => {
    const moveDx = e.clientX - this.lastDragX;
    const moveDy = e.clientY - this.lastDragY;
    this.updatePointerRayAndTrail(e.clientX, e.clientY, moveDx, moveDy);

    if (!this.isDragging || e.pointerId !== this.activePointerId || this.currentAct !== 2) {
      this.lastDragX = e.clientX;
      this.lastDragY = e.clientY;
      return;
    }

    this.lastDragX = e.clientX;
    this.lastDragY = e.clientY;
    this.totalDragTravel += Math.hypot(moveDx, moveDy);

    const sensitivity = 0.0064;
    this.userRotY += moveDx * sensitivity;
    this.rotX = THREE.MathUtils.clamp(this.rotX + moveDy * sensitivity * 0.8, -0.78, 0.78);

    this.velY = THREE.MathUtils.lerp(this.velY, moveDx * sensitivity * 44, 0.45);
    this.velX = THREE.MathUtils.lerp(this.velX, moveDy * sensitivity * 34, 0.45);
  };

  private readonly handlePointerUp = (e: PointerEvent): void => {
    if (e.pointerId === this.activePointerId) {
      const pressDuration = performance.now() - this.pointerDownTime;
      const netDistance = Math.hypot(
        e.clientX - this.dragStartX,
        e.clientY - this.dragStartY
      );

      if (
        this.currentAct === 2 &&
        this.totalDragTravel < 14 &&
        netDistance < 12 &&
        pressDuration < 360 &&
        this.animState.form > 0.45
      ) {
        this.handleSculptureTap(e.clientX, e.clientY);
      }

      this.isDragging = false;
      this.activePointerId = null;
    }

    if (e.pointerType === 'touch') {
      this.pointerTargetActive = 0;
    }
  };

  private handleSculptureTap(clientX: number, clientY: number): void {
    const w = Math.max(1, window.innerWidth);
    const h = Math.max(1, window.innerHeight);
    this.pointerNdc.set((clientX / w) * 2 - 1, -(clientY / h) * 2 + 1);
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);

    this.invHeartMatrix.copy(this.heartGroup.matrixWorld).invert();
    const hits =
      this.sculptureMode === 0
        ? this.raycaster.intersectObject(this.crystalHeart.hitMesh, false)
        : [];

    let hitWorld: THREE.Vector3 | null = null;
    let normalWorld: THREE.Vector3 | null = null;

    if (hits.length > 0) {
      hitWorld = hits[0].point.clone();
      normalWorld = (hits[0].face?.normal ?? new THREE.Vector3(0, 0, 1))
        .clone()
        .transformDirection(this.heartGroup.matrixWorld)
        .normalize();
      this.tapOriginLocal.copy(hitWorld).applyMatrix4(this.invHeartMatrix);
    } else if (this.raycaster.ray.intersectPlane(this.heartPlane, this.tmpVec3)) {
      const localAttempt = this.tmpVec3.clone().applyMatrix4(this.invHeartMatrix);
      if (localAttempt.length() <= 2.75) {
        hitWorld = this.tmpVec3.clone();
        this.tmpNormal.copy(hitWorld).add(new THREE.Vector3(0, 0, 0.6)).normalize();
        normalWorld = this.tmpNormal.clone();
        this.tapOriginLocal.copy(localAttempt);
      }
    }

    if (!hitWorld || !normalWorld) return;

    this.tapWaveRadius = 0;
    this.sparkSystem.emitTapBurst(hitWorld, normalWorld, 72);

    this.velY += -this.pointerNdc.x * 0.25;
    this.velX += this.pointerNdc.y * 0.16;

    this.callbacks.onHeartTap?.(THREE.MathUtils.clamp(this.pointerNdc.x, -0.8, 0.8));
  }

  private readonly tick = (): void => {
    this.rafId = window.requestAnimationFrame(this.tick);

    const nowSec = performance.now() * 0.001;
    const dt = Math.min(0.05, Math.max(0.001, nowSec - this.lastTimeSec));
    this.lastTimeSec = nowSec;
    this.elapsedSec += dt;

    const hb = this.heartbeatClock.update(this.elapsedSec);
    if (this.currentAct >= 2 && this.animState.form > 0.35) {
      if (hb.triggeredLub) this.callbacks.onHeartbeat?.('lub');
      if (hb.triggeredDub) this.callbacks.onHeartbeat?.('dub');
    }

    // Инерционное 3D-вращение + выразительное скульптурное покачивание вокруг фронтального ракурса
    const damping = Math.exp(-dt * 4.2);
    if (!this.isDragging) {
      this.userRotY += this.velY * dt;
      this.rotX = THREE.MathUtils.clamp(this.rotX + this.velX * dt, -0.78, 0.78);
      this.velY *= damping;
      this.velX *= damping;
      this.rotX = THREE.MathUtils.lerp(this.rotX, 0.05, 1 - Math.exp(-dt * 1.4));
    }

    const gentleSway =
      this.currentAct === 3
        ? this.elapsedSec * 0.04
        : Math.sin(this.elapsedSec * 0.48) * 0.24;
    const totalRotY = this.userRotY + gentleSway;

    this.heartGroup.rotation.set(
      this.rotX,
      totalRotY,
      Math.sin(this.elapsedSec * 0.42) * 0.025
    );
    this.heartGroup.updateMatrixWorld(true);

    const angularSpeed = Math.min(1, Math.hypot(this.velY, this.velX) / 2.8);
    this.callbacks.onMotionEnergy?.(angularSpeed);

    // Динамический FOV-варп и параллакс камеры
    if (Math.abs(this.camera.fov - this.animState.cameraFov) > 0.02) {
      this.camera.fov = THREE.MathUtils.lerp(
        this.camera.fov,
        this.animState.cameraFov,
        1 - Math.exp(-dt * 10)
      );
      this.camera.updateProjectionMatrix();
    }

    const targetCamZ = this.baseCameraZ + this.animState.cameraZoomOffset;
    this.camera.position.z = THREE.MathUtils.lerp(
      this.camera.position.z,
      targetCamZ,
      1 - Math.exp(-dt * 6.5)
    );
    const parallaxScale = this.currentAct === 3 ? 0.1 : 0.22;
    this.camera.position.x = THREE.MathUtils.lerp(
      this.camera.position.x,
      this.pointerNdc.x * parallaxScale,
      1 - Math.exp(-dt * 3.5)
    );
    this.camera.position.y = THREE.MathUtils.lerp(
      this.camera.position.y,
      this.pointerNdc.y * parallaxScale * 0.75,
      1 - Math.exp(-dt * 3.5)
    );
    this.camera.lookAt(0, 0, 0);

    const ptrLerp = 1 - Math.exp(-dt * 14.0);
    this.pointerSmoothLocal.lerp(this.pointerTargetLocal, ptrLerp);
    this.pointerSmoothActive = THREE.MathUtils.lerp(
      this.pointerSmoothActive,
      this.pointerTargetActive,
      1 - Math.exp(-dt * 10.0)
    );

    if (this.tapWaveRadius >= 0) {
      this.tapWaveRadius += dt * 3.4;
      if (this.tapWaveRadius > 3.9) {
        this.tapWaveRadius = -1;
      }
    }

    const backdropU = this.backdrop.material.uniforms;
    backdropU.uTime.value = this.elapsedSec;
    backdropU.uPulse.value = hb.pulse;
    backdropU.uForm.value = this.animState.form;
    backdropU.uHalo.value = this.animState.halo;
    (backdropU.uPointerNdc.value as THREE.Vector2).copy(this.pointerNdc);

    this.crystalHeart.update({
      time: this.elapsedSec,
      form: this.animState.form,
      pull: this.animState.pull,
      halo: this.animState.halo,
      morphGalaxy: this.animState.morphGalaxy,
      morphInfinity: this.animState.morphInfinity,
      pulse: hb.pulse,
      waveRadius: hb.waveRadius,
      waveStrength: hb.waveStrength,
      pointerLocal: this.pointerSmoothLocal,
      pointerActive: this.pointerSmoothActive,
    });

    this.particleHeart.update({
      time: this.elapsedSec,
      form: this.animState.form,
      pull: this.animState.pull,
      burst: this.animState.burst,
      halo: this.animState.halo,
      morphGalaxy: this.animState.morphGalaxy,
      morphInfinity: this.animState.morphInfinity,
      morphTurbulence: this.animState.morphTurbulence,
      haloScaleX: this.haloScaleX,
      haloScaleY: this.haloScaleY,
      pulse: hb.pulse,
      waveRadius: hb.waveRadius,
      waveStrength: hb.waveStrength,
      pointerLocal: this.pointerSmoothLocal,
      pointerActive: this.pointerSmoothActive,
      tapOrigin: this.tapOriginLocal,
      tapWave: this.tapWaveRadius,
      pointScale: this.pointScale,
    });

    this.typography.update({
      time: this.elapsedSec,
      form: this.animState.form,
      halo: this.animState.halo,
      morphGalaxy: this.animState.morphGalaxy,
      morphInfinity: this.animState.morphInfinity,
      morphTurbulence: this.animState.morphTurbulence,
      haloScaleX: this.haloScaleX,
      haloScaleY: this.haloScaleY,
      pulse: hb.pulse,
      camera: this.camera,
      parentMatrixWorld: this.heartGroup.matrixWorld,
      pointerLocal: this.pointerSmoothLocal,
      pointerActive: this.pointerSmoothActive,
    });

    this.sparkSystem.update(this.elapsedSec, this.pointScale);

    // Прямой однопроходный рендер (максимальный FPS и идеальная резкость текста)
    this.renderer.render(this.scene, this.camera);
  };

  public dispose(): void {
    window.cancelAnimationFrame(this.rafId);
    window.removeEventListener('pointerdown', this.handlePointerDown);
    window.removeEventListener('pointermove', this.handlePointerMove);
    window.removeEventListener('pointerup', this.handlePointerUp);
    window.removeEventListener('pointercancel', this.handlePointerUp);

    this.crystalHeart.dispose();
    this.particleHeart.dispose();
    this.typography.dispose();
    this.sparkSystem.dispose();
    this.backdrop.mesh.geometry.dispose();
    this.backdrop.material.dispose();
    this.renderer.dispose();
  }
}
