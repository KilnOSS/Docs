import { generateOGImage } from 'fumadocs-ui/og';
import { appName } from '@/lib/shared';
import { ogColors, OgMark } from '@/components/og-mark';

export const alt = `${appName} — Native macOS container workspace`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return generateOGImage({
    title: 'Native macOS container workspace',
    description:
      'Apple Container by default. An isolated Docker VM when you need Compose, a Docker socket, or Kubernetes.',
    site: appName,
    icon: <OgMark />,
    ...ogColors,
  });
}
