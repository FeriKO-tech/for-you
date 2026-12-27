import * as THREE from 'three';
import {
  computeGalaxyPosition,
  computeInfinityPosition,
  projectDirectionToHeart,
} from './heartMath';

/**
 * Высокопроизводительное облако из 3000 GPU-частиц (1 draw call, 0 постобработки):
 * - Гиперпространственный варп-прыжок из Акта 1 в Акт 2
 * - Реалтайм GLSL-морфинг через вихревое поле между 3 скульптурами:
 *   Сердце <-> Спиральная Галактика <-> 3D-Лента Бесконечности (∞)
 * - Богатая рубиново-ало-золотая палитра без белого засвета
 */
export class ParticleHeart {
  public readonly points: THREE.Points;
  private readonly material: THREE.ShaderMaterial;
  private readonly count = 3000;

  constructor() {
    const geometry = new THREE.BufferGeometry();

    const positions = new Float32Array(this.count * 3);
    const normals = new Float32Array(this.count * 3);
    const galaxyPos = new Float32Array(this.count * 3);
    const infinityMeta = new Float32Array(this.count * 3); // x: tParam, y: tubeRadius, z: tubeAngle
    const ambientPos = new Float32Array(this.count * 3);
    const haloPos = new Float32Array(this.count * 3);
    const randoms = new Float32Array(this.count * 4);

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const tmpPos = new THREE.Vector3();
    const tmpNorm = new THREE.Vector3();
    const tmpGal = new THREE.Vector3();

    for (let i = 0; i < this.count; i++) {
      const i3 = i * 3;
      const i4 = i * 4;

      const t = (i + 0.5) / this.count;
      const y = 1 - 2 * t;
      const rSphere = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i + (Math.random() - 0.5) * 0.14;

      projectDirectionToHeart(
        Math.cos(theta) * rSphere + (Math.random() - 0.5) * 0.05,
        y + (Math.random() - 0.5) * 0.05,
        Math.sin(theta) * rSphere + (Math.random() - 0.5) * 0.05,
        tmpPos,
        tmpNorm
      );

      const isShell = Math.random() < 0.84;
      const radialFactor = isShell
        ? 0.98 + Math.random() * 0.045
        : 0.48 + Math.pow(Math.random(), 0.7) * 0.48;

      positions[i3] = tmpPos.x * radialFactor;
      positions[i3 + 1] = tmpPos.y * radialFactor;
      positions[i3 + 2] = tmpPos.z * radialFactor;

      normals[i3] = tmpNorm.x;
      normals[i3 + 1] = tmpNorm.y;
      normals[i3 + 2] = tmpNorm.z;

      // Форма II: Спиральная Галактика
      computeGalaxyPosition(i, this.count, false, tmpGal);
      galaxyPos[i3] = tmpGal.x;
      galaxyPos[i3 + 1] = tmpGal.y;
      galaxyPos[i3 + 2] = tmpGal.z;

      // Форма III: Параметры потока по 3D-Бесконечности (вычисляются в движении прямо в шейдере!)
      infinityMeta[i3] = i / this.count;
      infinityMeta[i3 + 1] = 0.08 + Math.pow(Math.random(), 0.85) * 0.28;
      infinityMeta[i3 + 2] = Math.random() * Math.PI * 2;

      // Акт 1: чистое центральное окно вокруг кольца + звёздный варп-туннель по краям
      const ambAngle = Math.random() * Math.PI * 2;
      const ambRadius = 1.65 + Math.pow(Math.random(), 0.8) * 5.2;
      ambientPos[i3] = Math.cos(ambAngle) * ambRadius;
      ambientPos[i3 + 1] = Math.sin(ambAngle) * ambRadius * 1.1;
      ambientPos[i3 + 2] = (Math.random() - 0.5) * 7.0;

      // Акт 3: широкое периферийное гало (центр под письмо полностью чист)
      const haloAngle = (i / this.count) * Math.PI * 2 + (Math.random() - 0.5) * 0.3;
      const haloRing = 3.45 + Math.pow(Math.random(), 1.2) * 2.25;
      haloPos[i3] = Math.cos(haloAngle) * haloRing;
      haloPos[i3 + 1] = Math.sin(haloAngle) * haloRing;
      haloPos[i3 + 2] = (Math.random() - 0.5) * 2.0;

      // Вспомогательная проверка для компилятора (computeInfinityPosition используется в типографике)
      if (i === 0) computeInfinityPosition(0, 0.1, 0, tmpGal);

      randoms[i4] = Math.random();
      const accentStar = Math.random() < 0.07 ? 1.75 : 1.0;
      randoms[i4 + 1] = (0.52 + Math.pow(Math.random(), 2.2) * 0.88) * accentStar;
      randoms[i4 + 2] = Math.random();
      randoms[i4 + 3] = isShell ? 1.0 : 0.45;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('aNormal', new THREE.BufferAttribute(normals, 3));
    geometry.setAttribute('aGalaxyPos', new THREE.BufferAttribute(galaxyPos, 3));
    geometry.setAttribute('aInfinityMeta', new THREE.BufferAttribute(infinityMeta, 3));
    geometry.setAttribute('aAmbientPos', new THREE.BufferAttribute(ambientPos, 3));
    geometry.setAttribute('aHaloPos', new THREE.BufferAttribute(haloPos, 3));
    geometry.setAttribute('aRandom', new THREE.BufferAttribute(randoms, 4));

    this.material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uForm: { value: 0 },
        uPull: { value: 0 },
        uBurst: { value: 0 },
        uHalo: { value: 0 },
        uMorphGalaxy: { value: 0 },
        uMorphInfinity: { value: 0 },
        uMorphTurbulence: { value: 0 },
        uHaloScale: { value: new THREE.Vector2(1.15, 1.0) },
        uPulse: { value: 0 },
        uWaveRadius: { value: 0 },
        uWaveStrength: { value: 0 },
        uPointerLocal: { value: new THREE.Vector3(0, 0, 10) },
        uPointerActive: { value: 0 },
        uTapOrigin: { value: new THREE.Vector3(0, 0, 0) },
        uTapWave: { value: -1 },
        uPointScale: { value: 75 },
      },
      vertexShader: /* glsl */ `
        attribute vec3 aNormal;
        attribute vec3 aGalaxyPos;
        attribute vec3 aInfinityMeta;
        attribute vec3 aAmbientPos;
        attribute vec3 aHaloPos;
        attribute vec4 aRandom;

        uniform float uTime;
        uniform float uForm;
        uniform float uPull;
        uniform float uBurst;
        uniform float uHalo;
        uniform float uMorphGalaxy;
        uniform float uMorphInfinity;
        uniform float uMorphTurbulence;
        uniform vec2 uHaloScale;
        uniform float uPulse;
        uniform float uWaveRadius;
        uniform float uWaveStrength;
        uniform vec3 uPointerLocal;
        uniform float uPointerActive;
        uniform vec3 uTapOrigin;
        uniform float uTapWave;
        uniform float uPointScale;

        varying float vPalette;
        varying float vGlowBoost;
        varying float vAlpha;

        mat2 rot2d(float a) {
          float s = sin(a);
          float c = cos(a);
          return mat2(c, -s, s, c);
        }

        vec3 curlField(vec3 p, float t) {
          float x = sin(p.y * 1.7 + t * 0.65) + cos(p.z * 1.5 - t * 0.48);
          float y = sin(p.z * 1.6 + t * 0.58) + cos(p.x * 1.8 + t * 0.52);
          float z = sin(p.x * 1.5 - t * 0.62) + cos(p.y * 1.9 + t * 0.44);
          return vec3(x, y, z) * 0.5;
        }

        // Живой поток частиц вдоль 3D-ленты Бесконечности (∞)
        vec3 evalInfinityFlow(vec3 meta, float tSec) {
          float t = fract(meta.x + tSec * 0.065) * 6.2831853;
          float st = sin(t);
          float ct = cos(t);
          float denom = 1.0 + st * st;

          vec3 center = vec3(
            (2.05 * ct) / denom,
            (1.72 * st * ct) / denom,
            0.58 * st
          );

          float ang = meta.z + tSec * 1.4;
          float r = meta.y;
          vec3 offset = vec3(
            cos(ang) * r * 0.65,
            sin(ang) * r,
            cos(ang + 1.1) * r * 0.85
          );
          return center + offset;
        }

        void main() {
          float seed = aRandom.x;
          float sizeFactor = aRandom.y;
          vPalette = aRandom.z;
          float isShell = aRandom.w;

          // --- АКТ 1: гиперпространственный портальный варп ---
          vec3 amb = aAmbientPos;
          amb += curlField(amb * 0.35 + seed * 4.0, uTime * 0.45) * 0.24;

          float pullEase = pow(clamp(uPull, 0.0, 1.0), 1.3);
          vec3 vortexPos = amb;
          vortexPos.xy = rot2d(pullEase * (3.2 + seed * 2.5)) * amb.xy;
          // При удержании частицы устремляются сквозь Z-туннель к ядру портала
          vortexPos.z += pullEase * 3.8 * (seed - 0.35);
          vortexPos = mix(vortexPos, normalize(amb + vec3(0.001)) * (0.08 + seed * 0.14), pullEase * 0.92);

          // --- АКТ 2: Выбор и вихревой морфинг между 3 скульптурами ---
          vec3 sculptPos = position;

          if (uMorphGalaxy > 0.001) {
            vec3 gal = aGalaxyPos;
            // Дифференциальное вращение спиральных рукавов галактики
            float galDist = length(gal.xz) + 0.2;
            float orbitSpeed = uTime * (0.34 / galDist);
            gal.xz = rot2d(orbitSpeed) * gal.xz;
            sculptPos = mix(sculptPos, gal, uMorphGalaxy);
          }

          if (uMorphInfinity > 0.001) {
            vec3 infPos = evalInfinityFlow(aInfinityMeta, uTime);
            sculptPos = mix(sculptPos, infPos, uMorphInfinity);
          }

          // Вихревой разлёт в момент переключения между Сердцем / Галактикой / Бесконечностью
          if (uMorphTurbulence > 0.001) {
            vec3 turb = curlField(sculptPos * 1.4 + seed * 8.0, uTime * 2.4);
            sculptPos += turb * (uMorphTurbulence * 0.88);
            sculptPos.xz = rot2d(uMorphTurbulence * (1.2 + seed)) * sculptPos.xz;
          }

          float localForm = clamp((uForm - seed * 0.2) / 0.8, 0.0, 1.0);
          float smoothF = smoothstep(0.0, 1.0, localForm);
          float spring = 1.0 - exp(-5.5 * localForm) * cos(localForm * 5.4);

          float swirlAngle = (1.0 - smoothF) * (3.8 + seed * 2.2);
          vec3 formingPos = sculptPos;
          formingPos.xz = rot2d(swirlAngle) * sculptPos.xz;
          formingPos += curlField(sculptPos * 1.3 + seed * 5.0, uTime * 1.4) * (1.0 - smoothF) * 0.75;

          vec3 pos = mix(vortexPos, formingPos, clamp(spring, 0.0, 1.12));

          pos += aNormal * (uBurst * (0.28 + seed * 0.3));

          float activeSculpt = smoothF * (1.0 - uHalo);
          float heartWeight = activeSculpt * (1.0 - max(uMorphGalaxy, uMorphInfinity) * 0.65);

          pos += curlField(sculptPos * 1.9 + seed * 3.0, uTime * 0.85) * 0.02 * activeSculpt;
          pos += aNormal * (uPulse * (0.062 * isShell + 0.026) * heartWeight);

          float radialDist = length(sculptPos);
          float beatWave = exp(-pow((radialDist - uWaveRadius) * 3.5, 2.0)) * uWaveStrength * activeSculpt;
          pos += normalize(sculptPos + vec3(0.001)) * (beatWave * 0.035);

          float tapGlow = 0.0;
          if (uTapWave >= 0.0 && uTapWave < 3.8) {
            float dTap = distance(sculptPos, uTapOrigin);
            tapGlow = exp(-pow((dTap - uTapWave) * 4.4, 2.0)) * (1.0 - uTapWave / 3.8) * activeSculpt;
            pos += normalize(sculptPos + vec3(0.001)) * (tapGlow * 0.095);
          }

          // Магнитная рябь от курсора / пальца во всех 3 режимах
          float dPtr = distance(pos, uPointerLocal);
          float magnetic = exp(-dPtr * dPtr * 1.7) * uPointerActive * activeSculpt;
          if (magnetic > 0.001) {
            vec3 away = normalize(pos - uPointerLocal + vec3(0.0, 0.0, 0.25));
            vec3 swirl = cross(away, vec3(0.0, 1.0, 0.0));
            pos += (away * 0.12 + swirl * 0.09) * magnetic;
          }

          // --- АКТ 3: широкое периферийное гало ---
          if (uHalo > 0.001) {
            float haloEase = smoothstep(0.0, 1.0, uHalo);
            vec3 targetHalo = aHaloPos;
            targetHalo.x *= uHaloScale.x;
            targetHalo.y *= uHaloScale.y;
            targetHalo.xy = rot2d(uTime * 0.048 + seed * 0.25) * targetHalo.xy;
            pos = mix(pos, targetHalo, haloEase);
          }

          vec4 worldPos = modelMatrix * vec4(pos, 1.0);
          vec3 worldNormal = normalize(mat3(modelMatrix) * aNormal);
          vec3 viewDir = normalize(cameraPosition - worldPos.xyz);
          float ndotv = dot(worldNormal, viewDir);

          vGlowBoost = clamp(
            beatWave * 0.8 + magnetic * 1.15 + tapGlow * 1.4 + uMorphTurbulence * 0.75 + uPull * (1.0 - smoothF) * 0.65,
            0.0,
            1.5
          );

          // В Акте 1 тонкие редкие звёзды (не перекрывают белый текст!)
          float ambientVis = step(0.76, seed) * 0.48 + uPull * 0.55;
          float ambientAlpha = (0.35 + 0.65 * (0.5 + 0.5 * sin(uTime * 1.6 + seed * 14.0))) * ambientVis;

          float rimAccent = 1.0 - abs(ndotv);
          float backDim = mix(smoothstep(-0.85, 0.25, ndotv), 0.85, max(uMorphGalaxy, uMorphInfinity));
          float sculptAlpha = (0.26 + 0.34 * pow(rimAccent, 1.3) + 0.12 * isShell) * (0.4 + 0.6 * backDim);
          sculptAlpha += vGlowBoost * 0.28;

          vAlpha = mix(ambientAlpha, sculptAlpha, smoothF) * mix(1.0, 0.68, uHalo);

          vec4 mvPosition = viewMatrix * worldPos;
          float depthAtten = uPointScale / max(1.5, -mvPosition.z);
          gl_PointSize = clamp(sizeFactor * depthAtten * (1.0 + vGlowBoost * 0.34), 1.6, 11.0);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: /* glsl */ `
        varying float vPalette;
        varying float vGlowBoost;
        varying float vAlpha;

        void main() {
          vec2 uv = gl_PointCoord - vec2(0.5);
          float dist = length(uv);
          if (dist > 0.5) discard;

          float softHalo = pow(max(0.0, 1.0 - dist * 2.0), 2.5);
          float hotCore = exp(-dist * dist * 44.0);

          // Насыщенная ювелирная палитра: рубин, алый, розовое золото и тёплое золото шампанского
          vec3 deepRuby = vec3(0.74, 0.055, 0.23);
          vec3 scarlet = vec3(1.0, 0.12, 0.34);
          vec3 roseGold = vec3(1.0, 0.55, 0.67);
          vec3 champagne = vec3(1.0, 0.88, 0.72);

          vec3 baseColor;
          if (vPalette < 0.45) {
            baseColor = mix(deepRuby, scarlet, vPalette / 0.45);
          } else if (vPalette < 0.82) {
            baseColor = mix(scarlet, roseGold, (vPalette - 0.45) / 0.37);
          } else {
            baseColor = mix(roseGold, champagne, (vPalette - 0.82) / 0.18);
          }

          vec3 finalColor = mix(baseColor, champagne, clamp(hotCore * 0.45 + vGlowBoost * 0.48, 0.0, 0.95));
          float alpha = (softHalo * 0.58 + hotCore * 0.78) * vAlpha;

          gl_FragColor = vec4(finalColor, clamp(alpha, 0.0, 0.92));
        }
      `,
    });

    this.points = new THREE.Points(geometry, this.material);
    this.points.renderOrder = 3;
  }

  public update(params: {
    time: number;
    form: number;
    pull: number;
    burst: number;
    halo: number;
    morphGalaxy: number;
    morphInfinity: number;
    morphTurbulence: number;
    haloScaleX: number;
    haloScaleY: number;
    pulse: number;
    waveRadius: number;
    waveStrength: number;
    pointerLocal: THREE.Vector3;
    pointerActive: number;
    tapOrigin: THREE.Vector3;
    tapWave: number;
    pointScale: number;
  }): void {
    const u = this.material.uniforms;
    u.uTime.value = params.time;
    u.uForm.value = params.form;
    u.uPull.value = params.pull;
    u.uBurst.value = params.burst;
    u.uHalo.value = params.halo;
    u.uMorphGalaxy.value = params.morphGalaxy;
    u.uMorphInfinity.value = params.morphInfinity;
    u.uMorphTurbulence.value = params.morphTurbulence;
    (u.uHaloScale.value as THREE.Vector2).set(params.haloScaleX, params.haloScaleY);
    u.uPulse.value = params.pulse;
    u.uWaveRadius.value = params.waveRadius;
    u.uWaveStrength.value = params.waveStrength;
    (u.uPointerLocal.value as THREE.Vector3).copy(params.pointerLocal);
    u.uPointerActive.value = params.pointerActive;
    (u.uTapOrigin.value as THREE.Vector3).copy(params.tapOrigin);
    u.uTapWave.value = params.tapWave;
    u.uPointScale.value = params.pointScale;
  }

  public dispose(): void {
    this.points.geometry.dispose();
    this.material.dispose();
  }
}
