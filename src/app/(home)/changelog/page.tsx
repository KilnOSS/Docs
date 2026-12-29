import type { Metadata } from 'next';
import { ScrollText, Tag } from 'lucide-react';
import { ChangelogTimeline } from '@/components/changelog';
import { GitHubMark } from '@/components/logo';
import { changelogEntries } from '@/lib/changelog';
import { appName, links } from '@/lib/shared';

export const metadata: Metadata = {
  title: 'Changelog',
  description: `Release notes and work in progress for ${appName}, transcribed from the repository CHANGELOG.md and GitHub releases.`,
};

export default function ChangelogPage() {
  return (
    <main className="relative flex flex-1 flex-col overflow-hidden">
      <div className="kiln-glow pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 opacity-80" />
      <div className="mx-auto w-full max-w-5xl px-6 py-14 sm:py-20">
        <header className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border bg-fd-card/70 px-3 py-1 text-xs font-medium text-fd-muted-foreground backdrop-blur">
            <ScrollText className="size-3.5 text-fd-primary" />
            Changelog
          </div>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            What changed in <span className="kiln-hero-title">{appName}</span>
          </h1>
          <p className="mt-4 text-lg text-pretty text-fd-muted-foreground">
            Every notable change from the Kiln repository, from the first snapshot to the work in
            progress on main. Entries follow Keep a Changelog and the status labels match the
            current release channel.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-2 text-sm">
            <a
              href={links.releases}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 rounded-lg border bg-fd-card/70 px-3 py-1.5 font-medium transition-colors hover:bg-fd-accent"
            >
              <Tag className="size-4 text-fd-primary" />
              GitHub releases
            </a>
            <a
              href={links.changelogFile}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 rounded-lg border bg-fd-card/70 px-3 py-1.5 font-medium transition-colors hover:bg-fd-accent"
            >
              <GitHubMark className="size-4" />
              CHANGELOG.md
            </a>
          </div>
        </header>

        <div className="mt-14 max-w-3xl">
          <ChangelogTimeline entries={changelogEntries} />
        </div>
      </div>
    </main>
  );
}
