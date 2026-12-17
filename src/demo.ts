import { plan } from "./core.ts";
export const DEMO_INPUT = {
  "tasks": [
    {
      "id": "Q1",
      "name": "Torque check on line A",
      "line": "A",
      "checksPerShift": 48,
      "minutesPerCheck": 4,
      "defectRatePct": 3.2,
      "automatablePct": 85
    },
    {
      "id": "Q2",
      "name": "Label OCR inspection",
      "line": "B",
      "checksPerShift": 120,
      "minutesPerCheck": 1.5,
      "defectRatePct": 5.1,
      "automatablePct": 95
    },
    {
      "id": "Q3",
      "name": "Seal visual inspection",
      "line": "A",
      "checksPerShift": 60,
      "minutesPerCheck": 3,
      "defectRatePct": 4.4,
      "automatablePct": 70
    },
    {
      "id": "Q4",
      "name": "Weight sampling",
      "line": "C",
      "checksPerShift": 24,
      "minutesPerCheck": 2,
      "defectRatePct": 1.1,
      "automatablePct": 60
    },
    {
      "id": "Q5",
      "name": "Final manual audit",
      "line": "C",
      "checksPerShift": 8,
      "minutesPerCheck": 15,
      "defectRatePct": 0.8,
      "automatablePct": 20
    }
  ]
};
export const demo = () => plan(DEMO_INPUT);
