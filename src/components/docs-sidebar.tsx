'use client';

import type { ComponentProps, ReactNode } from 'react';
import { useRef } from 'react';
import { cva } from 'class-variance-authority';
import { PanelLeft } from 'lucide-react';
import {
  SidebarCollapseTrigger as SidebarCollapseTriggerPrimitive,
  SidebarContent as SidebarContentPrimitive,
  SidebarDrawerContent,
  SidebarDrawerOverlay,
  SidebarFolder as SidebarFolderPrimitive,
  SidebarFolderContent as SidebarFolderContentPrimitive,
  SidebarFolderLink as SidebarFolderLinkPrimitive,
  SidebarFolderTrigger as SidebarFolderTriggerPrimitive,
  SidebarItem as SidebarItemPrimitive,
  SidebarSeparator as SidebarSeparatorPrimitive,
  SidebarTrigger,
  SidebarViewport,
  useFolder,
  useFolderDepth,
} from 'fumadocs-ui/components/sidebar/base';
import { createLinkItemRenderer } from 'fumadocs-ui/components/sidebar/link-item';
import {
  createPageTreeRenderer,
  type SidebarPageTreeComponents,
} from 'fumadocs-ui/components/sidebar/page-tree';
import { buttonVariants } from 'fumadocs-ui/components/ui/button';
import { useDocsLayout } from 'fumadocs-ui/layouts/docs';
import { LinkItem } from 'fumadocs-ui/layouts/shared';
import { SearchTrigger } from 'fumadocs-ui/layouts/shared/slots/search-trigger';
import { TrackSwitcher } from '@/components/track-switcher';
import { cn } from '@/lib/cn';
import { mergeRefs } from '@/lib/merge-refs';

/**
 * Sidebar items match Fumadocs' default sidebar, with a slightly calmer type
 * scale. Page links stay muted; only the current page picks up the ruby
 * primary color through `data-active`.
 */
const itemVariants = cva(
  'relative flex flex-row items-center gap-2 rounded-lg p-2 text-start text-sm leading-5 text-fd-muted-foreground wrap-anywhere [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        link: 'transition-colors hover:bg-fd-accent/50 hover:text-fd-accent-foreground/80 hover:transition-none data-[active=true]:bg-fd-primary/10 data-[active=true]:font-medium data-[active=true]:text-fd-primary data-[active=true]:hover:transition-colors',
        button:
          'transition-colors hover:bg-fd-accent/50 hover:text-fd-accent-foreground/80 hover:transition-none',
      },
      highlight: {
        true: "data-[active=true]:before:absolute data-[active=true]:before:inset-s-2.5 data-[active=true]:before:inset-y-2.5 data-[active=true]:before:w-px data-[active=true]:before:bg-fd-primary data-[active=true]:before:content-['']",
      },
    },
  },
);

const folderVariants = cva(
  'relative flex w-full flex-row items-center gap-2 rounded-lg p-2 text-start text-[13px] leading-5 font-medium tracking-tight text-fd-muted-foreground wrap-anywhere transition-colors hover:bg-fd-accent/50 hover:text-fd-accent-foreground/80 hover:transition-none [&_svg]:size-4 [&_svg]:shrink-0 data-[active=true]:text-fd-primary',
  {
    variants: {
      variant: {
        button: '',
        link: '',
      },
    },
  },
);

function SidebarSeparator({ className, style, children, ...props }: ComponentProps<'p'>) {
  const depth = useFolderDepth();

  return (
    <SidebarSeparatorPrimitive
      className={cn(
        'mt-5 mb-1 flex items-center gap-1.5 px-2 text-[11px] leading-4 font-semibold tracking-[0.02em] text-fd-muted-foreground/70 first:mt-0 [&_svg]:size-3.5 [&_svg]:shrink-0 [&_svg]:text-fd-muted-foreground/60',
        className,
      )}
      style={{
        paddingInlineStart: getItemOffset(depth),
        ...style,
      }}
      {...props}
    >
      {children}
    </SidebarSeparatorPrimitive>
  );
}

function SidebarItem({ className, style, children, ...props }: ComponentProps<'a'>) {
  const depth = useFolderDepth();

  return (
    <SidebarItemPrimitive
      className={cn(
        itemVariants({
          variant: 'link',
          highlight: depth >= 1,
        }),
        className,
      )}
      style={{
        paddingInlineStart: getItemOffset(depth),
        ...style,
      }}
      {...props}
    >
      {children}
    </SidebarItemPrimitive>
  );
}

