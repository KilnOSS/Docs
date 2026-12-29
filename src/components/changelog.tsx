import type { ChangelogEntry } from '@fumadocs/changelog';
import Link from 'fumadocs-core/link';
import { createMarkdownRenderer } from 'fumadocs-core/content/md';
import { remarkGfm } from 'fumadocs-core/mdx-plugins/remark-gfm';
import { rehypeCode } from 'fumadocs-core/mdx-plugins/rehype-code';
import defaultMdxComponents from 'fumadocs-ui/mdx';
import {
  ArrowUpRight,
  ChevronLeftIcon,
  ChevronRightIcon,
  Minus,
  Plus,
  RefreshCw,
  ShieldCheck,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { type ComponentProps, type ReactNode, Suspense } from 'react';
import { cn } from '../lib/cn';

export interface ChangelogTimelineEntry extends ChangelogEntry {
  /** rendered content, replaces `content` */
  body?: ReactNode;
  /** short status labels shown beside the date, e.g. `Pre-release` */
  tags?: string[];
}

const { Markdown } = createMarkdownRenderer({
  remarkPlugins: [remarkGfm],
  // `tab` wraps code blocks in MDX elements, which Markdown can't render
  rehypePlugins: [[rehypeCode, { fallbackLanguage: 'plaintext', tab: false }]],
});

const mdxComponents = {
  ...defaultMdxComponents,
  img: 'img' as const,
};

const monthFormat = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});
const dayFormat = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  timeZone: 'UTC',
});

interface CategoryStyle {
  icon: LucideIcon;
  badge: string;
}

const categoryStyles: Record<string, CategoryStyle> = {
  Added: {
    icon: Plus,
    badge: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  },
  Changed: {
    icon: RefreshCw,
    badge: 'border-sky-500/25 bg-sky-500/10 text-sky-700 dark:text-sky-300',
  },
  Fixed: {
    icon: Wrench,
    badge: 'border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-300',
  },
  Removed: {
    icon: Minus,
    badge: 'border-zinc-500/25 bg-zinc-500/10 text-zinc-700 dark:text-zinc-300',
  },
  Security: {
    icon: ShieldCheck,
    badge: 'border-rose-500/25 bg-rose-500/10 text-rose-700 dark:text-rose-300',
  },
};

const fallbackCategory: CategoryStyle = {
  icon: RefreshCw,
  badge: 'border-fd-border bg-fd-secondary text-fd-secondary-foreground',
};

const tagStyles: Record<string, string> = {
  'Work in progress': 'border-fd-primary/25 bg-fd-primary/10 text-fd-primary',
  'Pre-release': 'border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-300',
};

/** Split a Keep-a-Changelog Markdown body into an intro and `### Category` sections. */
function splitContent(content: string) {
  let intro = '';
  const sections: { title: string; body: string }[] = [];
  let current: { title: string; lines: string[] } | null = null;

  for (const line of content.split('\n')) {
    const heading = /^###\s+(.+?)\s*$/.exec(line);
    if (heading) {
      if (current) sections.push({ title: current.title, body: current.lines.join('\n').trim() });
      current = { title: heading[1], lines: [] };
    } else if (current) {
      current.lines.push(line);
    } else {
      intro += `${line}\n`;
    }
  }
  if (current) sections.push({ title: current.title, body: current.lines.join('\n').trim() });

  return { intro: intro.trim(), sections: sections.filter((section) => section.body.length > 0) };
}

function MarkdownBody({ children }: { children: string }) {
  return (
    <div className="prose prose-sm max-w-none text-fd-muted-foreground prose-strong:text-fd-foreground prose-a:font-medium prose-a:text-fd-primary prose-a:underline-offset-2 [&_li]:my-1 [&_ol]:my-2 [&_p]:my-2 [&_ul]:my-2">
      <Suspense>
        <Markdown async components={mdxComponents}>
          {children}
        </Markdown>
      </Suspense>
    </div>
  );
}

