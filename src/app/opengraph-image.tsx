import { renderKilnOg } from '@/components/kiln-og';
import { appName } from '@/lib/shared';

export const alt = `${appName} — Native macOS container workspace`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return renderKilnOg({
    eyebrow: 'Kiln for macOS',
    title: 'Run containers natively on your Mac.',
    description:
      'Apple Container by default. An isolated Docker VM when you need Compose, a Docker socket, or Kubernetes.',
  });
}
