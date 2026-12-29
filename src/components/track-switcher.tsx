'use client';

import { Popover } from '@base-ui/react/popover';
import Link from 'fumadocs-core/link';
import { Check, ChevronsUpDown, Layers } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/cn';
import { docTracks, getActiveDocTrack, type DocTrack } from '@/lib/tracks';

const groups: { key: DocTrack['group']; label: string }[] = [
  { key: 'guides', label: 'Guides' },
  { key: 'project', label: 'Project' },
];

/**
 * Fumadocs-style track switcher for the top of the docs sidebar: a rounded
 * trigger showing the active track, opening a panel with every track's icon,
 * title, description, and an active checkmark. Works on desktop and mobile.
 */
export function TrackSwitcher({ className }: { className?: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const active = getActiveDocTrack(pathname);
  const ActiveIcon = active?.icon ?? Layers;
  const close = () => setOpen(false);

  // Close the menu after any navigation (including browser back/forward).
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger
        type="button"
        aria-label={active ? `Switch track (current: ${active.title})` : 'Switch documentation track'}
        className={cn(
          'group flex w-full min-w-0 shrink items-center gap-2 rounded-lg border bg-fd-secondary/50 px-2 py-1.5 text-start text-sm text-fd-secondary-foreground transition-colors hover:bg-fd-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-fd-ring data-[popup-open]:bg-fd-accent data-[popup-open]:text-fd-accent-foreground',
          className,
        )}
      >
        <span className="grid size-7 shrink-0 place-items-center rounded-md border border-fd-primary/15 bg-fd-primary/10 text-fd-primary">
          <ActiveIcon className="size-3.5" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[13px] leading-5 font-medium">
            {active?.title ?? 'Documentation'}
          </span>
        </span>
        <ChevronsUpDown className="size-3.5 shrink-0 text-fd-muted-foreground transition-transform duration-200 group-data-[popup-open]:rotate-180" />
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
              'max-h-(--available-height) w-[20rem] max-w-[calc(100vw-1.5rem)] origin-(--transform-origin) overflow-y-auto overscroll-contain rounded-xl border bg-fd-popover/95 p-1.5 text-sm text-fd-popover-foreground shadow-lg backdrop-blur-lg',
              'data-open:animate-fd-popover-in data-closed:animate-fd-popover-out',
            )}
          >
            {groups.map((group, index) => {
              const tracks = docTracks.filter((track) => track.group === group.key);
              if (tracks.length === 0) return null;

              return (
                <div key={group.key}>
                  {index > 0 && <div className="my-1.5 border-t" />}
                  <p className="px-2 pt-1 pb-1.5 text-[11px] font-semibold tracking-[0.12em] text-fd-muted-foreground uppercase">
                    {group.label}
                  </p>
                  <div className="flex flex-col gap-0.5">
                    {tracks.map((track) => (
                      <TrackItem
                        key={track.id}
                        track={track}
                        active={active?.id === track.id}
                        onSelect={close}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}

function TrackItem({
  track,
  active,
  onSelect,
}: {
  track: DocTrack;
  active: boolean;
  onSelect: () => void;
}) {
  const Icon = track.icon;

  return (
    <Link
      href={track.href}
      onClick={onSelect}
      aria-current={active ? 'true' : undefined}
      data-active={active}
      className={cn(
        'flex items-start gap-3 rounded-lg p-2 text-start transition-colors hover:bg-fd-accent hover:text-fd-accent-foreground',
        active && 'bg-fd-primary/[0.08] hover:bg-fd-accent',
      )}
    >
      <span
        className={cn(
          'mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg border',
          active
            ? 'border-fd-primary/30 bg-fd-primary/10 text-fd-primary'
            : 'bg-fd-secondary/60 text-fd-muted-foreground',
        )}
      >
        <Icon className="size-4" />
      </span>
      <span className="min-w-0 flex-1">
        <span
          className={cn(
            'block text-sm font-medium',
            active ? 'text-fd-primary' : 'text-fd-foreground',
          )}
        >
          {track.title}
        </span>
        <span className="mt-0.5 block text-xs leading-relaxed text-fd-muted-foreground">
          {track.description}
        </span>
      </span>
      <Check
        className={cn(
          'mt-1 size-4 shrink-0 text-fd-primary',
          !active && 'invisible',
        )}
        aria-hidden="true"
      />
    </Link>
  );
}
