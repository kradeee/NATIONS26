// Keeps the game smooth: when frames take too long the picture is drawn with
// fewer pixels, a step at a time. If that does not help, the limit is elsewhere
// and the sharpness comes back.
const STEPS = [1, 0.85, 0.72, 0.6];
export function pace() {
  let step = 0, times = [], wait = 0, before = 0, stuck = false;
  return {
    get scale() {
      return STEPS[step];
    },
    reset() {
      step = wait = before = 0;
      times = [];
      stuck = false;
    },
    // ms: time since the previous frame. True when the scale has changed.
    add(ms) {
      // Hidden tabs and loading are not slowness.
      if (stuck || !(ms > 0) || ms > 250) return false;
      if (wait > 0) return wait--, false;
      times.push(ms);
      if (times.length < 45) return false;
      const mid = times.sort((a, b) => a - b)[22];
      times = [];
      if (before && mid > before * 0.93) {
        step--;
        stuck = true;
        return true;
      }
      before = 0;
      // Slower than about 48 frames a second.
      if (mid < 21 || step === STEPS.length - 1) return false;
      before = mid;
      step++;
      wait = 12;
      return true;
    },
  };
}
