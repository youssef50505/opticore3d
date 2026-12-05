// Pure optics formulas. No Three.js here, so they are easy to test and explain.

const toRad = (deg: number) => (deg * Math.PI) / 180;
const toDeg = (rad: number) => (rad * 180) / Math.PI;

/**
 * Critical angle: θc = arcsin(n2 / n1), measured from the NORMAL of the core/cladding surface.
 * Light hitting the surface at an angle >= θc is totally reflected (needs n1 > n2).
 */
export function criticalAngle(n1: number, n2: number): number {
  if (!(n1 > n2) || n2 <= 0) throw new RangeError('Total internal reflection needs n1 > n2 > 0');
  return toDeg(Math.asin(n2 / n1));
}

/** Numerical aperture: NA = sqrt(n1² − n2²). */
export function numericalAperture(n1: number, n2: number): number {
  if (!(n1 > n2) || n2 <= 0) throw new RangeError('Needs n1 > n2 > 0');
  return Math.sqrt(n1 * n1 - n2 * n2);
}

/** Acceptance angle from air (n0 = 1): θmax = arcsin(NA). If NA >= 1 every angle is accepted (90°). */
export function acceptanceAngle(n1: number, n2: number, n0 = 1): number {
  const ratio = numericalAperture(n1, n2) / n0;
  return ratio >= 1 ? 90 : toDeg(Math.asin(ratio));
}

/** Snell's law: n1·sinθ1 = n2·sinθ2. Returns θ2 in degrees, or null if there is no refracted ray (TIR). */
export function refract(theta1Deg: number, n1: number, n2: number): number | null {
  const s = (n1 * Math.sin(toRad(theta1Deg))) / n2;
  return Math.abs(s) > 1 ? null : toDeg(Math.asin(s));
}

export interface Point2D { x: number; y: number }

export interface RayTrace {
  guided: boolean;
  /** Angle of incidence on the core/cladding surface (from the normal), degrees. */
  incidenceDeg: number;
  criticalDeg: number;
  /** Polyline from the axis start to the end (or to the point where light leaves the core). */
  points: Point2D[];
  reason: 'guided' | 'below-critical-angle';
}

const EPS = 1e-9; // float tolerance so "exactly critical" counts as guided

/**
 * Meridional ray in a 2D side view of the core.
 * @param axisAngleDeg angle between the ray and the fibre AXIS (0 = straight along the fibre).
 *   Angle of incidence on the wall = 90° − axisAngle, because the wall normal is perpendicular to the axis.
 * @param length fibre length shown (same unit as coreRadius)
 */
export function traceRay(
  axisAngleDeg: number,
  n1: number,
  n2: number,
  length: number,
  coreRadius = 1,
): RayTrace {
  if (axisAngleDeg < 0 || axisAngleDeg > 90) throw new RangeError('axis angle must be 0..90°');
  const incidenceDeg = 90 - axisAngleDeg;
  const criticalDeg = criticalAngle(n1, n2);
  const guided = incidenceDeg + EPS >= criticalDeg;

  const points: Point2D[] = [{ x: 0, y: 0 }];
  const slope = Math.tan(toRad(axisAngleDeg));

  // Straight along the axis: never touches the wall.
  if (slope < EPS) {
    points.push({ x: length, y: 0 });
    return { guided: true, incidenceDeg, criticalDeg, points, reason: 'guided' };
  }

  // x distance for the ray to climb from the axis to the wall, then wall to wall.
  const firstHit = coreRadius / slope;
  if (firstHit >= length) {
    points.push({ x: length, y: slope * length });
    return { guided, incidenceDeg, criticalDeg, points, reason: guided ? 'guided' : 'below-critical-angle' };
  }

  points.push({ x: firstHit, y: coreRadius });
  if (!guided) return { guided, incidenceDeg, criticalDeg, points, reason: 'below-critical-angle' };

  const step = (2 * coreRadius) / slope;
  let x = firstHit;
  let y = coreRadius;
  while (x + step < length && points.length < 10_000) {
    x += step;
    y = -y;
    points.push({ x, y });
  }
  // Finish the last partial segment up to `length`.
  const remaining = length - x;
  points.push({ x: length, y: y + (y > 0 ? -1 : 1) * slope * remaining });
  return { guided: true, incidenceDeg, criticalDeg, points, reason: 'guided' };
}

/**
 * Light enters the fiber end from air at `entryDeg` (measured from the fiber axis).
 * It bends toward the axis (Snell): n0 * sin(entry) = n1 * sin(axisAngle). Returns the angle inside the core.
 */
export function entryToAxisAngle(entryDeg: number, n1: number, n0 = 1): number {
  const s = (n0 * Math.sin(toRad(entryDeg))) / n1;
  return toDeg(Math.asin(Math.min(1, Math.max(-1, s))));
}