function SidebarFolderTrigger({
  className,
  style,
  ...props
}: ComponentProps<typeof SidebarFolderTriggerPrimitive>) {
  const folder = useFolder();
  const depth = folder?.depth ?? 0;
  const collapsible = folder?.collapsible ?? true;

  return (
    <SidebarFolderTriggerPrimitive
      className={(state) =>
        cn(
          folderVariants({ variant: collapsible ? 'button' : 'link' }),
          collapsible ? undefined : 'cursor-default hover:bg-transparent hover:text-fd-muted-foreground',
          typeof className === 'function' ? className(state) : className,
        )
      }
      style={{
        paddingInlineStart: getItemOffset(depth - 1),
        ...style,
      }}
      {...props}
    />
  );
}

function SidebarFolderLink({
  className,
  style,
  ...props
}: ComponentProps<typeof SidebarFolderLinkPrimitive>) {
  const depth = useFolderDepth();

  return (
    <SidebarFolderLinkPrimitive
      className={cn(folderVariants({ variant: 'link' }), className)}
      style={{
        paddingInlineStart: getItemOffset(depth - 1),
        ...style,
      }}
      {...props}
    />
  );
}

function SidebarFolderContent({
  className,
  children,
  ...props
}: ComponentProps<typeof SidebarFolderContentPrimitive>) {
  const depth = useFolderDepth();

  return (
    <SidebarFolderContentPrimitive
      className={(state) =>
        cn(
          'relative flex flex-col gap-0.5 pt-0.5',
          depth === 1 &&
            "before:absolute before:inset-y-1 before:inset-s-2.5 before:w-px before:bg-fd-border before:content-['']",
          typeof className === 'function' ? className(state) : className,
        )
      }
      {...props}
    >
      {children}
    </SidebarFolderContentPrimitive>
  );
}

function SidebarFolder(props: ComponentProps<typeof SidebarFolderPrimitive>) {
  return <SidebarFolderPrimitive {...props} />;
}

function getItemOffset(depth: number) {
  return `calc(${2 + 3 * depth} * var(--spacing))`;
}

const SidebarPageTree = createPageTreeRenderer({
  SidebarFolder,
  SidebarFolderContent,
  SidebarFolderLink,
  SidebarFolderTrigger,
  SidebarItem,
  SidebarSeparator,
});

const SidebarLinkItem = createLinkItemRenderer({
  SidebarFolder,
  SidebarFolderContent,
  SidebarFolderLink,
  SidebarFolderTrigger,
  SidebarItem,
});

