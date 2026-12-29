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
    id: 'v0.2.0',
    title: '0.2.0 — Apple Container cleanup and live shares',
    date: new Date('2026-12-29T00:00:00Z'),
    url: `${links.releases}/tag/v0.2.0`,
    versions: [{ name: 'kiln', version: '0.2.0' }],
    tags: ['Pre-release'],
    content: `Apple Container cleanup parity, commit to image, live read-write folder shares, and the move to KlinOSS/Kiln.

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
- Moved the project repository to [github.com/KlinOSS/Kiln](${links.github}); the update checker, release feed, documentation links and CI badges point to the new home.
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
- A full user guide, developer guide and engine reference at [KlinOSS/Docs](https://github.com/KlinOSS/Docs).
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
