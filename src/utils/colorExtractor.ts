/**
 * Extracts a palette of distinct dominant hex colours from an image URL
 * entirely in the browser using an offscreen canvas.
 */
export async function extractColorsFromImage(
  imageUrl: string,
  maxColors = 5
): Promise<string[]> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';

    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve([]);
          return;
        }

        const sampleSize = 64;
        canvas.width = sampleSize;
        canvas.height = sampleSize;
        ctx.drawImage(img, 0, 0, sampleSize, sampleSize);

        const { data } = ctx.getImageData(0, 0, sampleSize, sampleSize);
        const buckets = new Map<string, { r: number; g: number; b: number; count: number }>();

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const a = data[i + 3];

          if (a < 128) continue;

          // Quantize to 24-step buckets to group near-identical shades
          const qr = Math.round(r / 24) * 24;
          const qg = Math.round(g / 24) * 24;
          const qb = Math.round(b / 24) * 24;
          const key = `${qr},${qg},${qb}`;

          const existing = buckets.get(key);
          if (existing) {
            existing.r += r;
            existing.g += g;
            existing.b += b;
            existing.count += 1;
          } else {
            buckets.set(key, { r, g, b, count: 1 });
          }
        }

        const sorted = Array.from(buckets.values()).sort((a, b) => b.count - a.count);
        const selected: Array<{ r: number; g: number; b: number }> = [];

        for (const bucket of sorted) {
          const avgR = Math.round(bucket.r / bucket.count);
          const avgG = Math.round(bucket.g / bucket.count);
          const avgB = Math.round(bucket.b / bucket.count);

          const isTooClose = selected.some((c) => {
            const dr = c.r - avgR;
            const dg = c.g - avgG;
            const db = c.b - avgB;
            return Math.sqrt(dr * dr + dg * dg + db * db) < 42;
          });

          if (!isTooClose) {
            selected.push({ r: avgR, g: avgG, b: avgB });
            if (selected.length >= maxColors) break;
          }
        }

        const hexList = selected.map(
          ({ r, g, b }) =>
            `#${[r, g, b].map((v) => Math.min(255, Math.max(0, v)).toString(16).padStart(2, '0')).join('')}`
        );

        resolve(hexList);
      } catch {
        resolve([]);
      }
    };

    img.onerror = () => resolve([]);
    img.src = imageUrl;
  });
}
