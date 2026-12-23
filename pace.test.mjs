import test from "node:test";
import assert from "node:assert/strict";
import { pace } from "./pace.js";
const run = (p, cost, n = 600) => {
  for (let i = 0; i < n; i++) p.add(cost(p.scale) + (i % 5) * 0.2);
  return p.scale;
};
test("smooth machines keep the full picture", () => assert.equal(run(pace(), () => 16.6), 1));
test("a slow graphics card gets fewer pixels until it is smooth", () => {
  const p = pace(), s = run(p, (k) => 30 * k * k);
  assert.ok(s < 1 && 30 * s * s < 22, String(s));
  assert.equal(run(p, (k) => 30 * k * k), s, "non oscilla");
});
test("when pixels are not the problem the picture stays sharp", () => {
  assert.equal(run(pace(), () => 33.3), 1);
});
test("pauses and hidden tabs do not count", () => assert.equal(run(pace(), () => 900), 1));
