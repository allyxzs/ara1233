# ARA 1233 · Assistente de Qualidade de Fábrica

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![ARA 1233 Assistente de Qualidade de Fábrica demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1233 logo" width="96" align="left">

**Transforme inspeções repetitivas de fábrica numa fila de automação priorizada — minutos economizados por turno, calculados localmente.**

ARA 1233 · Assistente de Qualidade de Fábrica — automatiza tarefas repetitivas de qualidade de fábrica (família ARA 12xx). Calcula uma pontuação priorizada por item a partir do JSON que você fornece, um resumo e o próximo passo recomendado: Automatize primeiro a checagem de maior pontuação e meça de novo a taxa de defeitos após uma semana.
Everything runs on your machine: no account, no telemetry, no external
network, zero dependencies (TypeScript standard library only).

<br clear="left">

![Inspection automation conveyor](assets/print.png)

## O que faz

- Ranked score (0–100) and band per item, most important first.
- Summary indicators plus the top item and the recommended next step.
- **Página trilíngue** — complete interface in English (default), Portuguese
  and Spanish, visible EN/PT/ES selector, preference saved in
  `localStorage`; hero: inspection automation conveyor. Edit the JSON in the
  page and re-run the analysis locally.
- Deterministic offline demo with fixed fictional data (2026-12-17).

![Gráfico gerado pelo agente](assets/grafico.svg)

## Exemplo real (demo determinística)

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

Analise seu próprio JSON (veja `exemplo/inspecoes.json`):

```console
$ ./bin/ara1233 plan exemplo/inspecoes.json
$ ./bin/ara1233 plan exemplo/inspecoes.json --json
```

## Como rodar

```console
$ ./bin/ara1233 serve
# open http://127.0.0.1:12330
$ make check
```

## API local

- `GET /api/health` → `{"ok":true,"agente":"ara1233","porta":12330}`
- `GET /api/demo` → deterministic demo result as JSON
- `POST /api/plan` → analyse a JSON body in the example format

## Testes

`make check` runs the test suite (including trilingual checks: EN/PT/ES
dictionaries with identical keys, selector + `localStorage`, the 3
READMEs linking to each other), verifies `assets/grafico.svg` byte for
byte against the `grafico` command, and runs the demo and the example.

## Privacidade

Local/private by design: binds only `127.0.0.1:12330`, no external
network, no CDN, no telemetry, no account. Your data never leaves the
machine.

## Limites honestos

Estimativas a partir dos números que você fornece; não controla máquinas, câmeras ou CLPs e não substitui seu sistema de qualidade nem procedimentos de segurança.

## Licença

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
