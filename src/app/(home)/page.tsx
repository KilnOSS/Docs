import Link from 'next/link';
import {
  Activity, Apple, ArrowRight, BookOpen, Box, Boxes, Cable, Command, Container, Database,
  FileCode, FolderSync, Gauge, Globe, HardDrive, Layers, Library, Network, Package, Rocket,
  ScrollText, Server, ShieldCheck, Ship
} from 'lucide-react';
import { GitHubMark, KilnMark } from '@/components/logo';
import { appName, links } from '@/lib/shared';

const features = [
  {
    icon: Apple,
    title: 'Apple-first, without a VM',
    body: 'Apple Container is the default provider. Containers run directly on the Mac through Apple’s runtime, with no Linux guest to boot first.',
  },
  {
    icon: Command,
    title: 'A native SwiftUI shell',
    body: 'AppKit tables, search, sortable columns, toolbar actions, sheets and menus — plus a ⌘K command palette backed by one command registry.',
  },
  {
    icon: Gauge,
    title: 'No daemon, no idle polling',
    body: 'The Rust engine runs per request. Inventory is cached briefly, refreshed on demand, and live metrics are sampled only while a view is open.',
  },
  {
    icon: Boxes,
    title: 'Containers, end to end',
    body: 'Create, start, stop, inspect, stream logs, open a PTY shell, run one-shot commands, browse live stats and remove with confirmation.',
  },
  {
    icon: Box,
    title: 'Docker VM when you need it',
    body: 'An isolated Ubuntu 24.04 ARM64 guest on QEMU/Hypervisor.framework with Docker Engine and Compose, provisioned by Kiln on first boot.',
  },
  {
    icon: ShieldCheck,
    title: 'Careful by default',
    body: 'Ports bind to loopback, Docker shares follow a configured allow-list, output is capped at 512 KiB, and long commands time out.',
  },
];

const workspaceItems = [
  { icon: Container, label: 'Containers', hint: 'Create, batch actions, logs, shell, stats' },
  { icon: Package, label: 'Images', hint: 'Pull, build, save, load, tag, push' },
  { icon: HardDrive, label: 'Volumes', hint: 'Create, export and import data' },
  { icon: Network, label: 'Networks', hint: 'Named networks with optional IPv6' },
  { icon: Database, label: 'Quick databases', hint: 'PostgreSQL, MySQL, MariaDB, MongoDB, Redis, Valkey' },
  { icon: Layers, label: 'Compose projects', hint: 'Docker VM and Apple Container subsets' },
  { icon: Ship, label: 'Kubernetes', hint: 'Opt-in k3s inside the Docker VM' },
  { icon: Server, label: 'Linux machines', hint: 'Ubuntu ARM64 VMs with snapshots and export' },
  { icon: Globe, label: 'Local domains', hint: 'Loopback HTTP/HTTPS for published containers' },
  { icon: Cable, label: 'Docker CLI bridge', hint: 'Opt-in Kiln socket and docker context' },
  { icon: FolderSync, label: 'Live file shares', hint: 'Up to eight read-write 9p folders in the guest' },
  { icon: Activity, label: 'Menu bar & dashboard', hint: 'On-demand status, quick actions, live history' },
];

const tracks = [
  {
    href: '/docs/user',
    icon: BookOpen,
    title: 'User Guide',
    description: 'Install Kiln, run your first container, pick a provider, and get the most out of the workspace.',
    pages: [
      ['Installation & first run', '/docs/user/installation'],
      ['Interface tour', '/docs/user/interface-tour'],
      ['Containers', '/docs/user/containers'],
      ['Docker VM & CLI', '/docs/user/docker-vm'],
      ['Troubleshooting', '/docs/user/troubleshooting'],
    ],
  },
  {
    href: '/docs/developers',
    icon: FileCode,
    title: 'Developer Guide',
    description: 'Architecture, build and test loops, provider adapters, the state directory, CI and releasing.',
    pages: [
      ['Architecture', '/docs/developers/architecture'],
      ['Providers', '/docs/developers/apple-provider'],
      ['Testing & CI', '/docs/developers/testing'],
      ['Adding a feature', '/docs/developers/adding-a-feature'],
    ],
  },
  {
    href: '/docs/reference',
    icon: Library,
    title: 'Reference',
    description: 'Every engine action, flag, error code and on-disk state file in one look-up.',
    pages: [
      ['Engine protocol', '/docs/reference/engine-protocol'],
      ['Actions', '/docs/reference/actions'],
      ['Machine actions', '/docs/reference/machine-actions'],
      ['State files', '/docs/reference/state-files'],
      ['Environment variables', '/docs/reference/environment'],
      ['Shortcuts', '/docs/reference/shortcuts'],
    ],
  },
];

