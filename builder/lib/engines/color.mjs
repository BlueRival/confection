// Color helpers. WCAG 2.x relative luminance and contrast on sRGB, and the DTCG color object.

export function hexToRgb(hex) {
  const m = /^#([0-9a-fA-F]{6})$/.exec(hex);
  if (!m) throw new Error(`Not a 6-digit hex color: ${hex}`);
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function rgbToHex([r, g, b]) {
  return '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();
}

function channel(v8) {
  const c = v8 / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

export function luminanceRgb([r, g, b]) {
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

export function luminance(hex) {
  return luminanceRgb(hexToRgb(hex));
}

export function contrast(hexA, hexB) {
  const a = luminance(hexA);
  const b = luminance(hexB);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

// DTCG 2025.10 color object for an opaque or alpha sRGB color.
export function dtcgColor(hex, alpha) {
  const rgb = hexToRgb(hex);
  const value = {
    colorSpace: 'srgb',
    components: rgb.map((v) => Number((v / 255).toFixed(5))),
    hex: hex.toUpperCase(),
  };
  if (alpha !== undefined && alpha !== 1) value.alpha = alpha;
  return value;
}
