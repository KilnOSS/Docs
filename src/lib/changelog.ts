import type { ChangelogEntry } from '@fumadocs/changelog';
import { links } from './shared';

export interface KilnChangelogEntry extends ChangelogEntry {
  /** Short status labels rendered beside the date. */
  tags?: string[];
}

/**
 * Transcribed from the Kiln repository's CHANGELOG.md (Keep a Changelog
 * format) and GitHub release notes. Keeping the data in the repo
 * means the docs build never depends on a network fetch (the Kiln repository
 * is private, so `@fumadocs/changelog/github` cannot read its releases without
 * a token).
 */
export const changelogEntries: KilnChangelogEntry[] = [
  {
    id: 'v0.2.6',
    title: '0.2.6 — Local domains upgrades, performance fixes, and new workflows',
    date: new Date('2027-01-02T00:00:00Z'),
    url: `${links.releases}/tag/v0.2.6`,
    versions: [{ name: 'kiln', version: '0.2.6' }],
    tags: ['Pre-release'],
    content: `Custom base domains, per-port preview links, configurable HTTPS ports, and engine/app performance improvements.

### Added

- **Local domains upgrades:** per-port subdomain routing (\`<port>.<container>.<base>\`), multi-port DNS registration, custom base domain support wired through \`DomainHost\`, \`ProxyServer\`, DNS, cert \`CN\`/\`SAN\`, and \`/etc/resolver/<base>\`, clickable/copyable per-port preview links in Settings, and configurable HTTPS port with port-less URLs for HTTP \`80\` / HTTPS \`443\`.
- **New GitHub workflows:** \`cargo audit\` (\`security.yml\`), stale management (\`stale.yml\`), PR auto-labeler (\`labeler.yml\`), first-time contributor welcome (\`welcome.yml\`), and changelog-driven release notes in \`release.yml\`.

### Changed

- **Engine & app performance:** skipped Compose tar/SSH upload for read-only/control verbs, batched QMP port forwards, probed bind-mount cache before creating temp dirs, streamed \`docker build\` context lists via \`BufWriter\`, stopped \`Workspace\` from observing \`DomainsProxy.shared\`, batched \`PTYSession\` output callbacks, dropped \`withAnimation\` on \`LogSheet\` tail scroll, added \`dirtyRect\` culling in \`TerminalView\`, and cached filtered K8s logs in \`PodLogSheet\`.`,
  },
  {
    id: 'v0.2.5',
    title: '0.2.5 — Dev Container features and down action',
    date: new Date('2027-01-02T00:00:00Z'),
    url: `${links.releases}/tag/v0.2.5`,
    versions: [{ name: 'kiln', version: '0.2.5' }],
    tags: ['Pre-release'],
    content: `Dev Container \`features\` support and a \`down\` action to stop and remove only a workspace's container.

### Added

- **Dev Container \`features\`:** local feature folders and remote OCI feature artifacts (\`ghcr.io/devcontainers/features/...\`) are validated, staged, and installed in a generated Dockerfile layer on top of the base image on both providers. Options become upper-cased environment variables for each \`install.sh\`; metadata \`containerEnv\` becomes \`ENV\` lines. \`false\` disables a feature. Multi-feature \`installsAfter\`/\`installsBefore\` ordering hints are reported as a warning and not yet honored.
- **Dev Container \`down\` action:** \`kiln-engine devcontainer down <path> [apple|docker]\`, plus the \`devcontainer-down\` provider spellings and a **Down…** button in the Dev Containers sheet behind a destructive confirmation. Stops and removes only that workspace's container, rolls back its Docker port forwards, keeps volumes and images, and is idempotent when the container is already gone.`,
  },
  {
    id: 'v0.2.4',
    title:
      '0.2.4 — Dev Containers in the app, VM recovery hardening, and sixteen live share roots',
    date: new Date('2026-12-31T00:00:00Z'),
    url: `${links.releases}/tag/v0.2.4`,
    versions: [{ name: 'kiln', version: '0.2.4' }],
    tags: ['Pre-release'],
    content: `Dev Containers with an in-app sheet, Docker VM recovery and resource validation, a staged-share fast-path, and a higher live-share cap.

### Added

- **Dev Containers in the app:** the Containers toolbar's **Dev Container…** sheet picks a project folder, previews the validated plan (including warnings) via \`devcontainer config\`, and brings the workspace up via \`devcontainer up\` — Apple Container by default, Docker VM only when explicitly chosen. The engine parses \`.devcontainer/devcontainer.json\`, mounts the workspace at \`workspaceFolder\`, publishes \`forwardPorts\` on loopback, and runs \`postCreateCommand\` in the container.
- **VM recovery hardening:** unreachable-vs-stopped QEMU detection, stale runtime cleanup that never touches the guest disk, a start lock (\`~/.kiln/vm-start.lock\`), a bounded 30 s boot wait surfacing the \`boot.log\` tail, and boot-time host-capacity validation (CPUs ≤ physical cores, RAM ≤ half of host RAM).

### Changed

- **Sixteen live share roots:** the Docker VM live read-write folder cap rises from 8 to 16 configured roots (bounded by QEMU PCIe root-bus slots). The separate Apple Container per-launch \`--share\` limit remains 8.
- **Staged-share fast-path:** staged binds hash source bytes before copying, so re-staging an unchanged tree reuses the staged copy with no recopy; any change still publishes a new copy.
- **Faster engine calls:** output polling starts at a 1 ms slice (doubling to 200 ms), noticing short-lived provider commands sooner.`,
  },
  {
    id: 'v0.2.3',
    title:
      '0.2.3 — Apple Compose builds, automatic update check, and a notarized release workflow',
    date: new Date('2026-12-29T00:00:00Z'),
    url: `${links.releases}/tag/v0.2.3`,
    versions: [{ name: 'kiln', version: '0.2.3' }],
    tags: ['Pre-release'],
    content: `Apple Compose \`build:\` execution, Compose compatibility keys, an automatic update check on launch, Apple Container auto-start, and a signed/notarized release workflow.

### Added

- **Apple Compose builds:** the \`apple_compose\` model now parses \`build:\` (a context path string, or a mapping with \`context\` and optional \`dockerfile\`, defaulting the context to \`.\`). A service may specify \`image:\`, \`build:\`, or both; \`up\` runs \`container build -t <image>\` (with \`-f <dockerfile>\` when set) before creating containers, defaulting the image name to \`<project>-<service>:latest\` when only \`build:\` is given.
- **Compose compatibility keys on Apple Container:** \`profiles\`, \`deploy\`, \`logging\`, \`secrets\`, \`configs\`, \`develop\`, and \`watch\` are accepted (including top-level \`secrets\`/\`configs\`) for file compatibility; Apple Container still runs a single instance per service with its own runtime defaults.
- **Automatic update check on launch:** a new **Check for updates automatically on launch** toggle in Settings (on by default) makes the app check GitHub releases at launch and offer **Download**/**Later** when a newer release is available. The updater alert now includes the release notes (trimmed to 600 characters).
- **Kubernetes install/uninstall controls:** the Kubernetes status bar gains **Install Kubernetes** while k3s is disabled and **Uninstall…** while it is stopped or running, wired to \`k8s-enable\` / \`k8s-disable --yes\` in the Docker VM.
- **Apple Container auto-start:** when the Apple provider is selected, Kiln starts the runtime automatically at launch (and reloads the list once it is ready) instead of stopping at a **Start runtime** prompt; the sidebar power menu shows **Starting Runtime…** while booting and **Stop Runtime…** once connected.
- **Runtime capability gating:** the engine now reports per-feature capabilities for the selected runtime. Actions Apple Container CLI 1.8.0 cannot perform — \`pause\`, \`unpause\`, \`rename\`, live \`update\` limits, \`network connect\`/\`disconnect\`, \`checkpoint\`, and Kubernetes — are hidden from row menus and disabled in the ⌘K palette with the missing \`container\` subcommand and installed CLI version named; engine calls return the same guidance and suggest the Docker VM or a newer Apple Container release.

### Changed

- Prepared a signed, notarized release workflow: tagged releases import a Developer ID Application certificate when the signing secrets are configured, store \`notarytool\` credentials, and notarize and staple the app and DMG before publishing, with release notes that state whether the build is signed/notarized. \`scripts/notarize.sh\` and \`scripts/package.sh\` now refuse non-Developer ID signatures when notarization is requested.
- UI polish: the sidebar runtime status dot gains a halo and shadow with a medium-weight primary label; Settings section headers use SF Symbol labels (**Updates**, **Apple Container**); the toolbar spinner sits in a fixed 24pt frame so the layout no longer shifts; and the machines state filter is now a segmented **All** picker with hidden labels.
- Hardened test coverage for the command catalog, runtime-context availability gates, and related UI contracts.

### Fixed

- The New Container sheet no longer forces a fixed 480×660 frame; it now uses flexible width (460–520) and height (400–580) bounds so it sizes correctly on smaller windows.`,
  },
  {
    id: 'v0.2.2',
    title: '0.2.2 — Always-on domains, debug shell, Keychain vault, and faster inventory',
    date: new Date('2026-12-29T00:00:00Z'),
    url: `${links.releases}/tag/v0.2.2`,
    versions: [{ name: 'kiln', version: '0.2.2' }],
    tags: ['Pre-release'],
    content: `Org renamed to KilnOSS, styled DMG installer, clean checksums, and new OrbStack-parity features.

### Added

- **Always-on Local Domains:** \`DomainsProxy\` now starts automatically on app launch whenever enabled in Settings.
- **Debug shell:** new \`debug-shell <id>\` engine action and **Debug shell…** item in the Docker container context menu that attaches an ephemeral \`alpine:3.21\` container sharing the target's \`--network\` and \`--pid\` namespaces.
- **Keychain-backed Credential Vault:** added \`CredentialVault.swift\` using macOS Keychain (\`Security.framework\` / \`kSecClassGenericPassword\` under \`com.kiln.registry\`).
- **Auto-start Docker API socket:** new toggle in Settings to launch \`~/.kiln/docker.sock\` (\`kiln-engine docker socket-start\`) on app startup.
- **Recommended VM resource sizing:** **Auto (Recommended)** button in Settings picks CPU/RAM from the host Mac alongside automatic \`virtio-balloon\` free-page reporting.

### Changed

- Styled DMG installer using \`create-dmg\` and a custom Retina background generated by \`scripts/make-dmg-bg.swift\`.
- Stripped the \`.build/\` prefix from release \`.sha256\` files so \`shasum -a 256 -c\` works directly on downloaded assets.
- Increased the idle inventory cache TTL from \`20s\` to \`45s\` and capacity from \`15\` to \`32\`.
- Renamed GitHub organization from \`KlinOSS\` to [KilnOSS](https://github.com/KilnOSS).`,
  },
  {
    id: 'v0.2.0',
    title: '0.2.0 — Apple Container cleanup and live shares',
    date: new Date('2026-12-29T00:00:00Z'),
    url: `${links.releases}/tag/v0.2.0`,
    versions: [{ name: 'kiln', version: '0.2.0' }],
    tags: ['Pre-release'],
    content: `Apple Container cleanup parity, commit to image, live read-write folder shares, and the move to KilnOSS/Kiln.

### Added

- Apple Container cleanup parity in the engine and app:
  - **Unused Resources…** runs \`container prune\`, \`image prune --all\`, \`network prune\`, and \`volume prune\`. Every step runs even if an earlier one fails, and the error lists all failures.
  - **Build Cache…** runs \`container builder delete --force\`; the shared builder container is recreated on the next build.
  - **Trim Disk** runs \`container clean\` for every running container. It requires Apple Container 1.4.1+ and returns a clear upgrade error on older CLIs.
  - **Clean Share Cache** now works for both runtimes and removes Kiln's staged Compose shares under \`~/.kiln/shares\`.
- Apple Container **Commit to Image…** via \`container commit\`, available from the container row menu, context menu and command palette. It requires Apple Container 1.6.0+ and returns a clear upgrade error on older CLIs.
- Live read-write host folder for Apple containers: the New Container sheet adds a **Read-write access** toggle for \`/workspace\` and asks for a destructive confirmation naming the folder. The engine accepts repeatable \`--share <host>:<target>:<ro|rw>\` options (up to 8, no overlapping or runtime targets, shared host-path validation, and sensitive key directories refused for read-write). The legacy positional folder stays read-only at \`/workspace\`.
- Engine \`launch\` supports \`--share\` alongside \`--env\` before the mandatory \`--\`.

### Changed

- Storage Usage shows **Unused Resources…** and **Build Cache…** for Apple Container as well as the Docker VM, with runtime-specific confirmation copy.
- Runtime Actions shows **Trim Disk** and **Clean Share Cache** for both runtimes; guest shell, Docker socket/context and Kubernetes remain Docker-only.
- Moved the project repository to [github.com/KilnOSS/Kiln](${links.github}); the update checker, release feed, documentation links and CI badges point to the new home.
- Pause/unpause, rename, live resource limits, CRIU checkpoints, guest shell and network connect/disconnect stay Docker-only because Apple Container exposes no corresponding commands or API, even in upstream 1.8.0.`,
  },
  {
    id: 'v0.1.1',
    title: '0.1.1 — Container operations',
    date: new Date('2026-12-28T00:00:00Z'),
    url: `${links.releases}/tag/v0.1.1`,
    versions: [{ name: 'kiln', version: '0.1.1' }],
    tags: ['Pre-release'],
    content: `Container operations, Apple/Docker parity, engine and UI performance work, and a bundled DMG.

### Added

- Container operations across the workspace: pause/unpause, rename, live CPU/memory limit updates, commit to image, registry login/logout, and network connect/disconnect.
- Resource inspect for containers, images, networks and volumes on both providers.
- Image tag and push workflows with reference validation.
- Stop with timeout, kill with allowlisted signals, and per-kind prune for containers, images, networks and volumes on Apple Container and the Docker VM.
- Performance work: allocation-light log and PTY frame decoding, byte-level log sanitizing, batched terminal parsing, ring scrollback, ASCII-fast row filtering, and typed engine listing serialization.
- A full user guide, developer guide and engine reference at [KilnOSS/Docs](https://github.com/KilnOSS/Docs).
- A bundled DMG alongside the ZIP, with SHA-256 checksums for both.

### Changed

- Apple Container and Docker VM providers share the expanded container, image, network and volume actions where the runtime supports them.

### Security

- The app is signed with Apple Development and not notarized, so Gatekeeper blocks it on another Mac. Verify the SHA-256 checksum before opening.`,
  },
  {
    id: 'v0.1.0',
    title: '0.1.0 — First snapshot',
    date: new Date('2026-12-23T00:00:00Z'),
    url: `${links.releases}/tag/v0.1.0`,
    versions: [{ name: 'kiln', version: '0.1.0' }],
    tags: ['Pre-release'],
    content: `First snapshot of Kiln: a native macOS container workspace with a Rust command engine.

The pre-release developer build requires Apple Silicon and macOS 14+. The app is ad hoc signed and not notarized, so Gatekeeper blocks it on another Mac — verify the SHA-256 checksum before opening.

### Added

- Native SwiftUI macOS workspace (one window, sidebar, tables, search field, toolbar, sheets, confirmation dialogs, SF Symbols and system appearance).
- Rust engine (\`kiln-engine\`) invoked per request as a short-lived subprocess over JSON on stdin/stdout, with no always-on daemon and no idle polling.
- Apple Container as the default provider, driving the installed \`/usr/local/bin/container\` CLI.
- Optional Kiln Docker VM provider: an isolated QEMU/Hypervisor.framework Linux guest (Ubuntu 24.04 ARM64, 2 vCPU, 2 GiB RAM, sparse 32 GiB disk, SSH on \`127.0.0.1:55229\`), provisioned with Docker Engine and Compose. The guest image is verified against its published SHA256 checksum on first boot.
- Docker Compose support (\`config\`, \`up\`, \`ps\`, \`stop\`) from a trusted standalone file streamed over stdin.
- Containers, images, networks and volumes, with search and sortable columns.
- Container lifecycle actions: start, stop and restart.
- Container logs (last 200 lines), inspect output and one-shot \`exec\` shell commands.
- Live resource usage sampling while the stats view is open.
- Storage usage summary and image pulling by reference.
- Detached run with optional resource presets (Small 1 CPU / 256 MiB, Balanced 2 CPU / 512 MiB, or Apple defaults), a network, a named volume mounted at \`/data\` and a read-only shared folder at \`/workspace\`.
- TCP port publication such as \`8080:80\`, bound to \`127.0.0.1\` only, with clickable port links in the UI.
- Removal of containers, networks and volumes behind an explicit confirmation dialog (including keyboard delete).
- Brief inventory caching, invalidated after mutating actions, plus cancellable engine calls from the UI.
- Bounded engine output (capped at 512 KiB) and timeouts for long-running commands.

### Changed

- No entries for the first snapshot.

### Fixed

- No entries for the first snapshot.

### Removed

- No entries for the first snapshot.

### Security

- The app and its helper are ad hoc signed only and not notarized. Gatekeeper will not trust a copy downloaded or moved to another Mac, so treat builds as developer-only until a signed and notarized release exists. See [docs/SECURITY.md](${links.github}/blob/main/docs/SECURITY.md) and [docs/RELEASE.md](${links.github}/blob/main/docs/RELEASE.md).
- Published ports are forced to loopback (\`127.0.0.1\`) and validated; engine arguments are passed as an argv array and quoted across the one SSH shell boundary.
- The Docker VM is a single-user trust boundary, not a sandbox for hostile code: a compose file runs with root in the guest, and the guest can reach host loopback services through QEMU user-mode networking. See [docs/SECURITY.md](${links.github}/blob/main/docs/SECURITY.md).`,
  },
];

export const latestRelease = changelogEntries[0];
export const latestVersion =
  latestRelease.versions?.[0]?.version ?? latestRelease.id.replace(/^v/, '');