export function ChangelogTimeline({ entries }: { entries: ChangelogTimelineEntry[] }) {
  const months = new Map<string, ChangelogTimelineEntry[]>();
  for (const entry of [...entries].sort((a, b) => b.date.getTime() - a.date.getTime())) {
    const month = monthFormat.format(entry.date);
    const items = months.get(month);
    if (items) items.push(entry);
    else months.set(month, [entry]);
  }

  return (
    <div className="flex flex-col gap-8">
      {Array.from(months, ([month, items]) => (
        <section key={month}>
          <h2 className="sticky top-14 z-[1] bg-fd-background/80 py-4 text-sm font-medium text-fd-muted-foreground backdrop-blur-sm">
            {month}
          </h2>
          <ol className="ms-3 border-s ps-6">
            {items.map((entry) => (
              <ChangelogItem key={entry.id} entry={entry} />
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}

function ChangelogItem({ entry }: { entry: ChangelogTimelineEntry }) {
  const versions = entry.versions?.filter(
    ({ name, version }) => `${name}@${version}` !== entry.title,
  );
  const parsed = entry.content ? splitContent(entry.content) : undefined;

  return (
    <li id={entry.id} className="scroll-mt-28 pb-10 last:pb-0">
      <div className="mb-2 flex flex-wrap items-center gap-1.5">
        <time
          dateTime={entry.date.toISOString()}
          className="relative pe-2 text-xs font-medium text-fd-primary tabular-nums"
        >
          <span className="absolute -start-6 top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fd-primary rtl:translate-x-1/2" />
          {dayFormat.format(entry.date)}
        </time>
        {entry.tags?.map((tag) => (
          <span
            key={tag}
            className={cn(
              'rounded-full border px-2 py-0.5 text-[11px] font-medium',
              tagStyles[tag] ?? 'border-fd-border bg-fd-secondary/60 text-fd-muted-foreground',
            )}
          >
            {tag}
          </span>
        ))}
        {versions?.map(({ name, version }) => (
          <span
            key={name}
            className="rounded-md border bg-fd-secondary px-1.5 py-0.5 font-mono text-xs text-fd-secondary-foreground"
          >
            {name}@{version}
          </span>
        ))}
      </div>
      <h3 className="mb-4 text-xl font-semibold tracking-tight">
        {entry.url ? (
          <a
            href={entry.url}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-fd-primary"
          >
            {entry.title}
            <ArrowUpRight className="size-4 text-fd-muted-foreground" aria-hidden="true" />
          </a>
        ) : (
          entry.title
        )}
      </h3>
      {entry.body ?? (
        <div className="flex flex-col gap-4">
          {parsed?.intro && <MarkdownBody>{parsed.intro}</MarkdownBody>}
          {parsed?.sections.map((section) => {
            const style = categoryStyles[section.title] ?? fallbackCategory;
            const Icon = style.icon;
            return (
              <section key={section.title}>
                <h4
                  className={cn(
                    'not-prose mb-2 inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-semibold tracking-wide',
                    style.badge,
                  )}
                >
                  <Icon className="size-3.5" aria-hidden="true" />
                  {section.title}
                </h4>
                <MarkdownBody>{section.body}</MarkdownBody>
              </section>
            );
          })}
        </div>
      )}
    </li>
  );
}

/** links to the pages of newer and older entries */
export function ChangelogPagination({
  newer,
  older,
  className,
  ...props
}: ComponentProps<'nav'> & { newer?: string; older?: string }) {
  if (!newer && !older) return;
  const linkClass =
    'inline-flex items-center gap-1.5 rounded-lg border bg-fd-card px-3 py-1.5 text-sm font-medium transition-colors hover:bg-fd-accent hover:text-fd-accent-foreground';

  return (
    <nav {...props} className={cn('flex flex-row', className)}>
      {newer && (
        <Link href={newer} className={linkClass}>
          <ChevronLeftIcon className="size-4 rtl:rotate-180" />
          Newer
        </Link>
      )}
      {older && (
        <Link href={older} className={cn(linkClass, 'ms-auto')}>
          Older
          <ChevronRightIcon className="size-4 rtl:rotate-180" />
        </Link>
      )}
    </nav>
  );
}
