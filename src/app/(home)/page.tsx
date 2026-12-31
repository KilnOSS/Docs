import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Cpu,
  Globe,
  KeyRound,
  Layers,
  ShieldCheck,
  Terminal,
  Zap,
} from 'lucide-react';
import { GitHubMark, KilnMark } from '@/components/logo';
import { appName, links } from '@/lib/shared';

const stats = [
  ['Platform', 'Apple Silicon'],
  ['macOS', '14 or later'],
  ['License', 'GPL-3.0'],
];

const features = [
  {
    icon: Zap,
    title: 'Apple Container first',
    body: 'Calls /usr/local/bin/container directly on your Mac. Zero VM overhead for everyday containers.',
  },
  {
    icon: Layers,
    title: 'Optional Docker VM & k3s',
    body: 'Compose, builds, CRIU checkpoints, and single-node k3s inside an isolated Ubuntu 24.04 ARM64 VM.',
  },
  {
    icon: Globe,
    title: 'Always-on local domains',
    body: 'Routes <name>.kiln.local with automatic startup on launch, local CA, and loopback-only listeners.',
  },
  {
    icon: Terminal,
    title: 'Interactive & debug shells',
    body: 'Fast PTY relay into running containers, plus an ephemeral alpine toolbox for distroless images.',
  },
  {
    icon: KeyRound,
    title: 'Keychain credential vault',
    body: 'Registry logins stay in macOS Keychain via Security.framework — never written to disk in plaintext.',
  },
  {
    icon: Cpu,
    title: 'Dynamic VM memory & CPU',
    body: 'One-click host-aware sizing plus virtio-balloon free-page reporting that returns unused RAM to macOS.',
  },
];

const workspaceLinks = [
  { label: 'Containers', href: '/docs/user/containers' },
  { label: 'Quick databases', href: '/docs/user/quick-databases' },
  { label: 'Images', href: '/docs/user/images' },
  { label: 'Volumes & networks', href: '/docs/user/storage' },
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
      'Drives Apple’s runtime directly on the Mac. No Kiln VM to boot or manage before your first container.',
    items: [
      'Containers, images, volumes, networks, logs, shells and live usage',
      'Cleanup parity: prune, build cache, Trim Disk and Commit to Image',
      'Read-only by default, with opt-in read-write /workspace shares',
    ],
    href: '/docs/user/providers',
    linkLabel: 'Apple Container details',
  },
  {
    name: 'Kiln Docker VM',
    tag: 'Optional',
    summary:
      'An isolated Ubuntu 24.04 ARM64 VM on QEMU and Hypervisor.framework with Docker Engine and Compose.',
    items: [
      'Full Compose projects, image builds, volume export/import and CRIU checkpoints',
      'Opt-in ~/.kiln/docker.sock auto-start and a kiln context that never replaces yours',
      'Debug shell toolbox, live RW shares, single-node k3s and a guest shell',
    ],
    href: '/docs/user/docker-vm',
    linkLabel: 'Docker VM guide',
  },
];

