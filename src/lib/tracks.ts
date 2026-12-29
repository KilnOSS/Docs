import type { LucideIcon } from 'lucide-react';
import { BookOpen, FileCode, Library, ScrollText } from 'lucide-react';

export interface DocTrack {
  id: 'user' | 'developers' | 'reference' | 'changelog';
  /** Grouping inside the track switcher: docs guides vs. project updates. */
  group: 'guides' | 'project';
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
}

export const docTracks: DocTrack[] = [
  {
    id: 'user',
    group: 'guides',
    title: 'User Guide',
    description: 'Install Kiln, run containers, and use every workspace feature.',
    href: '/docs/user',
    icon: BookOpen,
  },
  {
    id: 'developers',
    group: 'guides',
    title: 'Developer Guide',
    description: 'Architecture, providers, testing, CI, and contribution workflows.',
    href: '/docs/developers',
    icon: FileCode,
  },
  {
    id: 'reference',
    group: 'guides',
    title: 'Reference',
    description: 'Engine protocol, actions, files, environment variables, and shortcuts.',
    href: '/docs/reference',
    icon: Library,
  },
  {
    id: 'changelog',
    group: 'project',
    title: 'Project / Changelog',
    description: 'What shipped in 0.1.0 and what is in progress on main.',
    href: '/changelog',
    icon: ScrollText,
  },
];

/** Track ids used as keys for per-track page tree projections. */
export type DocsTrackId = 'user' | 'developers' | 'reference';

export const docsTrackIds: DocsTrackId[] = ['user', 'developers', 'reference'];

/** The docs track (if any) a pathname belongs to. `/docs` itself is the overview. */
export function getActiveDocTrack(pathname: string): DocTrack | undefined {
  return docTracks.find(
    (track) => pathname === track.href || pathname.startsWith(`${track.href}/`),
  );
}
