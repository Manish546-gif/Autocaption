import { expect, test } from "vitest";
import { refinePerson } from "../apps/workers/src/person";
const w = 192,
  at = (x: number, y: number) => y * w + x;
function scene() {
  const person = new Float32Array(w * w);
  for (let y = 20; y < 180; y++) person.fill(0.99, at(70, y), at(120, y));
  return { person, alpha: person.slice() };
}
test("Rejects connected scenery next to the head and a detached object without changing the speaker", () => {
  const { person, alpha } = scene();
  for (let y = 30; y < 39; y++) alpha.fill(0.98, at(120, y), at(160, y));
  for (let y = 146; y < 180; y++) alpha.fill(0.98, at(135, y), at(156, y));
  alpha[at(119, 35)] = 0.51;
  refinePerson(alpha, person, w, w);
  expect(alpha[at(145, 35)]).toBe(0);
  expect(alpha[at(150, 170)]).toBe(0);
  expect(alpha[at(80, 35)]).toBeCloseTo(0.99);
  expect(alpha[at(119, 35)]).toBeCloseTo(0.51);
});
test("Keeps a continuous sleeve between arm and hand, never fills holes between them", () => {
  const { person, alpha } = scene();
  for (let y = 95; y < 110; y++) {
    alpha.fill(0.9, at(30, y), at(70, y));
    person.fill(0.96, at(30, y), at(43, y));
  }
  alpha[at(51, 104)] = 0;
  refinePerson(alpha, person, w, w);
  expect(alpha[at(51, 103)]).toBeCloseTo(0.9);
  expect(alpha[at(51, 104)]).toBe(0);
  expect(alpha[at(36, 101)]).toBeCloseTo(0.9);
});
test("Is stateless across cuts, preserves a second subject and tolerates missed detections", () => {
  const { person, alpha } = scene();
  person.fill(0);
  const copy = alpha.slice();
  refinePerson(alpha, person, w, w);
  expect(Buffer.from(alpha.buffer).equals(Buffer.from(copy.buffer))).toBe(true);
  person.set(copy);
  for (let y = 30; y < 80; y++) {
    person.fill(0.92, at(130, y), at(166, y));
    alpha.fill(0.96, at(130, y), at(166, y));
  }
  refinePerson(alpha, person, w, w);
  expect(alpha[at(140, 40)]).toBeCloseTo(0.96);
  expect(alpha[at(123, 40)]).toBe(0);
});
