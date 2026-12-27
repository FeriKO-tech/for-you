import * as THREE from 'three';
import { createSculpturalHeartGeometry } from './heartMath';

/**
 * 1) Тёмно-рубиновое кристаллическое ядро сердца (даёт глубокий контраст белому тексту)
 * 2) Три 3D орбитальных гиро-кольца света (в духе Active Theory / Zentry):
 *    - В Акте 1 вращаются вокруг портала и фокусируются при удержании пальца
 *    - В Акте 2 обрамляют скульптуру бегущими золотисто-рубиновыми кометами света
 */
export class CrystalHeart {
  public readonly group = new THREE.Group();
  public readonly mesh: THREE.Mesh;
  public readonly hitMesh: THREE.Mesh;
  private readonly material: THREE.ShaderMaterial;
  private readonly rings: Array<{
    mesh: THREE.Mesh;
    mat: THREE.ShaderMaterial;
    baseTiltX: number;
    baseTiltY: number;
    speed: number;
  }> = [];

  constructor() {
    const geometry = createSculpturalHeartGeometry(4); // 642 вершины — мгновенно для GPU

    this.material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.FrontSide,
      blending: THREE.NormalBlending,
      uniforms: {
        uTime: { value: 0 },
        uForm: { value: 0 },
        uPull: { value: 0 },
        uHalo: { value: 0 },
        uMorphAlt: { value: 0 },
        uPulse: { value: 0 },
        uWaveRadius: { value: 0 },
        uWaveStrength: { value: 0 },
        uPointerLocal: { value: new THREE.Vector3(0, 0, 10) },
        uPointerActive: { value: 0 },
      },
      vertexShader: /* glsl */ `
        uniform float uTime;
        uniform float uForm;
        uniform float uPull;
        uniform float uHalo;
        uniform float uMorphAlt;
        uniform float uPulse;
        uniform vec3 uPointerLocal;
        uniform float uPointerActive;

        varying vec3 vWorldNormal;
        varying vec3 vWorldPos;
        varying vec3 vLocalPos;
        varying float vPointerProx;

        void main() {
          vec3 norm = normalize(normal);
          // В режимах Галактика / Бесконечность ядро сжимается в компактную центральную звезду
          vec3 heartTarget = position * 0.96;
          vec3 starCore = norm * 0.34;
          vec3 targetPos = mix(heartTarget, starCore, uMorphAlt);

          float seedRadius = 0.075 + uPull * 0.065 + sin(uTime * 2.8) * 0.007;
          vec3 seedPos = norm * seedRadius;

          float formSmooth = smoothstep(0.0, 1.0, uForm);
          vec3 pos = mix(seedPos, targetPos, formSmooth);

          float beatExpand = uPulse * 0.048 * formSmooth * (1.0 - uHalo);
          pos += norm * beatExpand;

          float dPtr = distance(pos, uPointerLocal);
          float ptrWave = exp(-dPtr * dPtr * 2.1) * uPointerActive * formSmooth * (1.0 - uHalo);
          pos += norm * (ptrWave * 0.045);
          vPointerProx = ptrWave;

          pos *= 1.0 + uHalo * 1.25;

          vLocalPos = pos;
          vec4 worldPosition = modelMatrix * vec4(pos, 1.0);
          vWorldPos = worldPosition.xyz;
          vWorldNormal = normalize(mat3(modelMatrix) * norm);

          gl_Position = projectionMatrix * viewMatrix * worldPosition;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform float uForm;
        uniform float uPull;
        uniform float uHalo;
        uniform float uMorphAlt;
        uniform float uPulse;
        uniform float uWaveRadius;
        uniform float uWaveStrength;

        varying vec3 vWorldNormal;
        varying vec3 vWorldPos;
        varying vec3 vLocalPos;
        varying float vPointerProx;

        void main() {
          vec3 V = normalize(cameraPosition - vWorldPos);
          vec3 N = normalize(vWorldNormal);
          float NdotV = clamp(dot(N, V), 0.0, 1.0);

          float fresnelWide = pow(1.0 - NdotV, 2.2);
          float fresnelRim = pow(1.0 - NdotV, 4.6);

          // Тёмный обсидианово-гранатовый кристалл для максимального контраста с белым текстом
          vec3 obsidianCore = vec3(0.032, 0.004, 0.018);
          vec3 garnetBody = vec3(0.32, 0.02, 0.10);
          vec3 rubyRim = vec3(0.86, 0.09, 0.30);
          vec3 champagneGold = vec3(1.0, 0.78, 0.58);

          float r = length(vLocalPos);
          float waveBand = exp(-pow((r - uWaveRadius) * 3.4, 2.0)) * uWaveStrength;

          vec3 col = mix(obsidianCore, garnetBody, fresnelWide * 0.85);
          col += rubyRim * (fresnelRim * 0.72 + waveBand * 0.25);
          col += champagneGold * (pow(fresnelRim, 2.0) * 0.38 + vPointerProx * 0.32);

          vec3 seedCol = mix(rubyRim, champagneGold, fresnelWide * 0.65 + uPull * 0.35);
          col = mix(seedCol, col, smoothstep(0.0, 0.6, uForm));

          float seedAlpha = (0.18 + fresnelWide * 0.36 + uPull * 0.28) * (1.0 - smoothstep(0.0, 0.5, uForm));
          float heartAlpha = (0.72 - fresnelWide * 0.12 + fresnelRim * 0.22)
            * smoothstep(0.08, 0.85, uForm)
            * mix(1.0, 0.55, uMorphAlt);

          float alpha = (seedAlpha + heartAlpha) * (1.0 - smoothstep(0.0, 0.6, uHalo));

          gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.84));
        }
      `,
    });

    this.mesh = new THREE.Mesh(geometry, this.material);
    this.mesh.renderOrder = 1;
    this.group.add(this.mesh);

    const hitMat = new THREE.MeshBasicMaterial({ visible: false });
    this.hitMesh = new THREE.Mesh(geometry, hitMat);
    this.group.add(this.hitMesh);

    this.createOrbitalGyroRings();
  }

  private createOrbitalGyroRings(): void {
    const configs = [
      { radius: 1.92, tiltX: 1.08, tiltY: 0.32, speed: 0.52 },
      { radius: 2.12, tiltX: -0.92, tiltY: -0.48, speed: -0.41 },
      { radius: 2.34, tiltX: 0.38, tiltY: 1.12, speed: 0.33 },
    ];

    configs.forEach((cfg, idx) => {
      const geo = new THREE.TorusGeometry(cfg.radius, 0.0085, 6, 96);
      const mat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uOffset: { value: idx * 2.1 },
          uOpacity: { value: 0.32 },
        },
        vertexShader: /* glsl */ `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform float uTime;
          uniform float uOffset;
          uniform float uOpacity;
          varying vec2 vUv;

          void main() {
            float angle = vUv.x * 6.2831853;
            // Две бегущие световые кометы по орбите
            float cometA = pow(0.5 + 0.5 * sin(angle - uTime * 1.85 + uOffset), 10.0);
            float cometB = pow(0.5 + 0.5 * sin(angle * 2.0 + uTime * 1.25 - uOffset), 16.0);

            vec3 ruby = vec3(0.95, 0.14, 0.38);
            vec3 champagne = vec3(1.0, 0.85, 0.66);

            vec3 col = mix(ruby, champagne, clamp(cometA + cometB, 0.0, 1.0));
            float baseLine = 0.08;
            float alpha = (baseLine + cometA * 0.72 + cometB * 0.55) * uOpacity;

            gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.88));
          }
        `,
      });

      const ringMesh = new THREE.Mesh(geo, mat);
      ringMesh.rotation.set(cfg.tiltX, cfg.tiltY, 0);
      ringMesh.renderOrder = 2;
      this.group.add(ringMesh);

      this.rings.push({
        mesh: ringMesh,
        mat,
        baseTiltX: cfg.tiltX,
        baseTiltY: cfg.tiltY,
        speed: cfg.speed,
      });
    });
  }

  public update(params: {
    time: number;
    form: number;
    pull: number;
    halo: number;
    morphGalaxy: number;
    morphInfinity: number;
    pulse: number;
    waveRadius: number;
    waveStrength: number;
    pointerLocal: THREE.Vector3;
    pointerActive: number;
  }): void {
    const morphAlt = Math.max(params.morphGalaxy, params.morphInfinity);

    const u = this.material.uniforms;
    u.uTime.value = params.time;
    u.uForm.value = params.form;
    u.uPull.value = params.pull;
    u.uHalo.value = params.halo;
    u.uMorphAlt.value = morphAlt;
    u.uPulse.value = params.pulse;
    u.uWaveRadius.value = params.waveRadius;
    u.uWaveStrength.value = params.waveStrength;
    (u.uPointerLocal.value as THREE.Vector3).copy(params.pointerLocal);
    u.uPointerActive.value = params.pointerActive;

    // Динамика 3D орбитальных гиро-колец
    for (let i = 0; i < this.rings.length; i++) {
      const r = this.rings[i];
      const spinAccel = 1 + params.pull * 2.8 * (1 - params.form);
      const t = params.time * r.speed * spinAccel;

      // В Акте 1 кольца сжаты вокруг портала и выравниваются при удержании
      const introScale = THREE.MathUtils.lerp(0.56, 0.34, params.pull);
      const activeScale = THREE.MathUtils.lerp(
        1.0 + params.pulse * 0.025,
        1.24,
        params.morphGalaxy
      );
      const scale =
        THREE.MathUtils.lerp(introScale, activeScale, params.form) *
        (1 + params.halo * 0.85);

      r.mesh.scale.setScalar(scale);

      // В режиме Галактики кольца ложатся ближе к плоскости диска
      const targetTiltX = THREE.MathUtils.lerp(r.baseTiltX, 0.64 + (i - 1) * 0.14, params.morphGalaxy);
      const alignToPortal = params.pull * (1 - params.form);
      r.mesh.rotation.x = THREE.MathUtils.lerp(targetTiltX, 0, alignToPortal * 0.78) + Math.sin(t * 0.7) * 0.12;
      r.mesh.rotation.y = THREE.MathUtils.lerp(r.baseTiltY, 0, alignToPortal * 0.78) + t * 0.45;
      r.mesh.rotation.z = t;

      r.mat.uniforms.uTime.value = params.time * spinAccel;
      const ringAlpha =
        THREE.MathUtils.lerp(0.32 + params.pull * 0.55, 0.42, params.form) *
        (1 - params.morphInfinity * 0.55) *
        (1 - params.halo * 0.65);
      r.mat.uniforms.uOpacity.value = ringAlpha;
    }
  }

  public dispose(): void {
    this.mesh.geometry.dispose();
    this.material.dispose();
    (this.hitMesh.material as THREE.Material).dispose();
    this.rings.forEach((r) => {
      r.mesh.geometry.dispose();
      r.mat.dispose();
    });
  }
}
