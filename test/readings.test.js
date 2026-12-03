import { test } from "node:test";
import assert from "node:assert/strict";
import { latest, latestByStation, status, toResponse } from "../src/readings.js";

const readings = [
  { station: "BP-01", enterococcus: 4, read_at: "2026-12-02T08:15:00Z" },
  { station: "BP-01", enterococcus: 31, read_at: "2026-12-02T14:40:00Z" },
  { station: "BP-02", enterococcus: 104, read_at: "2026-12-02T09:05:00Z" },
];

test("the latest reading overall wins", () => {
  assert.equal(latest(readings).enterococcus, 31);
});

test("each station keeps only its newest reading", () => {
  assert.deepEqual(latestByStation(readings).map((r) => r.enterococcus), [31, 104]);
});

test("readings above the threshold become advisories", () => {
  assert.equal(status(readings[1]), "safe");
  assert.equal(status(readings[2]), "advisory");
  assert.equal(toResponse(readings[2]).status, "advisory");
});
