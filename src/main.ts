import { readFileSync, writeFileSync } from "node:fs";
import { demo } from "./demo.ts";
import { plan } from "./core.ts";
import { graficoSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";
const args = process.argv.slice(2);
const cmd = args[0] ?? "demo";
function printResult(r: ReturnType<typeof plan>, json: boolean): void {
  if (json) { console.log(JSON.stringify(r, null, 2)); return; }
  console.log(`Tasks: ${r.summary.tasks} · manual ${r.summary.manualMinutesPerShift} min/shift · saves ${r.summary.savedMinutesPerShift} min/shift (${r.summary.savedHoursPerWeek} h/week)`);
  console.log(`Automate now: ${r.summary.automateNow} · top task: ${r.summary.topTask}`);
  for (const it of r.items) console.log(`  ${it.id}  score ${it.score}  [${it.band}]  ${it.name} — ${it.detail}`);
}
if (cmd === "--version" || cmd === "version") console.log("ara1233 1.0.0");
else if (cmd === "--help" || cmd === "help") console.log("Usage: ara1233 [demo|plan <file.json> [--json]|grafico [path]|serve|--version]");
else if (cmd === "demo") { console.log("ARA 1233 Factory Quality Assistant — demo (fictional inspections) (2026-12-17)"); printResult(demo(), args.includes("--json")); }
else if (cmd === "plan") { if (!args[1]) { console.error("plan needs a JSON file"); process.exit(2); }
  printResult(plan(JSON.parse(readFileSync(args[1], "utf-8"))), args.includes("--json")); }
else if (cmd === "grafico") { if (args[1]) writeFileSync(args[1], graficoSvg()); else process.stdout.write(graficoSvg()); }
else if (cmd === "serve") serve();
else { console.error(`unknown command: ${cmd}`); process.exit(2); }
