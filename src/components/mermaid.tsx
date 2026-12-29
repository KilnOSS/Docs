'use client';

import { Suspense, use, useId, useSyncExternalStore } from 'react';

function MermaidLoading() {
  return (
    <figure className="kiln-mermaid not-prose my-6 overflow-hidden rounded-xl border bg-fd-card/40">
      <div className="kiln-mermaid-loading flex min-h-40 items-center justify-center p-5 text-xs text-fd-muted-foreground">
        Rendering diagram…
      </div>
    </figure>
  );
}

/**
 * Client-side Mermaid renderer, following Fumadocs' recommended setup.
 * Diagrams render only on the client, so the static build stays Mermaid-free.
 * Theme changes re-render the SVG with the matching palette.
 */
export function Mermaid({ chart }: { chart: string }) {
  // `false` on the server and during hydration
  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  if (!isClient) {
    return <MermaidLoading />;
  }

  return (
    <Suspense fallback={<MermaidLoading />}>
      <MermaidContent chart={chart} />
    </Suspense>
  );
}

const cache = new Map<string, Promise<unknown>>();

function cachePromise<T>(key: string, setPromise: () => Promise<T>): Promise<T> {
  const cached = cache.get(key);
  if (cached) return cached as Promise<T>;

  const promise = setPromise();
  cache.set(key, promise);
  return promise;
}

function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ['class'] });
  return () => observer.disconnect();
}

type DiagramTheme = 'light' | 'dark';

const palettes: Record<
  DiagramTheme,
  {
    primary: string;
    primaryBorder: string;
    primaryText: string;
    secondary: string;
    tertiary: string;
    clusterBkg: string;
    clusterBorder: string;
    line: string;
    text: string;
    labelBg: string;
  }
> = {
  light: {
    primary: '#fff1f2',
    primaryBorder: '#fda4af',
    primaryText: '#3b0d19',
    secondary: '#ffe4e6',
    tertiary: '#fff5f6',
    clusterBkg: '#ffeef0',
    clusterBorder: '#fb7185',
    line: '#be123c',
    text: '#1f0a0e',
    labelBg: '#fff5f6',
  },
  dark: {
    primary: '#3b0d19',
    primaryBorder: '#9f1239',
    primaryText: '#ffe4e6',
    secondary: '#4c1024',
    tertiary: '#220810',
    clusterBkg: '#2c0a15',
    clusterBorder: '#be123c',
    line: '#fb7185',
    text: '#fff1f3',
    labelBg: '#1a0409',
  },
};

function MermaidContent({ chart }: { chart: string }) {
  const rawId = useId();
  const id = `kiln-mermaid-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const theme = useSyncExternalStore<DiagramTheme>(
    subscribeTheme,
    () => (document.documentElement.classList.contains('dark') ? 'dark' : 'light'),
    () => 'light',
  );
  const { default: mermaid } = use(cachePromise('mermaid', () => import('mermaid')));
  const palette = palettes[theme];

  const { svg, bindFunctions } = use(
    cachePromise(`${id}-${theme}-${chart}`, () => {
      mermaid.initialize({
        startOnLoad: false,
        securityLevel: 'loose',
        fontFamily:
          'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        theme: 'base',
        themeVariables: {
          darkMode: theme === 'dark',
          background: palette.tertiary,
          primaryColor: palette.primary,
          primaryBorderColor: palette.primaryBorder,
          primaryTextColor: palette.primaryText,
          secondaryColor: palette.secondary,
          secondaryBorderColor: palette.primaryBorder,
          secondaryTextColor: palette.primaryText,
          tertiaryColor: palette.tertiary,
          tertiaryBorderColor: palette.primaryBorder,
          tertiaryTextColor: palette.text,
          mainBkg: palette.primary,
          nodeBorder: palette.primaryBorder,
          nodeTextColor: palette.primaryText,
          textColor: palette.text,
          lineColor: palette.line,
          clusterBkg: palette.clusterBkg,
          clusterBorder: palette.clusterBorder,
          edgeLabelBackground: palette.labelBg,
          titleColor: palette.text,
          fontFamily:
            'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
          fontSize: '14px',
        },
        flowchart: {
          curve: 'basis',
          nodeSpacing: 36,
          rankSpacing: 44,
          padding: 14,
          wrappingWidth: 420,
          useMaxWidth: true,
        },
      });

      return mermaid.render(`svg-${id}-${theme}`, chart.replaceAll('\\n', '\n'));
    }),
  );

  return (
    <figure className="kiln-mermaid not-prose my-6 overflow-hidden rounded-xl border bg-fd-card/40">
      <div
        ref={(container) => {
          if (container) bindFunctions?.(container);
        }}
        className="kiln-mermaid-scroll overflow-x-auto p-4 sm:p-5"
        dangerouslySetInnerHTML={{ __html: svg }}
      />
    </figure>
  );
}