function SidebarContent({
  ref: refProp,
  className,
  children,
  ...props
}: ComponentProps<'aside'> & { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  return (
    <SidebarContentPrimitive>
      {({ collapsed, hovered, ref: asideRef, ...rest }) => (
        <>
          <div
            data-sidebar-placeholder=""
            className="pointer-events-none sticky top-(--fd-docs-row-1) z-20 h-[calc(var(--fd-docs-height)-var(--fd-docs-row-1))] [grid-area:sidebar] *:pointer-events-auto max-md:hidden md:layout:[--fd-sidebar-width:268px]"
          >
            {collapsed && <div className="absolute inset-s-0 inset-y-0 w-4" {...rest} />}
            <aside
              id="nd-sidebar"
              ref={mergeRefs(ref, refProp, asideRef)}
              data-collapsed={collapsed}
              data-hovered={collapsed && hovered}
              inert={collapsed && !hovered}
              className={cn(
                'absolute inset-s-0 inset-y-0 flex w-full flex-col items-end border-e bg-fd-card text-sm duration-250 *:w-(--fd-sidebar-width)',
                collapsed && [
                  'inset-y-2 w-(--fd-sidebar-width) rounded-xl border transition-transform',
                  hovered
                    ? 'translate-x-2 shadow-lg rtl:-translate-x-2'
                    : '-translate-x-(--fd-sidebar-width) rtl:translate-x-full',
                ],
                ref.current &&
                  ref.current.getAttribute('data-collapsed') === 'true' !== collapsed &&
                  'transition-[width,inset-block,translate,background-color]',
                className,
              )}
              {...props}
              {...rest}
            >
              {children}
            </aside>
          </div>
          <div
            data-sidebar-panel=""
            className={cn(
              'fixed top-[calc(--spacing(4)+var(--fd-docs-row-3))] inset-s-4 z-10 flex rounded-xl border bg-fd-muted p-0.5 text-fd-muted-foreground shadow-lg transition-opacity',
              (!collapsed || hovered) && 'pointer-events-none opacity-0',
            )}
            inert={!collapsed || hovered}
          >
            <SidebarCollapseTriggerPrimitive
              className={cn(
                buttonVariants({
                  variant: 'ghost',
                  size: 'icon-sm',
                  className: 'rounded-lg',
                }),
              )}
            >
              <PanelLeft />
            </SidebarCollapseTriggerPrimitive>
            <SearchTrigger className="rounded-lg" hideIfDisabled />
          </div>
        </>
      )}
    </SidebarContentPrimitive>
  );
}

interface DocsSidebarProps extends ComponentProps<'aside'> {
  collapsible?: boolean;
  banner?: ReactNode;
  footer?: ReactNode;
  components?: Partial<SidebarPageTreeComponents>;
}

/**
 * Docs sidebar with the track switcher at the very top, above search and the
 * page tree. Used on desktop and inside Fumadocs' mobile drawer.
 */
export function DocsSidebar({
  footer,
  banner,
  collapsible = true,
  components,
  ...rest
}: DocsSidebarProps) {
  const {
    menuItems,
    slots,
    props: { nav },
  } = useDocsLayout();
  const iconLinks = menuItems.filter((item) => item.type === 'icon');

  const navTree = (
    <SidebarViewport>
      {menuItems
        .filter((item) => item.type !== 'icon')
        .map((item, index, list) => (
          <SidebarLinkItem
            key={index}
            item={item}
            className={cn(index === list.length - 1 && 'mb-4')}
          />
        ))}
      <SidebarPageTree {...components} />
    </SidebarViewport>
  );

  const iconLinkButtons = iconLinks.map((item, index) => (
    <LinkItem
      key={index}
      item={item}
      className={cn(buttonVariants({ size: 'icon-sm', variant: 'ghost' }))}
      aria-label={item.label}
    >
      {item.icon}
    </LinkItem>
  ));

  return (
    <>
      <SidebarContent {...rest}>
        <div className="flex flex-col gap-2.5 p-4 pb-2">
          <div className="flex">
            {slots.navTitle && (
              <slots.navTitle className="me-auto inline-flex items-center gap-2.5 text-[0.9375rem] font-medium" />
            )}
            {nav?.children}
            {collapsible && (
              <SidebarCollapseTriggerPrimitive
                className={cn(
                  buttonVariants({
                    variant: 'ghost',
                    size: 'icon-sm',
                    className: 'mb-auto text-fd-muted-foreground',
                  }),
                )}
              >
                <PanelLeft />
              </SidebarCollapseTriggerPrimitive>
            )}
          </div>
          <TrackSwitcher />
          {slots.searchTrigger && <slots.searchTrigger.full hideIfDisabled />}
          {banner}
        </div>

        {navTree}

        {(iconLinks.length > 0 || slots.themeSwitch || footer) && (
          <div className="flex flex-col p-4 pt-2">
            <div className="flex items-center rounded-lg border bg-fd-secondary/50 p-0.5 pe-0 text-fd-muted-foreground empty:hidden">
              {iconLinkButtons}
              {slots.themeSwitch && (
                <slots.themeSwitch className="ms-auto rounded-none border-y-0 border-e-0 px-1 py-0 *:rounded-md" />
              )}
            </div>
            {footer}
          </div>
        )}
      </SidebarContent>

      <SidebarDrawerOverlay className="fixed inset-0 z-40 backdrop-blur-xs data-[state=closed]:animate-fd-fade-out data-[state=open]:animate-fd-fade-in" />
      <SidebarDrawerContent className="fixed inset-e-0 inset-y-0 z-40 flex w-[85%] max-w-[380px] flex-col border-s bg-fd-background text-[0.9375rem] shadow-lg data-[state=closed]:animate-fd-sidebar-out data-[state=open]:animate-fd-sidebar-in">
        <div className="flex flex-col gap-2.5 p-4 pb-2">
          <div className="flex items-center gap-1.5 text-fd-muted-foreground">
            <div className="flex flex-1">
              {iconLinks.map((item, index) => (
                <LinkItem
                  key={index}
                  item={item}
                  className={cn(
                    buttonVariants({ size: 'icon-sm', variant: 'ghost', className: 'p-2' }),
                  )}
                  aria-label={item.label}
                >
                  {item.icon}
                </LinkItem>
              ))}
            </div>
            {slots.themeSwitch && <slots.themeSwitch className="p-0" />}
            <SidebarTrigger
              className={cn(
                buttonVariants({ variant: 'ghost', size: 'icon-sm', className: 'p-2' }),
              )}
            >
              <PanelLeft />
            </SidebarTrigger>
          </div>
          <TrackSwitcher />
          {banner}
        </div>

        {navTree}

        {footer && (
          <div className="flex flex-col border-t p-4 pt-2 empty:hidden">{footer}</div>
        )}
      </SidebarDrawerContent>
    </>
  );
}
