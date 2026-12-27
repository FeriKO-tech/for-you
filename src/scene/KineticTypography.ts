import * as THREE from 'three';
import { LOVE_PHRASES, LovePhrase, ScriptKind } from '../config';
import {
  computeGalaxyPosition,
  computeInfinityPosition,
  generateRelaxedSurfaceSamples,
} from './heartMath';

const ATLAS_WIDTH = 2048;
const ATLAS_HEIGHT = 2048;
const ATLAS_COLS = 4;
const ATLAS_ROWS = 9; // 4 x 9 = 36 ячеек (по 512 x 227 px на каждый язык)
const CELL_W = ATLAS_WIDTH / ATLAS_COLS; // 512
const CELL_H = Math.floor(ATLAS_HEIGHT / ATLAS_ROWS); // 227

function getFontCss(script: ScriptKind, italic = false): {
  font: string;
  rtl?: boolean;
} {
  switch (script) {
    case 'serif':
      return {
        font: `${italic ? 'italic ' : ''}600 54px "Cormorant Garamond", Georgia, serif`,
      };
    case 'sans':
      return {
        font: `500 40px "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`,
      };
    case 'jp':
      return {
        font: `500 46px "Noto Sans JP", "Hiragino Sans", "Yu Gothic", sans-serif`,
      };
    case 'kr':
      return {
        font: `500 46px "Noto Sans KR", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif`,
      };
    case 'sc':
      return {
        font: `500 48px "Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif`,
      };
    case 'thai':
      return {
        font: `500 44px "Noto Sans Thai", "Thonburi", "Leelawadee UI", sans-serif`,
      };
    case 'devanagari':
      return {
        font: `500 34px "Noto Sans Devanagari", "Kohinoor Devanagari", "Nirmala UI", sans-serif`,
      };
    case 'arabic':
      return {
        font: `500 50px "Noto Sans Arabic", "Geeza Pro", "Segoe UI", sans-serif`,
        rtl: true,
      };
  }
}

async function ensureAllScriptFontsLoaded(): Promise<void> {
  if (typeof document === 'undefined' || !('fonts' in document)) return;

  const checks: Array<[string, string]> = [
    ['italic 600 54px "Cormorant Garamond"', 'Я тебя люблю Je t’aime'],
    ['600 54px "Cormorant Garamond"', 'Ich liebe dich'],
    ['500 40px "Inter"', 'Σ’ αγαπώ Kocham cię Ég elska þig'],
    ['500 46px "Noto Sans JP"', '愛してる'],
    ['500 46px "Noto Sans KR"', '사랑해'],
    ['500 48px "Noto Sans SC"', '我爱你'],
    ['500 44px "Noto Sans Thai"', 'ฉันรักเธอ'],
    ['500 34px "Noto Sans Devanagari"', 'मैं तुमसे प्यार करता हूँ'],
    ['500 50px "Noto Sans Arabic"', 'أحبك'],
  ];

  const timeout = new Promise<void>((resolve) => {
    window.setTimeout(resolve, 2200);
  });

  const loadTask = (async () => {
    await Promise.allSettled(
      checks.map(([font, sample]) => document.fonts.load(font, sample))
    );
    await document.fonts.ready;
  })();

  await Promise.race([loadTask, timeout]);
}

interface InstanceCpuRecord {
  phrase: LovePhrase;
  heartPos: THREE.Vector3;
  heartNormal: THREE.Vector3;
  galaxyPos: THREE.Vector3;
  infT: number;
}

/**
 * Сверхбыстрая 3D-типографика уровня Active Theory / Zentry:
 * - ВСЕ 64 фразы (36 языков мира) рендерятся за 1 ЕДИНСТВЕННЫЙ GPU Draw Call (InstancedBufferGeometry)
 * - Единый Texture Atlas 2048x2048 без медленного CPU shadowBlur (< 6 мс генерация)
 * - Каждая фраза имеет бархатно-обсидиановую контрастную подложку, поэтому белый/золотой
 *   текст читается идеально чётко поверх рубиновых частиц
 * - Находит ближайшую к зрителю фразу для живого HUD-сканера языков
 */
