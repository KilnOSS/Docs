import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { GitHubMark, KilnMark } from '@/components/logo';
import { appName, links } from '@/lib/shared';

const specs = [
  ['Platform', 'Apple Silicon'],
  ['macOS', '14 or later'],
  ['Default runtime', 'Apple Container'],
  ['Optional runtime', 'Kiln Docker VM'],
  ['License', 'GPL-3.0'],
];

const features = [
  {
    title: 'Apple Container first',
    body: 'The default runtime is Apple’s, called directly on the Mac through /usr/local/bin/container. No Docker daemon is needed.',
  },
  {
    title: 'Docker VM when asked',
    body: 'Compose, image builds, checkpoints, live shares and single-node k3s run inside an Ubuntu 24.04 ARM64 VM that Kiln sets up on demand.',
  },
  {
    title: 'Real Mac controls',
    body: 'AppKit tables, sortable columns, toolbar actions, sheets, row menus and a command palette driven by one command registry.',
  },
  {
    title: 'No always-on daemon',
    body: 'The Rust engine handles a request and exits. Lists refresh when you ask, and live CPU and memory stats only sample while the usage view is open.',
  },
  {
    title: 'Careful defaults',
    body: 'Published ports bind to 127.0.0.1. Shared folders are read-only unless you opt in, Docker shares follow an allow-list, and output is capped.',
  },
  {
    title: 'Nothing hidden',
    body: 'Provider inventories stay separate, failures surface as real errors, and features that only work on one runtime say so up front.',
  },
];

const workspaceLinks = [
  { label: 'Containers', href: '/docs/user/containers' },
  { label: 'Quick databases', href: '/docs/user/quick-databases' },
  { label: 'Images', href: '/docs/user/images' },
  { label: 'Volumes and networks', href: '/docs/user/storage' },
  { label: 'Compose', href: '/docs/user/compose' },
  { label: 'Kubernetes', href: '/docs/user/kubernetes' },
  { label: 'Linux machines', href: '/docs/user/machines' },
  { label: 'Local domains', href: '/docs/user/local-domains' },
  { label: 'Docker CLI bridge', href: '/docs/user/docker-vm' },
  { label: 'Checkpoints', href: '/docs/user/checkpoints' },
];

const runtimes = [
  {
    name: 'Apple Container',
    tag: 'Default',
    summary:
      'Drives Apple’s runtime directly on the Mac. There is no Kiln VM to boot or manage first.',
    items: [
      'Containers, images, volumes and networks, with logs, shells and live usage',
      'Compose subset, read-only /workspace shares and local .kiln.local domains',
      'Copy files between the Mac and a container, and per-container CPU and memory presets',
    ],
    href: '/docs/user/providers',
    linkLabel: 'Apple Container details',
  },
  {
    name: 'Kiln Docker VM',
    tag: 'Optional',
    summary:
      'An isolated Ubuntu 24.04 ARM64 VM on QEMU and Hypervisor.framework. Kiln provisions Docker Engine and Compose on first boot.',
    items: [
      'Full Compose projects, image builds, volume export/import and CRIU checkpoints',
      'Opt-in Docker socket at ~/.kiln/docker.sock and a kiln context that never replaces yours',
      'Live read-write shares, single-node k3s Kubernetes and a guest shell',
    ],
    href: '/docs/user/docker-vm',
    linkLabel: 'Docker VM guide',
  },
];

