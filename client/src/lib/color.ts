/** Picks black or white, whichever reads better on the given hex colour. */
export function readableInk(hex: string): string {
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map((start) => {
    const channel = parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  const brightness = 0.2126 * r + 0.7152 * g + 0.0722 * b;

  return brightness > 0.179 ? "#17161a" : "#ffffff";
}
