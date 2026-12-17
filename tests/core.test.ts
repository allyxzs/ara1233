import { test } from "node:test";
import assert from "node:assert/strict";
import { plan, scoreTask, validateTask } from "../src/core.ts";
import { demo } from "../src/demo.ts";
import { graficoSvg } from "../src/grafico.ts";
test("demo ranks label OCR first and saves minutes", () => {
  const r = demo(); assert.equal(r.summary.topTask, "Q2"); assert.ok(r.summary.savedMinutesPerShift > 300);
  assert.equal(r.items.length, 5);
});
test("items sorted by score desc, bands valid", () => {
  const r = demo();
  for (let i = 1; i < r.items.length; i++) assert.ok(r.items[i-1].score >= r.items[i].score);
  for (const it of r.items) assert.ok(["automate_now","schedule","keep_manual"].includes(it.band));
});
test("score caps at 100", () => {
  const it = scoreTask(validateTask({id:"X",name:"x",checksPerShift:1000,minutesPerCheck:10,defectRatePct:50,automatablePct:100}));
  assert.equal(it.score, 100); assert.equal(it.band, "automate_now");
});
test("validation rejects out-of-range percentages", () => {
  assert.throws(() => validateTask({id:"X",name:"x",checksPerShift:1,minutesPerCheck:1,defectRatePct:101,automatablePct:10}));
  assert.throws(() => plan({tasks: []}));
});
test("grafico is deterministic svg with items", () => {
  assert.equal(graficoSvg(), graficoSvg()); assert.ok(graficoSvg().includes("Q2"));
});