const docsTracks = [
  {
    number: '01',
    title: 'User Guide',
    description: 'Install Kiln, run your first container, and explore every screen.',
    href: '/docs/user',
  },
  {
    number: '02',
    title: 'Developer Guide',
    description: 'Architecture, provider adapters, builds, tests, CI and releases.',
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
    description: 'What shipped in 0.2.4 and earlier releases.',
    href: '/changelog',
  },
];

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-fd-border">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(244,120,42,0.16),rgba(244,120,42,0.04)_45%,transparent_72%)] blur-3xl"
        />

        <div className="mx-auto max-w-6xl px-6 pt-16 pb-12 text-center sm:pt-24 sm:pb-16">
          <h1 className="mx-auto max-w-4xl text-5xl leading-[1.03] font-semibold tracking-[-0.04em] text-balance sm:text-6xl lg:text-7xl">
            Run containers natively on your Mac.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-fd-muted-foreground sm:text-lg sm:leading-8">
            {appName} runs Apple Container directly on your Mac, with an optional Linux VM for
            Docker and Kubernetes.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href={links.releases}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-lg bg-fd-primary px-5 py-2.5 text-sm font-medium text-fd-primary-foreground shadow-sm transition-all hover:opacity-90"
            >
              Download v0.2.4
              <ArrowRight className="size-4" />
            </a>
            <Link
              href="/docs"
              className="inline-flex items-center gap-2 rounded-lg border border-fd-border bg-fd-card px-5 py-2.5 text-sm font-medium text-fd-foreground transition-colors hover:bg-fd-accent"
            >
              Read the docs
            </Link>
            <a
              href={links.github}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-fd-muted-foreground transition-colors hover:text-fd-foreground"
            >
              <GitHubMark className="size-4" />
              GitHub
            </a>
          </div>
        </div>

        {/* Full-width Fact Strip */}
        <div className="mb-12 border-y border-fd-border bg-fd-card/30">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-6 py-5 font-mono text-[11px] uppercase tracking-wider text-fd-muted-foreground">
            <span>Apple Silicon</span>
            <span>macOS 14+</span>
            <span>Apple Container</span>
            <span>Docker VM · k3s</span>
            <span>No Daemon</span>
            <span>GPL-3.0</span>
          </div>
        </div>

        <div className="mx-auto max-w-6xl px-6 pb-16">
          <figure className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-6 -bottom-4 -z-10 h-32 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(244,120,42,0.12),transparent_70%)] blur-2xl"
            />
            <div className="overflow-hidden rounded-xl border border-fd-border bg-fd-card shadow-2xl">
              <Image
                src="/screenshots/containers-list.png"
                alt="The Kiln Containers page on Apple Container, showing containers with their resource presets, images and published ports."
                width={1600}
                height={1000}
                sizes="(min-width: 1152px) 1104px, 100vw"
                className="h-auto w-full"
                priority
              />
            </div>
            <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-2 font-mono text-[11px] text-fd-muted-foreground">
              <span>Containers on Apple Container</span>
              <span>Kiln 0.2.4</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Editorial Feature List */}
      <section className="border-b border-fd-border">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="max-w-xl">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Built for people who live in the terminal.
            </h2>
            <p className="mt-3 text-sm leading-6 text-fd-muted-foreground sm:text-base">
              Clean defaults, honest errors, and full control over what runs on your machine.
            </p>
          </div>

          <div className="mt-12 divide-y divide-fd-border border-y border-fd-border">
            {[
              ['01', 'Direct Apple Container control', 'Runs /usr/local/bin/container natively on your Mac with zero VM startup. Create, inspect, prune, trim disk, and commit images from one window.', 'Default runtime'],
              ['02', 'Isolated Docker VM & k3s on demand', 'When you need Docker Engine, full Compose, CRIU checkpoints, or single-node Kubernetes, spin up the Ubuntu 24.04 ARM64 VM with virtio-balloon memory return.', 'Optional runtime'],
              ['03', 'Compose with real-world compatibility', 'Supports image: and build: (context + Dockerfile) on Apple Container, and accepts profiles, deploy, secrets, configs, logging, and watch keys cleanly.', 'Engine v0.3'],
              ['04', 'Always-on local domains', 'Loopback-only <name>.kiln.local HTTP/HTTPS proxy and DNS responder with optional auto-start on launch and a locally generated CA.', '127.0.0.1 only'],
              ['05', 'Debug shell & Keychain vault', 'Attach an ephemeral alpine toolbox to distroless containers via --network/--pid sharing, and keep registry logins in macOS Keychain.', 'Security.framework'],
              ['06', 'Zero background daemon', 'Every action runs through a single on-demand Rust binary that exits when done. No Electron shell, no hidden agent chewing RAM.', '45s smart cache'],
            ].map(([index, title, detail, meta]) => (
              <div
                key={index}
                className="grid gap-4 py-6 md:grid-cols-[4rem_minmax(0,1fr)_minmax(0,1.4fr)_auto] md:items-baseline"
              >
                <span className="font-mono text-xs text-fd-primary">{index}</span>
                <h3 className="text-base font-semibold tracking-tight">{title}</h3>
                <p className="text-sm leading-6 text-fd-muted-foreground">{detail}</p>
                <span className="font-mono text-[11px] text-fd-muted-foreground md:text-right">
                  {meta}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-2 text-xs text-fd-muted-foreground">
            <span className="mr-1 font-medium text-fd-foreground">Also included:</span>
            {workspaceLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md border border-fd-border bg-fd-card/50 px-2.5 py-1 transition-colors hover:border-fd-primary/40 hover:text-fd-foreground"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture Strip */}
      <section className="border-b border-fd-border bg-fd-card/30">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="max-w-md text-center md:text-left">
              <p className="font-mono text-[11px] uppercase tracking-wider text-fd-muted-foreground">
                Architecture
              </p>
              <h2 className="mt-1 text-xl font-semibold tracking-tight">
                One native shell. One on-demand engine.
              </h2>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-xs">
              <span className="rounded-lg border border-fd-border bg-fd-background px-3.5 py-2 font-medium">
                Kiln.app
              </span>
              <ArrowRight className="size-4 text-fd-muted-foreground" />
              <span className="rounded-lg border border-fd-primary/40 bg-fd-primary/10 px-3.5 py-2 font-medium text-fd-primary">
                kiln-engine (Rust)
              </span>
              <ArrowRight className="size-4 text-fd-muted-foreground" />
              <span className="rounded-lg border border-fd-border bg-fd-background px-3.5 py-2 font-medium">
                Apple Container · Docker VM
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Command palette */}
      <section className="border-b border-fd-border">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-fd-primary">
                Command Palette
              </p>
              <h2 className="mt-2 text-3xl leading-tight font-semibold tracking-tight">
                Every action is in ⌘K.
              </h2>
              <p className="mt-4 text-sm leading-7 text-fd-muted-foreground">
                The command palette reads the same registry as the menus and toolbar, so a new action
                shows up everywhere at once. Jump between pages, log in to a registry, open a debug
                shell, or start and stop the runtime.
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
              <div className="overflow-hidden rounded-xl border border-fd-border bg-fd-card shadow-xl">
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
                Backed by the same command registry as menus and toolbars.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Runtimes */}
      <section className="border-b border-fd-border">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-xl">
              <p className="font-mono text-[11px] uppercase tracking-wider text-fd-primary">
                Runtimes
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight">
                Two runtimes, kept separate on purpose.
              </h2>
            </div>
            <Link
              href="/docs/user/providers"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-fd-primary hover:underline"
            >
              Compare providers
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {runtimes.map((runtime) => (
              <div
                key={runtime.name}
                className="flex flex-col rounded-xl border border-fd-border bg-fd-card/60 p-7"
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-xl font-semibold tracking-tight">{runtime.name}</h3>
                  <span className="rounded-full border border-fd-primary/30 bg-fd-primary/10 px-2.5 py-0.5 font-mono text-[11px] text-fd-primary">
                    {runtime.tag}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-6 text-fd-muted-foreground">{runtime.summary}</p>
                <ul className="mt-5 flex-1 space-y-2.5 text-sm leading-6">
                  {runtime.items.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <ShieldCheck
                        aria-hidden="true"
                        className="mt-1 size-4 shrink-0 text-fd-primary"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={runtime.href}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-fd-primary hover:underline"
                >
                  {runtime.linkLabel}
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Docs */}
      <section className="border-b border-fd-border">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="max-w-xl">
            <p className="font-mono text-[11px] uppercase tracking-wider text-fd-primary">
              Documentation
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight">
              Written for the app you just opened.
            </h2>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {docsTracks.map((track) => (
              <Link
                key={track.href}
                href={track.href}
                className="group flex flex-col rounded-xl border border-fd-border bg-fd-card/60 p-5 transition-colors hover:border-fd-primary/40 hover:bg-fd-card"
              >
                <span className="font-mono text-[11px] text-fd-muted-foreground">
                  {track.number}
                </span>
                <span className="mt-3 font-semibold tracking-tight group-hover:text-fd-primary">
                  {track.title}
                </span>
                <span className="mt-2 flex-1 text-sm leading-6 text-fd-muted-foreground">
                  {track.description}
                </span>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-fd-primary">
                  Open
                  <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-b border-fd-border bg-fd-card/30">
        <div className="mx-auto max-w-4xl px-6 py-20 text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Ready to ditch the heavy daemon?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-fd-muted-foreground sm:text-base">
            Download the latest Apple Silicon build or explore the source on GitHub.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={links.releases}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-lg bg-fd-primary px-5 py-2.5 text-sm font-medium text-fd-primary-foreground shadow-sm transition-opacity hover:opacity-90"
            >
              Download v0.2.4
              <ArrowRight className="size-4" />
            </a>
            <a
              href={links.github}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-lg border border-fd-border bg-fd-background px-5 py-2.5 text-sm font-medium transition-colors hover:bg-fd-accent"
            >
              <GitHubMark className="size-4" />
              Star on GitHub
            </a>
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
