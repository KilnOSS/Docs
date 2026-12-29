<img src="public/kiln-icon-128.png" alt="Kiln app icon" width="72" height="72" align="right" />

# Kiln documentation

Source for the Kiln documentation site — a Fumadocs (Next.js) app with three
documentation sidebar tracks plus a project changelog:

- **User Guide** (`content/docs/user`) — install Kiln, run containers, use
  every workspace feature.
- **Developer Guide** (`content/docs/developers`) — architecture, providers,
  tests, CI, and contribution workflow.
- **Reference** (`content/docs/reference`) — the Rust engine protocol, every
  engine and machine action, state files, environment variables, and
  shortcuts.
- **Project / Changelog** (`/changelog`, data in `src/lib/changelog.ts`) —
  release notes transcribed from Kiln's `CHANGELOG.md` and GitHub releases.

The sidebar has a track dropdown that switches between these tracks and
swaps the sidebar tree to the selected track. The documentation overview lives
at `/docs`.

Kiln itself lives at [ranveersoni98/Kiln](https://github.com/ranveersoni98/Kiln).
This repository (`KlinOSS/Docs`) holds only the documentation site; the edit
links on every page point here.

## Development

Install dependencies and start the dev server:

```bash
bun install
bun run dev
```

Open <http://localhost:3000>.

| Command | Purpose |
| --- | --- |
| `bun run dev` | Next.js dev server |
| `bun run build` | Production build |
| `bun run start` | Serve the production build |
| `bun run types:check` | Generate Next types and run `tsc --noEmit` |
| `bun run lint` | Run oxlint |

## Project layout

| Path | Description |
| --- | --- |
| `content/docs/index.mdx` | Docs overview and track picker |
| `content/docs/{user,developers,reference}/` | Content and `meta.json` per track |
| `src/app/(home)/` | Custom landing page |
| `src/app/(home)/changelog/` | On-site changelog page |
| `src/app/docs/layout.tsx` | Docs shell: per-track page tree projection |
| `src/app/docs/[[...slug]]/` | Docs page renderer (with per-page actions, GitHub edit/last-updated footer, and OG images) |
| `src/app/opengraph-image.tsx` | Custom landing/changelog Open Graph image (Takumi) |
| `src/app/og/docs/[...slug]/route.tsx` | Custom Open Graph images per docs page (Takumi, real Kiln icon) |
| `src/components/kiln-og.tsx` | Kiln-branded Takumi OG template (icon colours, eyebrow pill, title, description) |
| `src/components/open-in-ai.tsx` | "Open in AI" docs action (ChatGPT, Claude, Cursor) |
| `src/app/api/search/route.ts` | Search endpoint |
| `src/app/api/mcp/route.ts` | MCP server for docs search and page reading |
| `src/components/docs-shell.tsx` | Docs layout wrapper, per-track page tree projection |
| `src/components/track-switcher.tsx` | Accessible track dropdown in the docs sidebar |
| `src/components/changelog.tsx` | Timeline renderer with category and status tags |
| `src/components/` | MDX components (cards, steps, tabs, code blocks, logo, …) |
| `src/lib/shared.ts` | Site branding, navigation links, and Git repository config |
| `src/lib/source.ts` | Fumadocs content source (`defineDocs` + `loader` + Lucide icon plugin) |
| `src/lib/tracks.ts` | Track metadata (title, description, URL, icon) |
| `src/lib/changelog.ts` | Changelog entries typed with `@fumadocs/changelog` |
| `public/kiln-icon-*.png` | Real Kiln app icon at every size (rendered from `Kiln.app`) |
| `public/screenshots/` | Real Kiln app screenshots embedded in the User Guide |
| `src/app/icon.png`, `src/app/apple-icon.png` | Favicon and Apple touch icon from the real app icon |
| `src/components/screenshot.tsx` | `Screenshot` MDX component: rounded image with zoom lightbox and caption |
| `src/components/mermaid.tsx` | Client-rendered Mermaid diagrams styled for the ruby theme |

## Branding

The site uses the real Kiln app icon everywhere: the navbar wordmark, the
landing hero badge and footer, the favicon and Apple touch icon, the Open Graph
images, and this README. Regenerate sizes from a fresh 1024px render of
`Kiln.app` into `public/kiln-icon-*.png` (and the two `src/app/` icons) if the
app icon changes.

## Writing docs

- Every page is MDX with `title`, `description`, and a Lucide `icon` name in
  frontmatter. The icon is rendered automatically in the sidebar by
  `lucideIconsPlugin()` in `src/lib/source.ts`.
- Each folder has a `meta.json` that lists its pages in sidebar order. It also
  carries the folder `icon` and separator icons using
  `---[IconName]Section name---`. Add new pages there or they will show up
  after the listed ones. Icon names must exist in the `icons` export of
  `lucide-react`.
- Pages may also import icons from `lucide-react` for use inside MDX content;
  only import icons the page actually renders.
- Document what the code does today. If a feature is planned or limited to one
  provider, say so explicitly.
- Use the registered MDX components (`Cards`, `Card`, `Callout`, `Steps`,
  `Step`, `Tabs`, `Tab`, `Accordions`, `Accordion`, `Screenshot`, `Mermaid`,
  fenced code blocks with a `title`).
- Embed real app screenshots from `public/screenshots/` with the `Screenshot`
  component (required `src`, `alt`, `caption`, `width`, and `height`). Use
  populated screens only — no blank, error, onboarding, or start-runtime
  placeholders.
- Write diagrams as ` ```mermaid ` fenced blocks; `remarkMdxMermaid` converts
  them for the client `Mermaid` component, which follows the page light/dark
  theme.
- When Kiln's `CHANGELOG.md` changes, update the transcribed entries in
  `src/lib/changelog.ts`. Entries are typed with `ChangelogEntry` from
  `@fumadocs/changelog`; the page is rendered locally so builds never depend on
  fetching a private repository.

## Learn more

- [Fumadocs](https://fumadocs.dev)
- [Next.js](https://nextjs.org/docs)

## Features

- **Three root sidebar tracks** with grouped sections (`meta.json` separators)
  and a Lucide icon on every page, section, and folder.
- **Track dropdown** in the docs sidebar (desktop and mobile) that swaps the
  sidebar page tree with the selected track.
- **On-site changelog** at `/changelog` with a timeline, status tags, and
  category badges (Added, Changed, Fixed, Removed, Security).
- **Real Kiln app icon** in the navbar, favicon, Apple touch icon, landing
  page, and Open Graph images.
- **Real app screenshots** in the User Guide with zoom lightbox and captions,
  and **Mermaid diagrams** in architecture and state-file reference pages.
- **Built-in search** at `/api/search`.
- **LLM-friendly docs**: `/llms.txt`, `/llms-full.txt`, and per-page Markdown
  by appending `.md` to any docs URL.
- **MCP server**: `POST /api/mcp` exposes docs search and page reading to AI
  agents (see `src/app/api/mcp/route.ts`).
- **Announcement banner** at the top of every page (dismissible, links to the
  latest GitHub pre-release).
- **Open in AI** action on every docs page: hands the current page URL to
  ChatGPT, Claude, or Cursor; the native View menu also includes Scira AI.
- **Open Graph images**: custom Kiln-branded cards rendered with Takumi and
  the real app icon colours for the landing/changelog
  (`src/app/opengraph-image.tsx`) and every docs page
  (`src/app/og/docs/[...slug]/route.tsx`).
- **Edit on GitHub / View as Markdown** actions on every page, pointing at
  this repository (`KlinOSS/Docs`).

## Dependencies worth knowing about

- `@fumadocs/changelog` provides the `ChangelogEntry` type used by the local
  changelog data and timeline component. Its data is local rather than fetched
  through `@fumadocs/changelog/github` because the Kiln repository is private
  and builds should not depend on network access or a token.
- `@base-ui/react` powers the docs track dropdown, Open in AI, and page option
  popovers.
- `takumi-js` renders the custom Open Graph images (native bindings, kept in
  `serverExternalPackages` in `next.config.mjs`).
- `mermaid` renders the architecture and state-file diagrams on the client.
- `zod` is not imported directly, but it is the schema peer required by
  Fumadocs (`fumadocs-core/source/schema`) at runtime and a dependency of the
  MCP server; keep it installed.
- `react-dom` is the Next.js renderer peer; it is not imported directly in
  application code.
- `fumadocs-typescript` is not used by this site and was removed.

Set `NEXT_PUBLIC_SITE_URL` to the deployed origin (for example
`https://docs.example.com`) so Open Graph image URLs and `metadataBase` are
absolute in production. When unset it falls back to `http://localhost:3000`.

## Maintenance checks

```bash
bun run types:check
bun run lint
bun run build
npx @fumadocs/cli@latest agent
```

The last command inspects the project and prints hints about broken links,
page structure, paragraph length, and features. It can report a false positive
about the GitHub edit URL: the docs page uses `docsGitConfig` (`KlinOSS/Docs`)
rather than the Kiln repository in `gitConfig`.
