import * as THREE from 'three';

/**
 * 100% GPU-вершинная система золотисто-рубиновых искр и живого шлейфа за пальцем/курсором:
 * Траектории, гравитация и затухание считаются целиком на видеокарте от uTime (0% нагрузки на CPU!).
 */
export class SparkSystem {
  public readonly points: THREE.Points;
  private readonly material: THREE.ShaderMaterial;
  private readonly maxSparks = 900;

  private readonly origins: Float32Array;
  private readonly velocities: Float32Array;
  private readonly timings: Float32Array; // x: spawnTime, y: lifetime, z: size, w: colorSeed

  private cursor = 0;
  private currentTime = 0;

  private readonly originAttr: THREE.BufferAttribute;
  private readonly velAttr: THREE.BufferAttribute;
  private readonly timingAttr: THREE.BufferAttribute;

  constructor() {
    const geometry = new THREE.BufferGeometry();

    this.origins = new Float32Array(this.maxSparks * 3);
    this.velocities = new Float32Array(this.maxSparks * 3);
    this.timings = new Float32Array(this.maxSparks * 4);

    for (let i = 0; i < this.maxSparks; i++) {
      this.timings[i * 4] = -100; // неактивны на старте
      this.timings[i * 4 + 1] = 1;
      this.timings[i * 4 + 2] = 1;
      this.timings[i * 4 + 3] = 0.5;
    }

    this.originAttr = new THREE.BufferAttribute(this.origins, 3);
    this.originAttr.setUsage(THREE.DynamicDrawUsage);
    this.velAttr = new THREE.BufferAttribute(this.velocities, 3);
    this.velAttr.setUsage(THREE.DynamicDrawUsage);
    this.timingAttr = new THREE.BufferAttribute(this.timings, 4);
    this.timingAttr.setUsage(THREE.DynamicDrawUsage);

    geometry.setAttribute('position', this.originAttr);
    geometry.setAttribute('aVelocity', this.velAttr);
    geometry.setAttribute('aTiming', this.timingAttr);

    this.material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPointScale: { value: 90 },
      },
      vertexShader: /* glsl */ `
        attribute vec3 aVelocity;
        attribute vec4 aTiming;

        uniform float uTime;
        uniform float uPointScale;

        varying float vLife;
        varying float vColorSeed;

        void main() {
          float spawnTime = aTiming.x;
          float lifetime = aTiming.y;
          float size = aTiming.z;
          vColorSeed = aTiming.w;

          float age = uTime - spawnTime;
          if (age < 0.0 || age >= lifetime) {
            vLife = 2.0;
            gl_PointSize = 0.0;
            gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
            return;
          }

          vLife = age / lifetime;

          // Аналитическая физика с воздушным сопротивлением прямо в GPU
          float dragFactor = (1.0 - exp(-2.2 * age)) / 2.2;
          vec3 pos = position + aVelocity * dragFactor;
          pos.y -= 0.24 * age * age;
          pos.x += sin(age * 5.0 + vColorSeed * 12.0) * 0.04 * age;

          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          float fadeScale = sin(clamp(1.0 - vLife, 0.0, 1.0) * 3.14159265 * 0.65);
          float atten = uPointScale / max(1.2, -mvPosition.z);
          gl_PointSize = clamp(size * atten * (0.4 + 0.85 * fadeScale), 1.5, 22.0);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        varying float vLife;
        varying float vColorSeed;

        void main() {
          if (vLife > 1.0) discard;

          vec2 uv = gl_PointCoord - vec2(0.5);
          float dist = length(uv);
          if (dist > 0.5) discard;

          float crossRay = exp(-abs(uv.x) * 24.0) * exp(-abs(uv.y) * 6.5)
                         + exp(-abs(uv.y) * 24.0) * exp(-abs(uv.x) * 6.5);
          float core = exp(-dist * dist * 50.0);
          float halo = pow(max(0.0, 1.0 - dist * 2.0), 2.3);

          vec3 champagne = vec3(1.0, 0.88, 0.64);
          vec3 roseGold = vec3(1.0, 0.56, 0.68);
          vec3 ruby = vec3(0.96, 0.12, 0.35);
          vec3 whiteStar = vec3(1.0, 0.98, 0.95);

          vec3 tint = mix(champagne, roseGold, smoothstep(0.0, 0.55, vColorSeed));
          tint = mix(tint, ruby, smoothstep(0.55, 1.0, vColorSeed));

          vec3 color = mix(whiteStar, tint, smoothstep(0.0, 0.4, vLife));
          float twinkle = 0.84 + 0.16 * sin(uTime * 24.0 + vColorSeed * 37.0);
          float lifeFade = pow(max(0.0, 1.0 - vLife), 1.3);
          float alpha = (halo * 0.52 + core * 0.85 + crossRay * 0.36) * lifeFade * twinkle;

          gl_FragColor = vec4(color, clamp(alpha, 0.0, 1.0));
        }
      `,
    });

    this.points = new THREE.Points(geometry, this.material);
    this.points.frustumCulled = false;
    this.points.renderOrder = 8;
  }

  private writeSpark(
    ox: number,
    oy: number,
    oz: number,
    vx: number,
    vy: number,
    vz: number,
    lifetime: number,
    size: number,
    colorSeed: number
  ): void {
    const idx = this.cursor;
    this.cursor = (this.cursor + 1) % this.maxSparks;

    const i3 = idx * 3;
    const i4 = idx * 4;

    this.origins[i3] = ox;
    this.origins[i3 + 1] = oy;
    this.origins[i3 + 2] = oz;

    this.velocities[i3] = vx;
    this.velocities[i3 + 1] = vy;
    this.velocities[i3 + 2] = vz;

    this.timings[i4] = this.currentTime;
    this.timings[i4 + 1] = lifetime;
    this.timings[i4 + 2] = size;
    this.timings[i4 + 3] = colorSeed;
  }

  private flushBuffers(): void {
    this.originAttr.needsUpdate = true;
    this.velAttr.needsUpdate = true;
    this.timingAttr.needsUpdate = true;
  }

  /**
   * Живой шлейф звёздной пыли за движением пальца / курсора (в духе Active Theory)
   */
  public emitPointerTrail(worldPos: THREE.Vector3, vx: number, vy: number): void {
    for (let i = 0; i < 2; i++) {
      this.writeSpark(
        worldPos.x + (Math.random() - 0.5) * 0.12,
        worldPos.y + (Math.random() - 0.5) * 0.12,
        worldPos.z + (Math.random() - 0.5) * 0.12,
        vx * 0.35 + (Math.random() - 0.5) * 0.55,
        vy * 0.35 + (Math.random() - 0.5) * 0.55 + 0.18,
        (Math.random() - 0.5) * 0.45,
        0.55 + Math.random() * 0.45,
        0.85 + Math.random() * 1.15,
        Math.random() * 0.75
      );
    }
    this.flushBuffers();
  }

  public emitTapBurst(worldOrigin: THREE.Vector3, worldNormal: THREE.Vector3, count = 68): void {
    const vel = new THREE.Vector3();
    const randDir = new THREE.Vector3();

    for (let i = 0; i < count; i++) {
      randDir
        .set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5)
        .normalize();

      const speed = 1.1 + Math.random() * 2.5;
      vel
        .copy(worldNormal)
        .multiplyScalar(0.55 + Math.random() * 0.85)
        .addScaledVector(randDir, 0.92)
        .normalize()
        .multiplyScalar(speed);

      this.writeSpark(
        worldOrigin.x,
        worldOrigin.y,
        worldOrigin.z,
        vel.x,
        vel.y,
        vel.z,
        0.75 + Math.random() * 0.9,
        1.1 + Math.pow(Math.random(), 1.5) * 1.9,
        Math.random()
      );
    }
    this.flushBuffers();
  }

  public emitCelebrationFireworks(spanX = 2.2, spanY = 2.2): void {
    const centers = 5;
    for (let c = 0; c < centers; c++) {
      const angle = (c / centers) * Math.PI * 2 + Math.random() * 0.8;
      const radius = 0.45 + Math.random() * 1.35;
      const ox = Math.cos(angle) * radius * spanX * 0.75;
      const oy = Math.sin(angle) * radius * spanY * 0.65 + 0.15;
      const oz = (Math.random() - 0.5) * 1.2;

      for (let i = 0; i < 54; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const speed = 1.25 + Math.pow(Math.random(), 0.7) * 3.1;

        this.writeSpark(
          ox,
          oy,
          oz,
          Math.sin(phi) * Math.cos(theta) * speed,
          Math.sin(phi) * Math.sin(theta) * speed + 0.5,
          Math.cos(phi) * speed * 0.75,
          1.0 + Math.random() * 1.3,
          1.2 + Math.pow(Math.random(), 1.4) * 2.3,
          Math.random()
        );
      }
    }
    this.flushBuffers();
  }

  public update(time: number, pointScale: number): void {
    this.currentTime = time;
    this.material.uniforms.uTime.value = time;
    this.material.uniforms.uPointScale.value = pointScale;
  }

  public dispose(): void {
    this.points.geometry.dispose();
    this.material.dispose();
  }
}
