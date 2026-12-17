// ARA 1233 core: rank repetitive factory quality checks for automation.
export interface Task { id: string; name: string; line?: string; checksPerShift: number;
  minutesPerCheck: number; defectRatePct: number; automatablePct: number }
export interface Item { id: string; name: string; score: number; band: string; detail: string;
  savedMinutesPerShift: number; manualMinutesPerShift: number }
const r2 = (x: number): number => Math.round(x * 100) / 100;
function num(v: unknown, field: string): number {
  if (typeof v !== "number" || !Number.isFinite(v)) throw new Error(`field ${field} must be a number`);
  return v;
}
export function validateTask(raw: unknown): Task {
  const t = raw as Record<string, unknown>;
  if (!t || typeof t.id !== "string" || typeof t.name !== "string") throw new Error("task needs id and name");
  const task: Task = { id: t.id, name: t.name, line: typeof t.line === "string" ? t.line : "",
    checksPerShift: num(t.checksPerShift, "checksPerShift"), minutesPerCheck: num(t.minutesPerCheck, "minutesPerCheck"),
    defectRatePct: num(t.defectRatePct, "defectRatePct"), automatablePct: num(t.automatablePct, "automatablePct") };
  if (task.checksPerShift < 0 || task.minutesPerCheck < 0) throw new Error("checks/minutes must be >= 0");
  if (task.defectRatePct < 0 || task.defectRatePct > 100) throw new Error("defectRatePct must be 0..100");
  if (task.automatablePct < 0 || task.automatablePct > 100) throw new Error("automatablePct must be 0..100");
  return task;
}
export function scoreTask(t: Task): Item {
  const manual = t.checksPerShift * t.minutesPerCheck;
  const saved = manual * t.automatablePct / 100;
  const score = r2(Math.min(100, t.automatablePct * 0.55 + Math.min(manual / 4, 30) + t.defectRatePct * 2));
  const band = score >= 70 ? "automate_now" : score >= 45 ? "schedule" : "keep_manual";
  return { id: t.id, name: t.name, score, band,
    detail: `line ${t.line || "-"} · ${t.checksPerShift} checks/shift · manual ${r2(manual)} min · saves ${r2(saved)} min/shift · defects ${t.defectRatePct}% · automatable ${t.automatablePct}%`,
    savedMinutesPerShift: r2(saved), manualMinutesPerShift: r2(manual) };
}
export function plan(input: unknown) {
  const arr = Array.isArray(input) ? input : (input as { tasks?: unknown }).tasks;
  if (!Array.isArray(arr) || arr.length === 0) throw new Error("input must be an array or {tasks:[...]}");
  const items = arr.map(validateTask).map(scoreTask).sort((x, y) => y.score - x.score || x.id.localeCompare(y.id));
  const saved = r2(items.reduce((s, i) => s + i.savedMinutesPerShift, 0));
  const manual = r2(items.reduce((s, i) => s + i.manualMinutesPerShift, 0));
  return { agente: "ara1233", summary: { tasks: items.length, manualMinutesPerShift: manual,
      savedMinutesPerShift: saved, savedHoursPerWeek: r2(saved * 5 / 60),
      automateNow: items.filter(i => i.band === "automate_now").length, topTask: items[0].id }, items };
}
