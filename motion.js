// Stride length (one left-right cycle) measured on the captured runs. The
// simulation advances each stride at this rate, so the planted boot does not
// slide and the cadence stays human even in a sprint.
const V = [0, 1.83, 2.96, 3.76, 8.6, 9.8], L = [1.15, 1.83, 2.37, 2.76, 4.5, 4.9];
export function strideLength(v) {
  let i = 1;
  while (i < V.length - 1 && V[i] < v) i++;
  return L[i - 1] + (L[i] - L[i - 1]) * Math.min(1, (v - V[i - 1]) / (V[i] - V[i - 1]));
}
export const SHUFFLE = 1.49;
// Radians per second for p.step. Lateral steps are shorter than running ones.
export function cadence(forward, lateral = 0) {
  const f = Math.abs(forward), s = Math.abs(lateral), tau = 2 * Math.PI;
  if (s > f) return Math.min(15, (tau * Math.hypot(s, f)) / Math.max(0.8, SHUFFLE * Math.min(1.15, 0.45 + s * 0.2)));
  return (Math.sign(forward) * tau * Math.hypot(f, s)) / strideLength(f);
}
// Ball position during a throw-in, in body space: [height, forward]. Waiting in
// front of the chest at 0, behind the head around 0.6, released at 1.
export function throwing(u) {
  const e = (a, b) => {
    const t = Math.max(0, Math.min(1, (u - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };
  const back = e(0, 0.55), out = e(0.62, 1);
  return [1.2 + 0.82 * back + 0.06 * out, 0.34 - 0.52 * back + 0.62 * out + 0.16 * Math.sin(Math.PI * back)];
}
