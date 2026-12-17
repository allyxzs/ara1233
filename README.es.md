# ARA 1233 · Asistente de Calidad de Fábrica

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![ARA 1233 Asistente de Calidad de Fábrica demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1233 logo" width="96" align="left">

**Convierte inspecciones repetitivas de fábrica en una cola de automatización priorizada — minutos ahorrados por turno, calculados localmente.**

ARA 1233 · Asistente de Calidad de Fábrica. Calcula una puntuación priorizada por elemento a partir del JSON que proporcionas, un resumen y el siguiente paso recomendado: Automatiza primero el control con mayor puntuación y vuelve a medir la tasa de defectos tras una semana.
Everything runs on your machine: no account, no telemetry, no external
network, zero dependencies (TypeScript standard library only).

<br clear="left">

![Inspection automation conveyor](assets/print.png)

## Qué hace

- Ranked score (0–100) and band per item, most important first.
- Summary indicators plus the top item and the recommended next step.
- **Página trilingüe** — complete interface in English (default), Portuguese
  and Spanish, visible EN/PT/ES selector, preference saved in
  `localStorage`; hero: inspection automation conveyor. Edit the JSON in the
  page and re-run the analysis locally.
- Deterministic offline demo with fixed fictional data (2026-12-17).

![Gráfico generado por el agente](assets/grafico.svg)

## Ejemplo real (demo determinista)

```console
$ ./bin/ara1233 demo
ARA 1233 Factory Quality Assistant — demo (fictional inspections) (2026-12-17)
Tasks: 5 · manual 720 min/shift · saves 513 min/shift (42.75 h/week)
Automate now: 3 · top task: Q2
  Q2  score 92.45  [automate_now]  Label OCR inspection — line B · 120 checks/shift · manual 180 min · saves 171 min/shift · defects 5.1% · automatable 95%
  Q1  score 83.15  [automate_now]  Torque check on line A — line A · 48 checks/shift · manual 192 min · saves 163.2 min/shift · defects 3.2% · automatable 85%
  Q3  score 77.3  [automate_now]  Seal visual inspection — line A · 60 checks/shift · manual 180 min · saves 126 min/shift · defects 4.4% · automatable 70%
  Q4  score 47.2  [schedule]  Weight sampling — line C · 24 checks/shift · manual 48 min · saves 28.8 min/shift · defects 1.1% · automatable 60%
  Q5  score 42.6  [keep_manual]  Final manual audit — line C · 8 checks/shift · manual 120 min · saves 24 min/shift · defects 0.8% · automatable 20%
```

Analiza tu propio JSON (ver `exemplo/inspecoes.json`):

```console
$ ./bin/ara1233 plan exemplo/inspecoes.json
$ ./bin/ara1233 plan exemplo/inspecoes.json --json
```

## Cómo ejecutarlo

```console
$ ./bin/ara1233 serve
# open http://127.0.0.1:12330
$ make check
```

## API local

- `GET /api/health` → `{"ok":true,"agente":"ara1233","porta":12330}`
- `GET /api/demo` → deterministic demo result as JSON
- `POST /api/plan` → analyse a JSON body in the example format

## Pruebas

`make check` runs the test suite (including trilingual checks: EN/PT/ES
dictionaries with identical keys, selector + `localStorage`, the 3
READMEs linking to each other), verifies `assets/grafico.svg` byte for
byte against the `grafico` command, and runs the demo and the example.

## Privacidad

Local/private by design: binds only `127.0.0.1:12330`, no external
network, no CDN, no telemetry, no account. Your data never leaves the
machine.

## Límites honestos

Estimaciones a partir de los números que proporcionas; no controla máquinas, cámaras ni PLC y no sustituye tu sistema de calidad ni los procedimientos de seguridad.

## Licencia

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
