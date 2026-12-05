// Monotone cubic interpolation (Fritsch–Carlson). Control points are evenly spaced
// in x, so y can be evaluated for any x — the reveal animation uses this to
// place the "pen tip" exactly on the line.

export interface Point {
  x: number;
  y: number;
}

function computeTangents(points: readonly Point[]): number[] {
  const n = points.length;
  const secants: number[] = [];
  for (let i = 0; i < n - 1; i += 1) {
    secants.push((points[i + 1].y - points[i].y) / (points[i + 1].x - points[i].x));
  }

  const tangents = new Array<number>(n).fill(0);
  tangents[0] = secants[0] ?? 0;
  tangents[n - 1] = secants[n - 2] ?? 0;
  for (let i = 1; i < n - 1; i += 1) {
    tangents[i] = secants[i - 1] * secants[i] <= 0 ? 0 : (secants[i - 1] + secants[i]) / 2;
  }

  for (let i = 0; i < n - 1; i += 1) {
    if (secants[i] === 0) {
      tangents[i] = 0;
      tangents[i + 1] = 0;
      continue;
    }
    const a = tangents[i] / secants[i];
    const b = tangents[i + 1] / secants[i];
    const magnitude = a * a + b * b;
    if (magnitude > 9) {
      const scale = 3 / Math.sqrt(magnitude);
      tangents[i] = scale * a * secants[i];
      tangents[i + 1] = scale * b * secants[i];
    }
  }
  return tangents;
}

const fmt = (value: number) => value.toFixed(2);

export function buildSmoothPath(points: readonly Point[]): string {
  const tangents = computeTangents(points);
  let d = `M${fmt(points[0].x)} ${fmt(points[0].y)}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const dx = (p1.x - p0.x) / 3;
    d += ` C${fmt(p0.x + dx)} ${fmt(p0.y + tangents[i] * dx)} ${fmt(p1.x - dx)} ${fmt(p1.y - tangents[i + 1] * dx)} ${fmt(p1.x)} ${fmt(p1.y)}`;
  }
  return d;
}

export function buildAreaPath(points: readonly Point[], baseY: number): string {
  const first = points[0];
  const last = points[points.length - 1];
  return `${buildSmoothPath(points)} L${fmt(last.x)} ${fmt(baseY)} L${fmt(first.x)} ${fmt(baseY)} Z`;
}

export function createSampler(points: readonly Point[]): (x: number) => number {
  const tangents = computeTangents(points);
  const lastIndex = points.length - 1;

  return (x: number) => {
    if (x <= points[0].x) return points[0].y;
    if (x >= points[lastIndex].x) return points[lastIndex].y;

    let i = 0;
    while (i < lastIndex - 1 && x > points[i + 1].x) i += 1;

    const p0 = points[i];
    const p1 = points[i + 1];
    const width = p1.x - p0.x;
    const t = (x - p0.x) / width;
    const t2 = t * t;
    const t3 = t2 * t;

    return (
      (2 * t3 - 3 * t2 + 1) * p0.y +
      (t3 - 2 * t2 + t) * width * tangents[i] +
      (-2 * t3 + 3 * t2) * p1.y +
      (t3 - t2) * width * tangents[i + 1]
    );
  };
}
