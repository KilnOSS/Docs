import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * The real Kiln app icon for Open Graph images. Satori (next/og) cannot read
 * files from `public/`, so the 256px PNG is inlined as a data URI once at
 * module load. Every visual property is explicit because OG renderers do not
 * process Tailwind classes.
 */
const iconDataUri = `data:image/png;base64,${readFileSync(
  join(process.cwd(), 'public', 'kiln-icon-256.png'),
).toString('base64')}`;

export function OgMark() {
  return (
    // oxlint-disable-next-line next/no-img-element -- Satori (next/og) renders native img elements with data URIs, not next/image
    <img
      src={iconDataUri}
      width={72}
      height={72}
      alt=""
      style={{
        width: 72,
        height: 72,
        borderRadius: 16,
      }}
    />
  );
}

export const ogColors = {
  primaryColor: 'rgba(244, 63, 94, 0.32)',
  primaryTextColor: '#fb7185',
};
