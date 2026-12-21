import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

// WCAG relative luminance for the portable palettes' sRGB hex colors.
function luminance(hex: string) {
  assert.match(hex, /^#[0-9a-f]{6}$/i);
  const [r, g, b] = [1, 3, 5].map((start) => {
    const c = parseInt(hex.slice(start, start + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

for (const theme of ["lobster", "redhat"]) {
  const file = new URL(`../plugins/${theme}-theme/themes/${theme}.json`, import.meta.url);
  const palette = JSON.parse(readFileSync(file, "utf8"));
  for (const mode of ["dark", "light"]) {
    test(`${theme} ${mode} text pairs meet WCAG AA contrast`, () => {
      const colors = palette[mode];
      for (const surface of ["background", "card", "popover", "primary", "secondary", "muted", "accent", "destructive"]) {
        const foreground = surface === "background" ? "foreground" : `${surface}-foreground`;
        const a = luminance(colors[surface]);
        const b = luminance(colors[foreground]);
        const contrast = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
        assert.ok(contrast >= 4.5, `${foreground} on ${surface} has contrast ${contrast.toFixed(2)}`);
      }
    });
  }
}
