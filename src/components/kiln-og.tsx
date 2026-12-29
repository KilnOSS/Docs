import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ImageResponse } from 'takumi-js/response';

/**
 * The real Kiln app icon, inlined for Open Graph renders. Takumi cannot read
 * `public/`, so the 256px PNG is embedded as a data URI once at module load.
 */
const kilnIcon = `data:image/png;base64,${readFileSync(
  join(process.cwd(), 'public', 'kiln-icon-256.png'),
).toString('base64')}`;

/** Colours pulled from the Kiln app icon: amber, orange, kiln red, and warm ink. */
const palette = {
  ink: '#120b0c',
  cream: '#fff7ed',
  muted: 'rgba(255, 247, 237, 0.64)',
  faint: 'rgba(255, 247, 237, 0.46)',
  line: 'rgba(255, 247, 237, 0.13)',
  amber: '#f2cf6b',
  orange: '#e98817',
  red: '#e13339',
};

function KilnIcon() {
  return (
    // oxlint-disable-next-line next/no-img-element -- Takumi renders native img elements with data URIs, not next/image
    <img
      src={kilnIcon}
      width={56}
      height={56}
      alt=""
      style={{ borderRadius: 14, display: 'flex' }}
    />
  );
}

export type KilnOgOptions = {
  /** Small uppercase label in the top-right pill, e.g. "User Guide". */
  eyebrow: string;
  title: string;
  description?: string;
};

export function renderKilnOg({ eyebrow, title, description }: KilnOgOptions) {
  const titleSize = title.length > 30 ? 58 : title.length > 22 ? 68 : 78;

  return new ImageResponse(
    <div
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        width: 1200,
        height: 630,
        overflow: 'hidden',
        backgroundColor: palette.ink,
        color: palette.cream,
        backgroundImage: 'linear-gradient(135deg, #1c0d0d 0%, #120b0c 46%, #0c0708 100%)',
      }}
    >
      {/* Warm kiln glows, echoing the amber-to-red icon */}
      <div
        style={{
          position: 'absolute',
          top: -250,
          left: -190,
          display: 'flex',
          width: 780,
          height: 780,
          borderRadius: 999,
          backgroundImage:
            'radial-gradient(circle, rgba(225, 51, 57, 0.46) 0%, rgba(225, 51, 57, 0.16) 38%, rgba(225, 51, 57, 0) 70%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: -340,
          right: -170,
          display: 'flex',
          width: 760,
          height: 760,
          borderRadius: 999,
          backgroundImage:
            'radial-gradient(circle, rgba(233, 136, 23, 0.34) 0%, rgba(242, 207, 107, 0.10) 42%, rgba(233, 136, 23, 0) 70%)',
        }}
      />

      {/* Icon gradient hairline */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          display: 'flex',
          width: 1200,
          height: 8,
          backgroundImage: `linear-gradient(90deg, ${palette.red} 0%, ${palette.orange} 55%, ${palette.amber} 100%)`,
        }}
      />

      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '52px 72px 0',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 16 }}>
          <KilnIcon />
          <span style={{ fontSize: 34, fontWeight: 700, letterSpacing: '-0.02em' }}>Kiln</span>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
            padding: '9px 16px',
            borderRadius: 999,
            border: '1px solid rgba(242, 207, 107, 0.35)',
            backgroundColor: 'rgba(242, 207, 107, 0.10)',
            color: palette.amber,
            fontSize: 17,
            fontWeight: 600,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
          }}
        >
          <span
            style={{
              display: 'flex',
              width: 8,
              height: 8,
              borderRadius: 999,
              backgroundColor: palette.red,
            }}
          />
          {eyebrow}
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          justifyContent: 'center',
          padding: '18px 72px 26px',
        }}
      >
        <span
          style={{
            fontSize: titleSize,
            lineHeight: 1.06,
            fontWeight: 700,
            letterSpacing: '-0.035em',
            color: palette.cream,
            maxWidth: 1010,
          }}
        >
          {title}
        </span>
        {description ? (
          <span
            style={{
              marginTop: 22,
              fontSize: 28,
              lineHeight: 1.42,
              color: palette.muted,
              maxWidth: 960,
            }}
          >
            {description}
          </span>
        ) : null}
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          margin: '0 72px',
          paddingTop: 24,
          paddingBottom: 34,
          borderTop: `1px solid ${palette.line}`,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <span
            style={{
              display: 'flex',
              width: 10,
              height: 10,
              borderRadius: 999,
              backgroundColor: palette.amber,
            }}
          />
          <span
            style={{
              display: 'flex',
              width: 10,
              height: 10,
              borderRadius: 999,
              backgroundColor: palette.orange,
            }}
          />
          <span
            style={{
              display: 'flex',
              width: 10,
              height: 10,
              borderRadius: 999,
              backgroundColor: palette.red,
            }}
          />
          <span style={{ marginLeft: 6, fontSize: 20, color: palette.muted }}>
            Apple Container · Docker VM · Kubernetes
          </span>
        </div>
        <span style={{ fontSize: 20, color: palette.faint }}>macOS 14+ · Apple Silicon</span>
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
