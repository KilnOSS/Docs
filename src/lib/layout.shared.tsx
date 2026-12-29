import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { BookOpen, Bug, Container, FileCode, Library, Rocket, ScrollText } from 'lucide-react';
import { appName, links } from './shared';
import { GitHubMark, KilnMark } from '@/components/logo';

/** Shared brand mark + wordmark. */
function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2 font-semibold">
      <KilnMark />
      <span className={compact ? 'hidden sm:inline' : undefined}>{appName}</span>
    </span>
  );
}

/** Landing / site-wide options (home layout). */
export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: <Wordmark />,
    },
    githubUrl: links.github,
    links: [
      {
        type: 'menu',
        text: 'Project',
        items: [
          {
            text: 'Kiln on GitHub',
            description: 'Source code, issues, and releases for Kiln',
            url: links.github,
            icon: <GitHubMark />,
            external: true,
          },
          {
            text: 'Releases',
            description: 'Pre-release developer builds and changelogs',
            url: links.releases,
            icon: <Rocket />,
            external: true,
          },
          {
            text: 'Issues',
            description: 'Report a bug or request a feature',
            url: links.issues,
            icon: <Bug />,
            external: true,
          },
          {
            text: 'Docker documentation',
            description: 'Docker Engine, CLI, Compose and Dockerfiles',
            url: links.dockerDocs,
            icon: <Container />,
            external: true,
          },
        ],
      },
      {
        text: 'User Guide',
        url: '/docs/user',
        active: 'nested-url',
        icon: <BookOpen />,
      },
      {
        text: 'Developer Guide',
        url: '/docs/developers',
        active: 'nested-url',
        icon: <FileCode />,
      },
      {
        text: 'Reference',
        url: '/docs/reference',
        active: 'nested-url',
        icon: <Library />,
      },
      {
        text: 'Changelog',
        url: links.changelog,
        active: 'nested-url',
        icon: <ScrollText />,
      },
    ],
  };
}

/**
 * Docs layout options. Track navigation lives in the sidebar's TrackSwitcher
 * (which also links to the Changelog), so the sidebar does not repeat links.
 */
export function docsOptions(): BaseLayoutProps {
  return {
    nav: {
      title: <Wordmark compact />,
      url: '/',
    },
    githubUrl: links.github,
    links: [],
  };
}
