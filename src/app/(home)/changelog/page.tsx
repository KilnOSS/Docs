import type { Metadata } from 'next';
import { Tag } from 'lucide-react';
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
    <main className="flex flex-1 flex-col">
      <div className="mx-auto w-full max-w-5xl px-6 py-14 sm:py-20">
        <header className="max-w-2xl">
          <p className="font-mono text-[11px] text-fd-muted-foreground">Changelog</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.03em] text-balance sm:text-5xl">
            What changed in {appName}
          </h1>
          <p className="mt-4 text-base leading-7 text-fd-muted-foreground">
            Every notable change from the Kiln repository, from the first snapshot to the work in
            progress on main. Entries follow Keep a Changelog and the status labels match the
            current release channel.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <a
              href={links.releases}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 font-medium text-fd-primary hover:underline"
            >
              <Tag className="size-3.5" />
              GitHub releases
            </a>
            <a
              href={links.changelogFile}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 text-fd-muted-foreground transition-colors hover:text-fd-foreground"
            >
              <GitHubMark className="size-3.5" />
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