export class KineticTypography {
  public readonly group = new THREE.Group();
  private instancedMesh: THREE.Mesh | null = null;
  private material: THREE.ShaderMaterial | null = null;
  private atlasTexture: THREE.CanvasTexture | null = null;

  private readonly instanceCount = 64;
  private readonly maxAnisotropy: number;
  private readonly records: InstanceCpuRecord[] = [];

  private currentFocusIndex = -1;
  private readonly onFocusChange?: (phrase: LovePhrase) => void;

  private readonly tmpLocal = new THREE.Vector3();
  private readonly tmpInf = new THREE.Vector3();
  private readonly tmpWorld = new THREE.Vector3();
  private readonly tmpNormalWorld = new THREE.Vector3();
  private readonly tmpToCam = new THREE.Vector3();
  private readonly tmpNormMat = new THREE.Matrix3();

  constructor(maxAnisotropy = 4, onFocusChange?: (phrase: LovePhrase) => void) {
    this.maxAnisotropy = maxAnisotropy;
    this.onFocusChange = onFocusChange;
    this.group.renderOrder = 6;
    void this.initAsync();
  }

  private async initAsync(): Promise<void> {
    await ensureAllScriptFontsLoaded();

    const { texture, cellWidths } = this.buildTextureAtlas();
    this.atlasTexture = texture;

    const samples = generateRelaxedSurfaceSamples(this.instanceCount);

    const baseQuad = new THREE.PlaneGeometry(1, 1);
    const instGeo = new THREE.InstancedBufferGeometry();
    instGeo.index = baseQuad.index;
    instGeo.attributes.position = baseQuad.attributes.position;
    instGeo.attributes.uv = baseQuad.attributes.uv;
    instGeo.instanceCount = this.instanceCount;

    const aHeartPos = new Float32Array(this.instanceCount * 3);
    const aHeartNormal = new Float32Array(this.instanceCount * 3);
    const aGalaxyPos = new Float32Array(this.instanceCount * 3);
    const aHaloPos = new Float32Array(this.instanceCount * 3);
    const aUvRect = new Float32Array(this.instanceCount * 4); // u0, v0, uSpan, vSpan
    const aMeta = new Float32Array(this.instanceCount * 4); // worldW, worldH, infT, instanceIdx

    const tmpGal = new THREE.Vector3();

    for (let i = 0; i < this.instanceCount; i++) {
      const phraseIdx = i % LOVE_PHRASES.length;
      const phrase = LOVE_PHRASES[phraseIdx];
      const sample = samples[i];

      const i3 = i * 3;
      const i4 = i * 4;

      const floatOffset = 0.12 + (i % 3) * 0.025;
      const hPos = sample.position
        .clone()
        .addScaledVector(sample.normal, floatOffset);

      aHeartPos[i3] = hPos.x;
      aHeartPos[i3 + 1] = hPos.y;
      aHeartPos[i3 + 2] = hPos.z;

      aHeartNormal[i3] = sample.normal.x;
      aHeartNormal[i3 + 1] = sample.normal.y;
      aHeartNormal[i3 + 2] = sample.normal.z;

      computeGalaxyPosition(i, this.instanceCount, true, tmpGal);
      aGalaxyPos[i3] = tmpGal.x;
      aGalaxyPos[i3 + 1] = tmpGal.y;
      aGalaxyPos[i3 + 2] = tmpGal.z;

      const haloAngle = (i / this.instanceCount) * Math.PI * 2;
      const haloR = 3.85 + (i % 3) * 0.45;
      aHaloPos[i3] = Math.cos(haloAngle) * haloR;
      aHaloPos[i3 + 1] = Math.sin(haloAngle) * haloR;
      aHaloPos[i3 + 2] = -0.5 + (i % 5) * 0.25;

      // Координаты ячейки в атласе 2048x2048
      const col = phraseIdx % ATLAS_COLS;
      const row = Math.floor(phraseIdx / ATLAS_COLS);
      const usedW = cellWidths[phraseIdx];
      const xOffsetPx = col * CELL_W + (CELL_W - usedW) * 0.5;
      const yTopPx = row * CELL_H;

      const u0 = xOffsetPx / ATLAS_WIDTH;
      const uSpan = usedW / ATLAS_WIDTH;
      // В Canvas Y идёт сверху вниз, в WebGL UV V идёт снизу вверх
      const v0 = 1.0 - (yTopPx + CELL_H) / ATLAS_HEIGHT;
      const vSpan = CELL_H / ATLAS_HEIGHT;

      aUvRect[i4] = u0;
      aUvRect[i4 + 1] = v0;
      aUvRect[i4 + 2] = uSpan;
      aUvRect[i4 + 3] = vSpan;

      const pixelsPerWorldUnit = 395;
      const worldW = Math.min(1.26, usedW / pixelsPerWorldUnit);
      const worldH = (CELL_H / pixelsPerWorldUnit) * (worldW / (usedW / pixelsPerWorldUnit));
      const infT = i / this.instanceCount;

      aMeta[i4] = worldW;
      aMeta[i4 + 1] = worldH;
      aMeta[i4 + 2] = infT;
      aMeta[i4 + 3] = i;

      this.records.push({
        phrase,
        heartPos: hPos,
        heartNormal: sample.normal.clone(),
        galaxyPos: tmpGal.clone(),
        infT,
      });
    }

    instGeo.setAttribute('aHeartPos', new THREE.InstancedBufferAttribute(aHeartPos, 3));
    instGeo.setAttribute('aHeartNormal', new THREE.InstancedBufferAttribute(aHeartNormal, 3));
    instGeo.setAttribute('aGalaxyPos', new THREE.InstancedBufferAttribute(aGalaxyPos, 3));
    instGeo.setAttribute('aHaloPos', new THREE.InstancedBufferAttribute(aHaloPos, 3));
    instGeo.setAttribute('aUvRect', new THREE.InstancedBufferAttribute(aUvRect, 4));
    instGeo.setAttribute('aMeta', new THREE.InstancedBufferAttribute(aMeta, 4));

    this.material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      depthTest: true,
      uniforms: {
        uAtlas: { value: texture },
        uTime: { value: 0 },
        uForm: { value: 0 },
        uHalo: { value: 0 },
        uMorphGalaxy: { value: 0 },
        uMorphInfinity: { value: 0 },
        uMorphTurbulence: { value: 0 },
        uHaloScale: { value: new THREE.Vector2(1.15, 1.0) },
        uPulse: { value: 0 },
        uFocusIndex: { value: -1 },
        uPointerLocal: { value: new THREE.Vector3(0, 0, 10) },
        uPointerActive: { value: 0 },
      },
      vertexShader: /* glsl */ `
        attribute vec3 aHeartPos;
        attribute vec3 aHeartNormal;
        attribute vec3 aGalaxyPos;
        attribute vec3 aHaloPos;
        attribute vec4 aUvRect;
        attribute vec4 aMeta;

        uniform float uTime;
        uniform float uForm;
        uniform float uHalo;
        uniform float uMorphGalaxy;
        uniform float uMorphInfinity;
        uniform float uMorphTurbulence;
        uniform vec2 uHaloScale;
        uniform float uPulse;
        uniform float uFocusIndex;
        uniform vec3 uPointerLocal;
        uniform float uPointerActive;

        varying vec2 vAtlasUv;
        varying float vOpacity;
        varying float vHighlight;

        mat2 rot2d(float a) {
          float s = sin(a);
          float c = cos(a);
          return mat2(c, -s, s, c);
        }

        vec3 evalInfinityCenter(float tBase, float tSec) {
          float t = fract(tBase + tSec * 0.042) * 6.2831853;
          float st = sin(t);
          float ct = cos(t);
          float denom = 1.0 + st * st;
          return vec3(
            (2.18 * ct) / denom,
            (1.82 * st * ct) / denom,
            0.68 * st
          );
        }

        void main() {
          float worldW = aMeta.x;
          float worldH = aMeta.y;
          float infT = aMeta.z;
          float instIdx = aMeta.w;

          // Плавное появление после сборки частичного ядра
          float stagger = fract(instIdx * 0.137) * 0.25;
          float reveal = clamp((uForm - 0.32 - stagger) / 0.45, 0.0, 1.0);
          float revealSmooth = smoothstep(0.0, 1.0, reveal);

          // Базовая позиция в режиме Сердца
          float floatWave = sin(uTime * 1.5 + instIdx * 0.6) * 0.022;
          vec3 anchor = aHeartPos + aHeartNormal * (floatWave + uPulse * 0.068 * (1.0 - uHalo));

          // Морфинг в Галактику
          if (uMorphGalaxy > 0.001) {
            vec3 gal = aGalaxyPos;
            float galDist = length(gal.xz) + 0.25;
            gal.xz = rot2d(uTime * (0.26 / galDist)) * gal.xz;
            anchor = mix(anchor, gal, uMorphGalaxy);
          }

          // Морфинг в 3D-Бесконечность
          if (uMorphInfinity > 0.001) {
            vec3 inf = evalInfinityCenter(infT, uTime);
            anchor = mix(anchor, inf, uMorphInfinity);
          }

          if (uMorphTurbulence > 0.001) {
            anchor.xz = rot2d(uMorphTurbulence * 0.9) * anchor.xz;
            anchor *= 1.0 + uMorphTurbulence * 0.22;
          }

          float dPtr = distance(anchor, uPointerLocal);
          float hover = exp(-dPtr * dPtr * 2.0) * uPointerActive * (1.0 - uHalo);

          // Акт 3: уход в далёкое периферийное кольцо (чтобы письмо в центре было абсолютно чистым)
          if (uHalo > 0.001) {
            vec3 hTarget = aHaloPos;
            hTarget.x *= uHaloScale.x;
            hTarget.y *= uHaloScale.y;
            anchor = mix(anchor, hTarget, smoothstep(0.0, 1.0, uHalo));
          }

          vec4 worldCenter = modelMatrix * vec4(anchor, 1.0);
          vec3 toCam = normalize(cameraPosition - worldCenter.xyz);
          vec3 worldNorm = normalize(mat3(modelMatrix) * aHeartNormal);

          // В режиме Сердца используем угол нормали, в Галактике/Бесконечности — Z-глубину к камере
          float heartFacing = smoothstep(-0.18, 0.55, dot(worldNorm, toCam));
          float camDist = distance(cameraPosition, worldCenter.xyz);
          float openSpaceDepth = smoothstep(11.5, 6.2, camDist);
          float altWeight = max(uMorphGalaxy, uMorphInfinity);
          float depthFactor = mix(heartFacing, openSpaceDepth, altWeight);

          float isFocused = 1.0 - step(0.5, abs(instIdx - uFocusIndex));
          vHighlight = clamp(isFocused * (1.0 - uHalo) + hover * 0.85, 0.0, 1.0);

          // Чёткая иерархия глубины: передние фразы яркие (0.98), задние почти растворены (0.04)
          float activeOpacity = mix(0.035, 0.98, pow(depthFactor, 1.25));
          activeOpacity = max(activeOpacity, vHighlight * 1.0);
          float haloOpacity = 0.09 * depthFactor;

          vOpacity = mix(activeOpacity, haloOpacity, uHalo) * revealSmooth * (1.0 - uMorphTurbulence * 0.45);

          float scaleMult = mix(0.76, 1.05, depthFactor) * (1.0 + vHighlight * 0.22) * (0.75 + 0.25 * revealSmooth);

          // Быстрый GPU-биллбординг в пространстве камеры
          vec3 camRight = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
          vec3 camUp = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);

          vec3 vertexWorld = worldCenter.xyz
            + camRight * (position.x * worldW * scaleMult)
            + camUp * (position.y * worldH * scaleMult);

          vAtlasUv = aUvRect.xy + uv * aUvRect.zw;

          if (vOpacity < 0.01) {
            gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          } else {
            gl_Position = projectionMatrix * viewMatrix * vec4(vertexWorld, 1.0);
          }
        }
      `,
      fragmentShader: /* glsl */ `
        uniform sampler2D uAtlas;

        varying vec2 vAtlasUv;
        varying float vOpacity;
        varying float vHighlight;

        void main() {
          vec4 tex = texture2D(uAtlas, vAtlasUv);
          if (tex.a < 0.015) discard;

          // В фокусе или под пальцем белый глиф окрашивается в благородное золото шампанского
          vec3 champagne = vec3(1.0, 0.87, 0.65);
          vec3 softRose = vec3(1.0, 0.88, 0.92);
          vec3 glyphTint = mix(softRose, champagne, vHighlight);

          // Тёмная подложка в атласе имеет низкую яркость RGB, а буквы — высокую яркость RGB:
          // умножаем только светлые пиксели букв, сохраняя тёмный контрастный ореол!
          float luma = dot(tex.rgb, vec3(0.299, 0.587, 0.114));
          vec3 finalRgb = mix(tex.rgb, glyphTint, smoothstep(0.25, 0.85, luma));

          gl_FragColor = vec4(finalRgb, tex.a * vOpacity);
        }
      `,
    });

    this.instancedMesh = new THREE.Mesh(instGeo, this.material);
    this.instancedMesh.frustumCulled = false;
    this.group.add(this.instancedMesh);
  }

  /**
   * Рендерит все 36 языков в единый атлас 2048x2048 с бархатно-чёрной подложкой
   * под каждой фразой (без медленного shadowBlur — мгновенно и контрастно!)
   */
  private buildTextureAtlas(): {
    texture: THREE.CanvasTexture;
    cellWidths: number[];
  } {
    const canvas = document.createElement('canvas');
    canvas.width = ATLAS_WIDTH;
    canvas.height = ATLAS_HEIGHT;
    const ctx = canvas.getContext('2d')!;
    ctx.clearRect(0, 0, ATLAS_WIDTH, ATLAS_HEIGHT);

    const cellWidths: number[] = [];

    for (let i = 0; i < LOVE_PHRASES.length; i++) {
      const phrase = LOVE_PHRASES[i];
      const spec = getFontCss(phrase.script, phrase.italic);

      const col = i % ATLAS_COLS;
      const row = Math.floor(i / ATLAS_COLS);
      const cellCenterX = col * CELL_W + CELL_W * 0.5;
      const cellCenterY = row * CELL_H + CELL_H * 0.5;

      ctx.save();
      ctx.font = spec.font;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.direction = spec.rtl ? 'rtl' : 'ltr';

      const m = ctx.measureText(phrase.text);
      const textW = Math.min(CELL_W - 44, Math.max(84, Math.ceil(m.width)));
      const usedW = Math.min(CELL_W - 8, textW + 56);
      cellWidths.push(usedW);

      // 1. Быстрая эллиптическая обсидиановая подушка контраста под текстом
      const rx = usedW * 0.48;
      const ry = 46;
      ctx.save();
      ctx.translate(cellCenterX, cellCenterY);
      ctx.scale(rx / ry, 1);
      const grad = ctx.createRadialGradient(0, 0, 4, 0, 0, ry);
      grad.addColorStop(0, 'rgba(6, 2, 10, 0.84)');
      grad.addColorStop(0.58, 'rgba(8, 2, 12, 0.58)');
      grad.addColorStop(1, 'rgba(6, 2, 10, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, ry, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 2. Чёткий тёмный контур вокруг букв + кристально-белое заполнение
      ctx.lineJoin = 'round';
      ctx.miterLimit = 2;
      ctx.lineWidth = 4.5;
      ctx.strokeStyle = 'rgba(5, 1, 8, 0.92)';
      ctx.strokeText(phrase.text, cellCenterX, cellCenterY);

      ctx.fillStyle = '#ffffff';
      ctx.fillText(phrase.text, cellCenterX, cellCenterY);
      ctx.restore();
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.anisotropy = this.maxAnisotropy;
    texture.generateMipmaps = true;
    texture.needsUpdate = true;

    return { texture, cellWidths };
  }

  public update(params: {
    time: number;
    form: number;
    halo: number;
    morphGalaxy: number;
    morphInfinity: number;
    morphTurbulence: number;
    haloScaleX: number;
    haloScaleY: number;
    pulse: number;
    camera: THREE.Camera;
    parentMatrixWorld: THREE.Matrix4;
    pointerLocal: THREE.Vector3;
    pointerActive: number;
  }): void {
    if (!this.material || this.records.length === 0) return;

    const u = this.material.uniforms;
    u.uTime.value = params.time;
    u.uForm.value = params.form;
    u.uHalo.value = params.halo;
    u.uMorphGalaxy.value = params.morphGalaxy;
    u.uMorphInfinity.value = params.morphInfinity;
    u.uMorphTurbulence.value = params.morphTurbulence;
    (u.uHaloScale.value as THREE.Vector2).set(params.haloScaleX, params.haloScaleY);
    u.uPulse.value = params.pulse;
    (u.uPointerLocal.value as THREE.Vector3).copy(params.pointerLocal);
    u.uPointerActive.value = params.pointerActive;

    // Определяем ближайшую центральную фразу на переднем плане для живого HUD-сканера
    if (params.form > 0.6 && params.halo < 0.35) {
      this.tmpNormMat.getNormalMatrix(params.parentMatrixWorld);
      let bestScore = -999;
      let bestIdx = -1;

      for (let i = 0; i < this.records.length; i++) {
        const rec = this.records[i];
        this.tmpLocal.copy(rec.heartPos);

        if (params.morphGalaxy > 0.5) {
          this.tmpLocal.copy(rec.galaxyPos);
          const d = Math.hypot(this.tmpLocal.x, this.tmpLocal.z) + 0.25;
          const a = params.time * (0.26 / d);
          const cosA = Math.cos(a);
          const sinA = Math.sin(a);
          const nx = this.tmpLocal.x * cosA - this.tmpLocal.z * sinA;
          const nz = this.tmpLocal.x * sinA + this.tmpLocal.z * cosA;
          this.tmpLocal.x = nx;
          this.tmpLocal.z = nz;
        } else if (params.morphInfinity > 0.5) {
          const tFlow = (rec.infT + params.time * 0.042) % 1;
          computeInfinityPosition(tFlow, 0, 0, this.tmpInf);
          this.tmpLocal.copy(this.tmpInf);
        }

        this.tmpWorld.copy(this.tmpLocal).applyMatrix4(params.parentMatrixWorld);
        this.tmpToCam.subVectors(params.camera.position, this.tmpWorld).normalize();

        let score = this.tmpWorld.z;
        if (params.morphGalaxy < 0.5 && params.morphInfinity < 0.5) {
          this.tmpNormalWorld
            .copy(rec.heartNormal)
            .applyMatrix3(this.tmpNormMat)
            .normalize();
          score = this.tmpNormalWorld.dot(this.tmpToCam);
        }

        if ( params.pointerActive > 0.4 ) {
          const ptrBoost = Math.exp(-this.tmpLocal.distanceToSquared(params.pointerLocal) * 2.2);
          score += ptrBoost * 0.9;
        }

        if (score > bestScore) {
          bestScore = score;
          bestIdx = i;
        }
      }

      if (bestIdx !== -1 && bestIdx !== this.currentFocusIndex) {
        this.currentFocusIndex = bestIdx;
        u.uFocusIndex.value = bestIdx;
        this.onFocusChange?.(this.records[bestIdx].phrase);
      }
    }
  }

  public dispose(): void {
    this.instancedMesh?.geometry.dispose();
    this.material?.dispose();
    this.atlasTexture?.dispose();
  }
}
