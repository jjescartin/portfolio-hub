// WCAG 2.2 relative luminance and contrast, used to keep brand logos legible on pills.

const channel = (c: number) => {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};

const rgb = (hex: string) => {
  const n = parseInt(hex.replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

const luminance = (hex: string) => {
  const [r, g, b] = rgb(hex).map(channel);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

export function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const mix = (hex: string, toward: number, t: number) =>
  "#" +
  rgb(hex)
    .map((c) => Math.round(c + (toward - c) * t).toString(16).padStart(2, "0"))
    .join("");

/**
 * The brand color, nudged toward black (on light backgrounds) or white (on dark ones)
 * in small steps until it reaches `min` contrast against `bg`. The hue is kept.
 */
export function markColor(brandHex: string, bg: string, min = 3): string {
  const hex = brandHex.startsWith("#") ? brandHex : `#${brandHex}`;
  const toward = luminance(bg) > 0.5 ? 0 : 255;
  for (let t = 0; t <= 1; t += 0.05) {
    const c = mix(hex, toward, t);
    if (contrast(c, bg) >= min) return c;
  }
  return toward === 0 ? "#000000" : "#ffffff";
}
