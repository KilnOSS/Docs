'use client';

import type { FooterProps } from 'fumadocs-ui/layouts/docs/page';
import { useFooterItems } from 'fumadocs-ui/utils/use-footer-items';
import { usePathname } from 'next/navigation';
import Link from 'fumadocs-core/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useMemo, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

function normalize(url: string) {
  return url.length > 1 && url.endsWith('/') ? url.slice(0, -1) : url;
}

function isActive(href: string, pathname: string) {
  return normalize(href) === normalize(pathname);
}

/**
 * Slim previous/next navigation for docs pages: one line per link, no long
 * description block, and titles truncate instead of wrapping into tall cards.
 */
export function CompactFooter({ items, className, children, ...props }: FooterProps) {
  const list = useFooterItems();
  const pathname = usePathname();
  const { previous, next } = useMemo(() => {
    if (items) return items;
    const index = list.findIndex((item) => isActive(item.url, pathname));
    if (index === -1) return {};
    return {
      previous: list[index - 1],
      next: list[index + 1],
    };
  }, [items, list, pathname]);

  if (!previous && !next) return <>{children}</>;

  return (
    <div className={cn('@container mt-10', className)} {...props}>
      <div
        className={cn(
          'grid gap-2',
          previous && next ? 'grid-cols-2 @max-md:grid-cols-1' : 'grid-cols-1',
        )}
      >
        {previous && <FooterLink item={previous} direction="previous" />}
        {next && <FooterLink item={next} direction="next" />}
      </div>
      {children}
    </div>
  );
}

function FooterLink({
  item,
  direction,
}: {
  item: { name: ReactNode; url: string };
  direction: 'previous' | 'next';
}) {
  const Icon = direction === 'previous' ? ChevronLeft : ChevronRight;

  return (
    <Link
      href={item.url}
      className={cn(
        'group flex min-w-0 items-center gap-2 rounded-lg border bg-fd-card/40 px-3 py-2 text-sm transition-colors hover:bg-fd-accent hover:text-fd-accent-foreground',
        direction === 'next' && 'flex-row-reverse text-end',
      )}
    >
      <Icon className="size-4 shrink-0 text-fd-muted-foreground transition-colors group-hover:text-fd-primary" />
      <span className="shrink-0 text-[10px] font-semibold tracking-[0.08em] text-fd-muted-foreground uppercase">
        {direction === 'previous' ? 'Previous' : 'Next'}
      </span>
      <span className="min-w-0 truncate font-medium">{item.name}</span>
    </Link>
  );
}