const docsTracks = [
  {
    number: '01',
    title: 'User Guide',
    description: 'Install Kiln, run your first container, and use every screen and feature.',
    href: '/docs/user',
  },
  {
    number: '02',
    title: 'Developer Guide',
    description: 'Architecture, provider adapters, builds and tests, CI and releases.',
    href: '/docs/developers',
  },
  {
    number: '03',
    title: 'Reference',
    description: 'Engine protocol, every action and flag, state files and shortcuts.',
    href: '/docs/reference',
  },
  {
    number: '04',
    title: 'Changelog',
    description: 'What shipped in 0.1.1 and what is in progress on main.',
    href: '/changelog',
  },
];

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col">
      {/* Hero */}
      <section className="border-b border-fd-border">
        <div className="mx-auto max-w-6xl px-6 pt-16 pb-12 sm:pt-24 sm:pb-16">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_240px] lg:gap-16">
            <div>
              <div className="flex items-center gap-3">
                <KilnMark className="size-10 rounded-[10px]" />
                <p className="font-mono text-[11px] leading-4 text-fd-muted-foreground">
                  Kiln for macOS
                  <br />
                  Pre-release · Apple Silicon
                </p>
              </div>

              <h1 className="mt-8 max-w-3xl text-5xl leading-[1.02] font-semibold tracking-[-0.04em] text-balance sm:text-6xl lg:text-7xl">
                Run containers natively on your Mac.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
                {appName} is a Mac app for Apple Container, with an optional Linux VM for Docker and
                Kubernetes. The shell is SwiftUI and AppKit; the engine is Rust and only runs when
                you ask it to.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
                <a
                  href={links.releases}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 rounded-md bg-fd-primary px-4 py-2.5 text-sm font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
                >
                  Download for macOS
                  <ArrowRight className="size-4" />
                </a>
                <Link
                  href="/docs"
                  className="text-sm font-medium underline decoration-fd-border underline-offset-4 transition-colors hover:text-fd-primary"
                >
                  Read the docs
                </Link>
                <a
                  href={links.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 text-sm text-fd-muted-foreground transition-colors hover:text-fd-foreground"
                >
                  <GitHubMark className="size-3.5" />
                  GitHub
                </a>
              </div>

              <p className="mt-5 font-mono text-[11px] leading-5 text-fd-muted-foreground">
                Pre-release builds · macOS 14 or later · GPL-3.0 · Not notarized yet
              </p>
            </div>

            <dl className="self-center border-t border-fd-border text-sm">
              {specs.map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-baseline justify-between gap-4 border-b border-fd-border py-3"
                >
                  <dt className="font-mono text-[11px] text-fd-muted-foreground">{label}</dt>
                  <dd className="text-end font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mx-auto max-w-6xl px-6 pb-14">
          <figure>
            <div className="overflow-hidden rounded-lg border border-fd-border bg-fd-card shadow-sm">
              <Image
                src="/screenshots/containers-list.png"
                alt="The Kiln Containers page on Apple Container, showing containers with their resource presets, images and published ports."
                width={1600}
                height={1000}
                sizes="(min-width: 1152px) 1104px, 100vw"
                className="h-auto w-full"
              />
            </div>
            <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-2 font-mono text-[11px] text-fd-muted-foreground">
              <span>Containers on Apple Container</span>
              <span>Kiln 0.1.1</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Features */}
      <section className="border-b border-fd-border">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16">
            <div>
              <p className="font-mono text-[11px] text-fd-muted-foreground">01 / The app</p>
              <h2 className="mt-3 text-2xl leading-tight font-semibold tracking-tight sm:text-3xl">
                Small surface, complete workflow.
              </h2>
              <p className="mt-4 text-sm leading-6 text-fd-muted-foreground">
                Everything you expect from a container manager, handled by a native window and a
                small command engine.
              </p>
            </div>

            <div>
              <div className="grid gap-x-12 sm:grid-cols-2">
                {features.map((feature, index) => (
                  <article key={feature.title} className="border-t border-fd-border py-5">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[11px] text-fd-muted-foreground">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <h3 className="font-medium">{feature.title}</h3>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-fd-muted-foreground">{feature.body}</p>
                  </article>
                ))}
              </div>

              <div className="mt-8 border-t border-fd-border pt-5 text-sm leading-7">
                <span className="text-fd-muted-foreground">Also in the window: </span>
                {workspaceLinks.map((item, index) => (
                  <span key={item.href}>
                    {index > 0 && <span className="mx-2 text-fd-muted-foreground/40">/</span>}
                    <Link href={item.href} className="transition-colors hover:text-fd-primary">
                      {item.label}
                    </Link>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Command palette */}
      <section className="border-b border-fd-border">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <div>
              <p className="font-mono text-[11px] text-fd-muted-foreground">02 / One way to act</p>
              <h2 className="mt-3 text-2xl leading-tight font-semibold tracking-tight sm:text-3xl">
                Every action is in ⌘K.
              </h2>
              <p className="mt-4 text-sm leading-7 text-fd-muted-foreground">
                The command palette reads the same registry as the menus and toolbar, so a new action
                shows up everywhere at once. Search by name or shortcut, jump between pages, log in
                to a registry, or start and stop the runtime.
              </p>
              <Link
                href="/docs/user/interface-tour"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-fd-primary hover:underline"
              >
                Take the interface tour
                <ArrowRight className="size-4" />
              </Link>
            </div>

            <figure>
              <div className="overflow-hidden rounded-lg border border-fd-border bg-fd-card shadow-sm">
                <Image
                  src="/screenshots/command-palette.png"
                  alt="The Kiln command palette open over the Containers page, listing Refresh, Registry Login, Running Container Usage, Start Runtime and other commands."
                  width={1600}
                  height={1000}
                  sizes="(min-width: 1024px) 660px, 100vw"
                  className="h-auto w-full"
                />
              </div>
              <figcaption className="mt-3 font-mono text-[11px] text-fd-muted-foreground">
                The command palette, backed by the same commands as the menus.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Runtimes */}
      <section className="border-b border-fd-border">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16">
            <div>
              <p className="font-mono text-[11px] text-fd-muted-foreground">03 / Runtimes</p>
              <h2 className="mt-3 text-2xl leading-tight font-semibold tracking-tight sm:text-3xl">
                Two runtimes, kept separate on purpose.
              </h2>
              <p className="mt-4 text-sm leading-6 text-fd-muted-foreground">
                Apple Container and the Docker VM share the same tables, logs, shells and command
                palette, but their containers, images, volumes and networks stay apart. Switching
                never stops the other runtime or falls back silently.
              </p>
              <Link
                href="/docs/user/providers"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-fd-primary hover:underline"
              >
                Compare providers
                <ArrowRight className="size-4" />
              </Link>
            </div>

            <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
              {runtimes.map((runtime) => (
                <div key={runtime.name} className="border-t border-fd-border pt-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-lg font-semibold tracking-tight">{runtime.name}</h3>
                    <span className="font-mono text-[11px] text-fd-primary">{runtime.tag}</span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-fd-muted-foreground">
                    {runtime.summary}
                  </p>
                  <ul className="mt-5 space-y-2 text-sm leading-6">
                    {runtime.items.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 size-1 shrink-0 rounded-full bg-fd-primary"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={runtime.href}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-fd-primary hover:underline"
                  >
                    {runtime.linkLabel}
                    <ArrowRight className="size-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Docs */}
      <section className="border-b border-fd-border">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16">
            <div>
              <p className="font-mono text-[11px] text-fd-muted-foreground">04 / Documentation</p>
              <h2 className="mt-3 text-2xl leading-tight font-semibold tracking-tight sm:text-3xl">
                Written for the app you just opened.
              </h2>
              <p className="mt-4 text-sm leading-6 text-fd-muted-foreground">
                Task-by-task user pages, implementation notes for contributors, and a full reference
                for the engine.
              </p>
            </div>

            <div className="border-t border-fd-border">
              {docsTracks.map((track) => (
                <Link
                  key={track.href}
                  href={track.href}
                  className="group grid grid-cols-[2rem_minmax(0,1fr)_auto] items-baseline gap-4 border-b border-fd-border py-5 transition-colors hover:text-fd-primary"
                >
                  <span className="font-mono text-[11px] text-fd-muted-foreground">
                    {track.number}
                  </span>
                  <span>
                    <span className="block font-medium">{track.title}</span>
                    <span className="mt-1 block text-sm text-fd-muted-foreground">
                      {track.description}
                    </span>
                  </span>
                  <ArrowRight className="size-4 -translate-x-1 text-fd-muted-foreground transition-transform group-hover:translate-x-0 group-hover:text-fd-primary" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mx-auto w-full max-w-6xl px-6 py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <KilnMark className="size-5" />
              <span className="text-sm font-semibold">{appName}</span>
            </div>
            <p className="mt-3 text-xs leading-5 text-fd-muted-foreground">
              A native macOS container workspace. Source is licensed under GPL-3.0. Not affiliated
              with Apple, Docker, Inc., or OrbStack.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-12 gap-y-6 text-sm">
            <div className="space-y-2">
              <p className="font-mono text-[11px] text-fd-muted-foreground">Docs</p>
              <Link
                className="block text-fd-muted-foreground transition-colors hover:text-fd-foreground"
                href="/docs/user"
              >
                User Guide
              </Link>
              <Link
                className="block text-fd-muted-foreground transition-colors hover:text-fd-foreground"
                href="/docs/developers"
              >
                Developer Guide
              </Link>
              <Link
                className="block text-fd-muted-foreground transition-colors hover:text-fd-foreground"
                href="/docs/reference"
              >
                Reference
              </Link>
              <Link
                className="block text-fd-muted-foreground transition-colors hover:text-fd-foreground"
                href="/llms.txt"
              >
                llms.txt
              </Link>
            </div>

            <div className="space-y-2">
              <p className="font-mono text-[11px] text-fd-muted-foreground">Project</p>
              <a
                className="block text-fd-muted-foreground transition-colors hover:text-fd-foreground"
                href={links.github}
                target="_blank"
                rel="noreferrer noopener"
              >
                GitHub
              </a>
              <a
                className="block text-fd-muted-foreground transition-colors hover:text-fd-foreground"
                href={links.releases}
                target="_blank"
                rel="noreferrer noopener"
              >
                Releases
              </a>
              <a
                className="block text-fd-muted-foreground transition-colors hover:text-fd-foreground"
                href={links.issues}
                target="_blank"
                rel="noreferrer noopener"
              >
                Issues
              </a>
              <a
                className="block text-fd-muted-foreground transition-colors hover:text-fd-foreground"
                href={links.license}
                target="_blank"
                rel="noreferrer noopener"
              >
                GPL-3.0 License
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
