import { demo } from "./demo.ts";
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
export function graficoSvg(): string {
  const { items } = demo(); const h = 90 + items.length * 52;
  const rows = items.map((it, i) => {
    const y = 70 + i * 52;
    return `<text x="24" y="${y + 16}" fill="#f4f1f8" font-size="14">${esc(it.id)} ${esc(it.name)}</text>` +
      `<rect x="24" y="${y + 24}" width="520" height="14" rx="7" fill="#ffffff22"/>` +
      `<rect x="24" y="${y + 24}" width="${(520 * it.score / 100).toFixed(1)}" height="14" rx="7" fill="#ff5da2"/>` +
      `<text x="556" y="${y + 36}" fill="#ffb3d1" font-size="14" font-weight="bold">${it.score}</text>`;
  }).join("\n");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="${h}" viewBox="0 0 640 ${h}">\n<rect width="640" height="${h}" fill="#1d0a14"/>\n<text x="24" y="40" fill="#ffffff" font-size="20" font-weight="bold">ARA 1233 · automation score per inspection</text>\n${rows}\n</svg>\n`;
}