function TerminalMock() {
  return (
    <div className="kiln-terminal kiln-float relative overflow-hidden rounded-2xl border bg-fd-card shadow-2xl shadow-fd-primary/10">
      <div className="flex items-center gap-2 border-b px-4 py-3">
        <span className="size-2.5 rounded-full bg-fd-primary/70" />
        <span className="size-2.5 rounded-full bg-fd-foreground/15" />
        <span className="size-2.5 rounded-full bg-fd-foreground/15" />
        <span className="ms-2 font-mono text-xs text-fd-muted-foreground">kiln-engine — zsh</span>
      </div>
      <div className="space-y-3 p-5 font-mono text-[13px] leading-relaxed">
        <div>
          <p className="text-fd-muted-foreground"># Apple Container is the default provider</p>
          <p>
            <span className="text-fd-primary">$</span> kiln-engine apple containers
          </p>
          <p className="text-fd-muted-foreground">{'{ "items": [ … ] }'}</p>
        </div>
        <div>
          <p className="text-fd-muted-foreground"># optional Docker VM, on demand</p>
          <p>
            <span className="text-fd-primary">$</span> kiln-engine docker boot
          </p>
          <p>
            <span className="text-fd-primary">$</span> kiln-engine docker context
          </p>
          <p>
            <span className="text-fd-primary">$</span> docker --context kiln compose up -d
          </p>
        </div>
        <div>
          <p className="text-fd-muted-foreground"># standalone Ubuntu ARM64 machines</p>
          <p>
            <span className="text-fd-primary">$</span> kiln-engine machine list
          </p>
        </div>
        <div className="flex items-center gap-2 pt-1">
          <span className="size-2 animate-pulse rounded-full bg-fd-primary" />
          <span className="text-xs text-fd-muted-foreground">
            one JSON reply per request · no always-on daemon
          </span>
        </div>
      </div>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-xs font-semibold tracking-[0.18em] text-fd-primary uppercase">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</h2>
      {children && <p className="mt-4 text-base text-pretty text-fd-muted-foreground">{children}</p>}
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col overflow-hidden">
      {/* Hero */}
      <section className="relative isolate">
        <div className="kiln-grid pointer-events-none absolute inset-0 -z-10" />
        <div className="kiln-glow pointer-events-none absolute inset-0 -z-10" />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pt-16 pb-20 sm:pt-24 lg:grid-cols-[1.05fr_0.95fr] lg:pb-28">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border bg-fd-card/70 py-1 ps-1.5 pe-3 text-xs font-medium text-fd-muted-foreground backdrop-blur">
              <KilnMark className="size-4" />
              Pre-release developer builds · Apple Silicon · macOS 14+
            </div>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              A native macOS <span className="kiln-hero-title">container workspace</span>.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-pretty text-fd-muted-foreground">
              {appName} pairs a SwiftUI desktop shell with a Rust command engine. Apple Container is
              the default runtime; an isolated Docker VM is there when you need Compose, a Docker
              socket, or Kubernetes.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/docs/user/installation"
                className="inline-flex items-center gap-2 rounded-lg bg-fd-primary px-4 py-2.5 text-sm font-medium text-fd-primary-foreground transition hover:opacity-90"
              >
                Get started
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/docs"
                className="inline-flex items-center gap-2 rounded-lg border bg-fd-card/70 px-4 py-2.5 text-sm font-medium backdrop-blur transition hover:bg-fd-accent"
              >
                <BookOpen className="size-4" />
                Documentation
              </Link>
              <a
                href={links.github}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-fd-muted-foreground transition hover:text-fd-foreground"
              >
                <GitHubMark />
                {links.github.replace('https://', '')}
              </a>
            </div>
            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t pt-6 text-sm">
              <div>
                <dt className="text-fd-muted-foreground">Default runtime</dt>
                <dd className="mt-1 font-semibold">Apple Container</dd>
              </div>
              <div>
                <dt className="text-fd-muted-foreground">Second provider</dt>
                <dd className="mt-1 font-semibold">QEMU Docker VM</dd>
              </div>
              <div>
                <dt className="text-fd-muted-foreground">License</dt>
                <dd className="mt-1 font-semibold">GPL-3.0</dd>
              </div>
            </dl>
          </div>
          <TerminalMock />
        </div>
      </section>

      {/* Providers */}
      <section className="border-y bg-fd-card/40">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <SectionHeading eyebrow="Two providers, one workspace" title="Pick the runtime that fits the job">
            Both providers share the same tables, search, logs, shells and confirmations. Their
            inventories and storage stay separate, and switching never silently falls back.
          </SectionHeading>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <div className="relative overflow-hidden rounded-2xl border bg-fd-card p-7">
              <div className="absolute top-4 right-4 rounded-full border px-2.5 py-0.5 text-[11px] font-medium text-fd-primary">
                Default
              </div>
              <div className="flex size-11 items-center justify-center rounded-xl bg-fd-primary/10 text-fd-primary">
                <Apple className="size-6" />
              </div>
              <h3 className="mt-5 text-xl font-semibold">Apple Container</h3>
              <p className="mt-2 text-sm text-fd-muted-foreground">
                Works directly on the Mac through Apple’s runtime at{' '}
                <code className="rounded bg-fd-muted px-1 py-0.5 text-xs">/usr/local/bin/container</code>.
                No VM to boot or manage.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm">
                {[
                  'Containers, images, networks, volumes, logs, shells and live stats',
                  'Resource presets: Small (1 CPU / 256 MiB), Balanced (2 CPU / 512 MiB), Apple defaults',
                  'Read-only folder share at /workspace and named volume at /data',
                  'Compose subset (config, up, ps, stop, down) and local .kiln.local domains',
                ].map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-fd-primary" />
                    <span className="text-fd-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative overflow-hidden rounded-2xl border bg-fd-card p-7">
              <div className="absolute top-4 right-4 rounded-full border px-2.5 py-0.5 text-[11px] font-medium text-fd-muted-foreground">
                Optional
              </div>
              <div className="flex size-11 items-center justify-center rounded-xl bg-fd-primary/10 text-fd-primary">
                <Container className="size-6" />
              </div>
              <h3 className="mt-5 text-xl font-semibold">Kiln Docker VM</h3>
              <p className="mt-2 text-sm text-fd-muted-foreground">
                An isolated Ubuntu 24.04 ARM64 QEMU guest on Hypervisor.framework, provisioned on
                first boot with Docker Engine and Compose.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm">
                {[
                  '2 vCPU, 2 GiB RAM, sparse 32 GiB disk — tunable from 1–8 vCPU and 1–8 GiB',
                  'Full Compose projects, image builds, volume export/import and pruning',
                  'Opt-in Docker API socket at ~/.kiln/docker.sock and a "kiln" context',
                  'Live read-write shares, CRIU checkpoints and single-node k3s Kubernetes',
                ].map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-fd-primary" />
                    <span className="text-fd-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <SectionHeading eyebrow="Why Kiln" title="Small surface, complete workflow" />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-2xl border bg-fd-card p-6 transition hover:border-fd-primary/40 hover:shadow-lg hover:shadow-fd-primary/5"
            >
              <div className="flex size-10 items-center justify-center rounded-lg bg-fd-primary/10 text-fd-primary transition group-hover:bg-fd-primary group-hover:text-fd-primary-foreground">
                <feature.icon className="size-5" />
              </div>
              <h3 className="mt-4 font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fd-muted-foreground">{feature.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border bg-fd-card/60 p-6 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold">Everything in the workspace</h3>
              <p className="mt-1 text-sm text-fd-muted-foreground">
                One window, one sidebar, one command registry.
              </p>
            </div>
            <Link
              href="/docs/user/interface-tour"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-fd-primary hover:underline"
            >
              Take the tour <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-6 grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
            {workspaceItems.map((item) => (
              <div key={item.label} className="flex items-start gap-3">
                <item.icon className="mt-0.5 size-4 shrink-0 text-fd-primary" />
                <div>
                  <p className="text-sm font-medium">{item.label}</p>
                  <p className="text-xs text-fd-muted-foreground">{item.hint}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Docs tracks */}
      <section className="border-t bg-fd-card/40">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <SectionHeading eyebrow="Documentation" title="Three tracks, one source of truth" />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {tracks.map((track) => (
              <div key={track.href} className="flex flex-col rounded-2xl border bg-fd-card p-6">
                <div className="flex items-center gap-3">
                  <div className="flex size-9 items-center justify-center rounded-lg bg-fd-primary/10 text-fd-primary">
                    <track.icon className="size-4.5" />
                  </div>
                  <h3 className="text-lg font-semibold">{track.title}</h3>
                </div>
                <p className="mt-3 text-sm text-fd-muted-foreground">{track.description}</p>
                <ul className="mt-5 space-y-2 text-sm">
                  {track.pages.map(([label, href]) => (
                    <li key={href}>
                      <Link
                        href={href}
                        className="inline-flex items-center gap-1.5 text-fd-muted-foreground transition hover:text-fd-primary"
                      >
                        <ArrowRight className="size-3.5" />
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href={track.href}
                  className="mt-auto inline-flex items-center gap-1.5 self-start pt-6 text-sm font-medium text-fd-primary hover:underline"
                >
                  Browse {track.title} <ArrowRight className="size-4" />
                </Link>
              </div>
            ))}
          </div>
          <Link
            href="/changelog"
            className="group mt-6 flex flex-col gap-4 rounded-2xl border bg-fd-card p-6 transition hover:border-fd-primary/40 hover:shadow-lg hover:shadow-fd-primary/5 sm:flex-row sm:items-center"
          >
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-fd-primary/10 text-fd-primary transition group-hover:bg-fd-primary group-hover:text-fd-primary-foreground">
              <ScrollText className="size-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold tracking-[0.16em] text-fd-primary uppercase">
                Project / Changelog
              </p>
              <h3 className="mt-1 text-lg font-semibold">
                What shipped in 0.1.0 — and what is in progress on main
              </h3>
              <p className="mt-1 text-sm text-fd-muted-foreground">
                Release notes for the first snapshot plus the work after it, straight from Kiln’s
                CHANGELOG.md.
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-fd-primary">
              Read the changelog
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>
      </section>

      {/* CTA + footer */}
      <section className="mx-auto w-full max-w-6xl px-6 py-20">
        <div className="relative overflow-hidden rounded-3xl border bg-fd-card p-8 sm:p-12">
          <div className="kiln-glow pointer-events-none absolute inset-0 opacity-80" />
          <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <div className="flex items-center gap-2">
                <KilnMark className="size-7" />
                <span className="font-semibold">{appName}</span>
              </div>
              <h2 className="mt-4 max-w-xl text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
                Read the docs, build the app, or open an issue.
              </h2>
              <p className="mt-3 max-w-xl text-sm text-fd-muted-foreground">
                Kiln is pre-release software. The docs call out what is implemented today, what is
                opt-in, and what is still on the roadmap.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/docs/user/installation"
                className="inline-flex items-center gap-2 rounded-lg bg-fd-primary px-4 py-2.5 text-sm font-medium text-fd-primary-foreground transition hover:opacity-90"
              >
                <Rocket className="size-4" />
                Install Kiln
              </Link>
              <a
                href={links.releases}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-lg border bg-fd-background/60 px-4 py-2.5 text-sm font-medium transition hover:bg-fd-accent"
              >
                Releases
              </a>
              <a
                href={links.issues}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-lg border bg-fd-background/60 px-4 py-2.5 text-sm font-medium transition hover:bg-fd-accent"
              >
                Issues
              </a>
            </div>
          </div>
        </div>

        <footer className="mt-12 flex flex-col gap-6 border-t pt-8 text-sm text-fd-muted-foreground md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2 font-semibold text-fd-foreground">
              <KilnMark className="size-5" />
              {appName}
            </div>
            <p className="mt-3 text-xs leading-relaxed">
              A native macOS container workspace. Source is licensed under GPL-3.0. Not affiliated
              with Apple, Docker, Inc., or OrbStack.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-x-10 gap-y-2 text-xs sm:grid-cols-3">
            <div className="space-y-2">
              <p className="font-medium text-fd-foreground">Project</p>
              <a className="block hover:text-fd-primary" href={links.github}>
                GitHub
              </a>
              <a className="block hover:text-fd-primary" href={links.releases}>
                Releases
              </a>
              <Link className="block hover:text-fd-primary" href={links.changelog}>
                Changelog
              </Link>
              <a className="block hover:text-fd-primary" href={links.license}>
                GPL-3.0 License
              </a>
            </div>
            <div className="space-y-2">
              <p className="font-medium text-fd-foreground">Docs</p>
              <Link className="block hover:text-fd-primary" href="/docs/user">
                User Guide
              </Link>
              <Link className="block hover:text-fd-primary" href="/docs/developers">
                Developer Guide
              </Link>
              <Link className="block hover:text-fd-primary" href="/docs/reference">
                Reference
              </Link>
              <Link className="block hover:text-fd-primary" href="/llms.txt">
                llms.txt
              </Link>
            </div>
            <div className="space-y-2">
              <p className="font-medium text-fd-foreground">Ecosystem</p>
              <a className="block hover:text-fd-primary" href={links.appleContainer}>
                Apple Container
              </a>
              <a className="block hover:text-fd-primary" href={links.dockerDocs}>
                Docker docs
              </a>
              <a className="block hover:text-fd-primary" href={links.orbstack}>
                OrbStack
              </a>
            </div>
          </div>
        </footer>
      </section>
    </main>
  );
}
