'use client';

import type * as PageTree from 'fumadocs-core/page-tree';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import {
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from 'fumadocs-ui/layouts/docs/slots/sidebar';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { DocsSidebar } from '@/components/docs-sidebar';
import { docsOptions } from '@/lib/layout.shared';
import { docTracks, getActiveDocTrack } from '@/lib/tracks';

/** Keep only the active track's root folder so the sidebar swaps immediately. */
function selectTrackTree(tree: PageTree.Root, trackId: string | undefined): PageTree.Root {
  if (!trackId) return tree;
  const track = docTracks.find((item) => item.id === trackId);
  if (!track) return tree;

  const folder = tree.children.find(
    (node): node is PageTree.Folder =>
      node.type === 'folder' &&
      node.root === true &&
      node.children.some((child) => child.type === 'page' && child.url === track.href),
  );
  if (!folder) return tree;

  return {
    ...tree,
    $id: `track-${track.id}`,
    children: [folder],
  };
}

export function DocsShell({ tree, children }: { tree: PageTree.Root; children: ReactNode }) {
  const pathname = usePathname();
  const active = getActiveDocTrack(pathname);
  const trackId = active && active.group === 'guides' ? active.id : undefined;
  const options = docsOptions();

  return (
    <DocsLayout
      {...options}
      tree={selectTrackTree(tree, trackId)}
      tabs={false}
      slots={{
        sidebar: {
          provider: SidebarProvider,
          root: DocsSidebar,
          trigger: SidebarTrigger,
          useSidebar,
        },
      }}
    >
      {children}
    </DocsLayout>
  );
}
