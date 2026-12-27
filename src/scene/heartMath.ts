import * as THREE from 'three';

export interface HeartSurfaceSample {
  position: THREE.Vector3;
  normal: THREE.Vector3;
  radialDist: number;
}

export interface HeartbeatState {
  pulse: number;
  waveRadius: number;
  waveStrength: number;
  triggeredLub: boolean;
  triggeredDub: boolean;
}

const SCALE_X = 1.24;
const SCALE_Y = 1.34;
const SCALE_Z = 1.22;
const CENTER_Y_OFFSET = -0.23;

/**
 * Скульптурная 3D-поверхность сердца с выразительными верхними долями и глубокой ложбинкой:
 * F(x, y, z) = (0.76 x^2 + 2.25 z^2 + y^2 - 1)^3 - 2.35 x^2 y^3 - 0.12 z^2 y^3 = 0
 */
export function evaluateTaubinHeart(x: number, y: number, z: number): number {
  const a = 0.76 * x * x + 2.25 * z * z + y * y - 1.0;
  const y3 = y * y * y;
  return a * a * a - 2.35 * x * x * y3 - 0.12 * z * z * y3;
}

export function computeTaubinNormal(
  x: number,
  y: number,
  z: number,
  out = new THREE.Vector3()
): THREE.Vector3 {
  const a = 0.76 * x * x + 2.25 * z * z + y * y - 1.0;
  const a2 = a * a;
  const y2 = y * y;
  const y3 = y2 * y;

  const dfdx = 4.56 * x * a2 - 4.7 * x * y3;
  const dfdy = 6.0 * y * a2 - 7.05 * x * x * y2 - 0.36 * z * z * y2;
  const dfdz = 13.5 * z * a2 - 0.24 * z * y3;

  out.set(dfdx / SCALE_X, dfdy / SCALE_Y, dfdz / SCALE_Z);
  if (out.lengthSq() < 1e-10) {
    out.set(0, 1, 0);
  } else {
    out.normalize();
  }
  return out;
}

export function projectDirectionToHeart(
  dx: number,
  dy: number,
  dz: number,
  outPos = new THREE.Vector3(),
  outNormal = new THREE.Vector3()
): HeartSurfaceSample {
  const len = Math.hypot(dx, dy, dz) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const uz = dz / len;

  const originY = 0.16;
  let lo = 0.0;
  let hi = 2.2;

  for (let i = 0; i < 20; i++) {
    const mid = (lo + hi) * 0.5;
    const px = ux * mid;
    const py = originY + uy * mid;
    const pz = uz * mid;

    if (evaluateTaubinHeart(px, py, pz) <= 0) {
      lo = mid;
    } else {
      hi = mid;
    }
  }

  const r = (lo + hi) * 0.5;
  const rawX = ux * r;
  const rawY = originY + uy * r;
  const rawZ = uz * r;

  computeTaubinNormal(rawX, rawY, rawZ, outNormal);

  outPos.set(
    rawX * SCALE_X,
    (rawY + CENTER_Y_OFFSET) * SCALE_Y,
    rawZ * SCALE_Z
  );

  return {
    position: outPos,
    normal: outNormal,
    radialDist: outPos.length(),
  };
}

/**
 * Форма II: 3D-спиральная Галактика (двурукавная логарифмическая туманность с наклоном)
 */
export function computeGalaxyPosition(
  index: number,
  total: number,
  isTypography = false,
  out = new THREE.Vector3()
): THREE.Vector3 {
  const u = (index + 0.5) / total;
  const arm = index % 3;
  const radius = isTypography
    ? 0.65 + Math.pow(u, 0.78) * 1.65
    : 0.18 + Math.pow(Math.random(), 0.75) * 2.15;

  const twist = radius * 2.35 + (arm * Math.PI * 2) / 3;
  const spread = isTypography ? (index % 5 - 2) * 0.08 : (Math.random() - 0.5) * 0.52;
  const angle = twist + spread;

  const localX = Math.cos(angle) * radius;
  const localZ = Math.sin(angle) * radius;
  const thickness = (1.0 - Math.min(1, radius / 2.4)) * (isTypography ? 0.34 : 0.42) + 0.08;
  const localY = isTypography
    ? Math.sin(index * 1.9) * thickness
    : (Math.random() - 0.5) * 2.0 * thickness;

  // Эффектный кинематографичный наклон диска галактики к зрителю (36 градусов)
  const tilt = 0.64;
  const cosT = Math.cos(tilt);
  const sinT = Math.sin(tilt);

  out.set(localX, localY * cosT - localZ * sinT, localY * sinT + localZ * cosT);
  return out;
}

/**
 * Форма III: Объёмная 3D-лента Бесконечности (лемниската Бернулли в 3D-пространстве)
 */
export function computeInfinityPosition(
  tParam: number,
  tubeRadius = 0.22,
  tubeAngle = 0,
  out = new THREE.Vector3()
): THREE.Vector3 {
  const t = tParam * Math.PI * 2;
  const sinT = Math.sin(t);
  const cosT = Math.cos(t);
  const denom = 1.0 + sinT * sinT;

  const cx = (2.05 * cosT) / denom;
  const cy = (1.72 * sinT * cosT) / denom;
  const cz = 0.58 * sinT;

  const ox = Math.cos(tubeAngle) * tubeRadius * 0.65;
  const oy = Math.sin(tubeAngle) * tubeRadius;
  const oz = Math.cos(tubeAngle + 1.1) * tubeRadius * 0.85;

  out.set(cx + ox, cy + oy, cz + oz);
  return out;
}

