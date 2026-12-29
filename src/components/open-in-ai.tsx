'use client';

import { Popover } from '@base-ui/react/popover';
import { buttonVariants } from 'fumadocs-ui/components/ui/button';
import { ChevronDown, ExternalLink, Sparkles } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { cn } from '@/lib/cn';

function OpenAIMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M22.28 9.82a5.98 5.98 0 0 0-.51-4.91 6.05 6.05 0 0 0-6.51-2.9A6.07 6.07 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .75 7.1 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.51 2.9A5.98 5.98 0 0 0 13.26 24a6.06 6.06 0 0 0 5.77-4.21 5.99 5.99 0 0 0 4-2.9 6.06 6.06 0 0 0-.75-7.07Zm-9.02 12.61a4.48 4.48 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.79.79 0 0 0 .4-.68v-6.74l2.01 1.17a.07.07 0 0 1 .04.05v5.59a4.5 4.5 0 0 1-4.49 4.49Zm-9.66-4.13a4.47 4.47 0 0 1-.54-3.01l.14.08 4.79 2.76a.77.77 0 0 0 .78 0l5.84-3.37v2.33a.08.08 0 0 1-.03.07L9.74 19.95a4.5 4.5 0 0 1-6.14-1.65ZM2.34 7.9a4.49 4.49 0 0 1 2.37-1.98V11.6a.77.77 0 0 0 .38.68l5.82 3.35-2.02 1.17a.08.08 0 0 1-.07 0l-4.83-2.79A4.5 4.5 0 0 1 2.34 7.87Zm16.6 3.85L13.1 8.36 15.12 7.2a.08.08 0 0 1 .07 0l4.83 2.79a4.49 4.49 0 0 1-.68 8.1v-5.68a.79.79 0 0 0-.4-.66Zm2.01-3.02-.14-.09-4.77-2.78a.78.78 0 0 0-.79 0L9.41 9.23V6.9a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.68 4.66ZM8.31 12.86l-2.02-1.16a.08.08 0 0 1-.04-.06V6.07a4.5 4.5 0 0 1 7.38-3.45l-.14.08L8.7 5.46a.79.79 0 0 0-.39.68v6.72Zm1.1-2.36 2.6-1.5 2.6 1.5v3l-2.6 1.5-2.6-1.5v-3Z" />
    </svg>
  );
}

function ClaudeMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.3 3.54h-3.67l6.7 16.92H24L17.3 3.54Zm-10.6 0L0 20.46h3.74l1.37-3.55h7.01l1.37 3.55h3.74L10.54 3.54Zm-.37 10.22 2.29-5.94 2.29 5.94H6.33Z" />
    </svg>
  );
}

function CursorMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M11.5.13 1.89 5.68a.84.84 0 0 0-.42.72v11.19c0 .3.16.58.42.72l9.61 5.55a1 1 0 0 0 1 0l9.61-5.55a.84.84 0 0 0 .42-.72V6.4a.84.84 0 0 0-.42-.72L12.5.13a1.01 1.01 0 0 0-1 0ZM2.66 6.34h18.55c.26 0 .43.29.3.51L12.23 22.92c-.06.1-.23.06-.23-.06V12.34a.59.59 0 0 0-.3-.51L2.6 6.57c-.1-.06-.06-.23.06-.23Z" />
    </svg>
  );
}

const providers = [
  {
    name: 'ChatGPT',
    icon: OpenAIMark,
    href: (prompt: string) =>
      `https://chatgpt.com/?${new URLSearchParams({ prompt, hints: 'search' })}`,
  },
  {
    name: 'Claude',
    icon: ClaudeMark,
    href: (prompt: string) => `https://claude.ai/new?${new URLSearchParams({ q: prompt })}`,
  },
  {
    name: 'Cursor',
    icon: CursorMark,
    href: (prompt: string) =>
      `https://cursor.com/link/prompt?${new URLSearchParams({ text: prompt })}`,
  },
];

/**
 * A visible "Open in AI" action for docs pages: hands the current page URL to
 * ChatGPT, Claude, or Cursor so readers can ask questions grounded in the page.
 */
export function OpenInAI() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const pageUrl = typeof window === 'undefined' ? '' : window.location.origin + pathname;

  const prompt = `Read ${pageUrl}, I want to ask questions about it.`;

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger
        type="button"
        aria-label="Open this page in an AI assistant"
        className={cn(
          buttonVariants({ variant: 'secondary', size: 'sm' }),
          'gap-2 [&_svg]:size-3.5 [&_svg]:text-fd-muted-foreground data-[popup-open]:bg-fd-accent data-[popup-open]:text-fd-accent-foreground',
        )}
      >
        <Sparkles />
        Open in AI
        <ChevronDown className="size-3.5! text-fd-muted-foreground" />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner
          side="bottom"
          align="start"
          sideOffset={6}
          collisionPadding={12}
          className="z-50"
        >
          <Popover.Popup
            className={cn(
              'w-52 origin-(--transform-origin) rounded-xl border bg-fd-popover/95 p-1.5 text-sm text-fd-popover-foreground shadow-lg backdrop-blur-lg',
              'data-open:animate-fd-popover-in data-closed:animate-fd-popover-out',
            )}
          >
            {providers.map((provider) => {
              const Icon = provider.icon;
              return (
                <a
                  key={provider.name}
                  href={pageUrl ? provider.href(prompt) : undefined}
                  target="_blank"
                  rel="noreferrer noopener"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2.5 rounded-lg p-2 transition-colors hover:bg-fd-accent hover:text-fd-accent-foreground [&_svg]:size-4"
                >
                  <Icon className="text-fd-muted-foreground" />
                  <span className="font-medium">{provider.name}</span>
                  <ExternalLink className="ms-auto size-3.5! text-fd-muted-foreground" />
                </a>
              );
            })}
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