export function createSculpturalHeartGeometry(detail = 4): THREE.BufferGeometry {
  const geo = new THREE.IcosahedronGeometry(1, detail);
  const posAttr = geo.attributes.position as THREE.BufferAttribute;
  const normAttr = geo.attributes.normal as THREE.BufferAttribute;

  const tmpPos = new THREE.Vector3();
  const tmpNorm = new THREE.Vector3();

  for (let i = 0; i < posAttr.count; i++) {
    projectDirectionToHeart(
      posAttr.getX(i),
      posAttr.getY(i),
      posAttr.getZ(i),
      tmpPos,
      tmpNorm
    );
    posAttr.setXYZ(i, tmpPos.x, tmpPos.y, tmpPos.z);
    normAttr.setXYZ(i, tmpNorm.x, tmpNorm.y, tmpNorm.z);
  }

  posAttr.needsUpdate = true;
  normAttr.needsUpdate = true;
  geo.computeBoundingSphere();
  return geo;
}

export function generateRelaxedSurfaceSamples(count: number): HeartSurfaceSample[] {
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const dirs: THREE.Vector3[] = [];

  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const y = 1 - t * 1.82 + 0.03;
    const radius = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    dirs.push(
      new THREE.Vector3(
        Math.cos(theta) * radius,
        y,
        Math.sin(theta) * radius
      ).normalize()
    );
  }

  const positions = dirs.map(() => new THREE.Vector3());
  const normals = dirs.map(() => new THREE.Vector3());
  const forces = dirs.map(() => new THREE.Vector3());
  const diff = new THREE.Vector3();

  for (let iter = 0; iter < 80; iter++) {
    for (let i = 0; i < count; i++) {
      projectDirectionToHeart(dirs[i].x, dirs[i].y, dirs[i].z, positions[i], normals[i]);
      forces[i].set(0, 0, 0);
    }

    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        diff.subVectors(positions[i], positions[j]);
        diff.x *= 0.66;
        const distSq = Math.max(0.032, diff.lengthSq());
        const strength = 1.0 / (distSq * Math.sqrt(distSq));
        diff.multiplyScalar(strength);

        forces[i].add(diff);
        forces[j].sub(diff);
      }
    }

    const step = 0.0068 * (1 - iter / 100);
    for (let i = 0; i < count; i++) {
      const n = normals[i];
      const f = forces[i];
      f.addScaledVector(n, -f.dot(n));
      if (f.length() > 2.0) f.setLength(2.0);

      positions[i].addScaledVector(f, step);

      if (positions[i].y < -1.3) {
        positions[i].y = -1.3;
      }
      if (positions[i].y > 1.02 && Math.abs(positions[i].x) < 0.28) {
        positions[i].x += (positions[i].x >= 0 ? 1 : -1) * 0.05;
      }

      dirs[i]
        .set(
          positions[i].x / SCALE_X,
          positions[i].y / SCALE_Y - CENTER_Y_OFFSET - 0.16,
          positions[i].z / SCALE_Z
        )
        .normalize();
    }
  }

  const samples = dirs.map((d) => {
    const pos = new THREE.Vector3();
    const norm = new THREE.Vector3();
    return projectDirectionToHeart(d.x, d.y, d.z, pos, norm);
  });

  samples.sort((a, b) => b.position.z - a.position.z);
  return samples;
}

export class HeartbeatClock {
  private readonly periodSec = 1.05;
  private prevPhase = 0.95;

  public update(elapsedSec: number): HeartbeatState {
    const phase =
      (((elapsedSec % this.periodSec) + this.periodSec) % this.periodSec) /
      this.periodSec;

    const lubCenter = 0.08;
    const dubCenter = 0.27;

    const triggeredLub =
      (this.prevPhase > phase && (this.prevPhase < lubCenter || phase >= lubCenter)) ||
      (this.prevPhase < lubCenter && phase >= lubCenter);
    const triggeredDub = this.prevPhase < dubCenter && phase >= dubCenter;

    this.prevPhase = phase;

    const dLub = (phase - lubCenter) / 0.048;
    const dDub = (phase - dubCenter) / 0.056;

    const lub = Math.exp(-dLub * dLub);
    const dub = 0.66 * Math.exp(-dDub * dDub);
    const breath = 0.06 * (0.5 + 0.5 * Math.sin(phase * Math.PI * 2));

    const pulse = Math.min(1, lub + dub + breath);

    const waveAge = phase >= lubCenter ? phase - lubCenter : phase + 1 - lubCenter;
    const waveRadius = Math.min(2.8, waveAge * 3.6);
    const waveStrength = Math.max(0, 1 - waveAge * 1.45);

    return {
      pulse,
      waveRadius,
      waveStrength,
      triggeredLub,
      triggeredDub,
    };
  }
}
