import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'Kiln';
export const appDescription =
  'A native macOS container workspace: a SwiftUI desktop shell over a Rust engine, with Apple Container as the default runtime and an isolated Docker VM as a second provider.';

export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';

/** The Kiln repository: linked from the navbar, footer, and docs. */
export const gitConfig = {
  user: 'ranveersoni98',
  repo: 'Kiln',
  branch: 'main',
};

/** The documentation repository this site is built from (Edit on GitHub links). */
export const docsGitConfig = {
  user: 'KlinOSS',
  repo: 'Docs',
  branch: 'main',
};

/** Public site URL, used for metadataBase and absolute Open Graph URLs. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

const kilnGithub = `https://github.com/${gitConfig.user}/${gitConfig.repo}`;
const kilnBlob = `${kilnGithub}/blob/${gitConfig.branch}`;

export const links = {
  github: kilnGithub,
  releases: `${kilnGithub}/releases`,
  issues: `${kilnGithub}/issues`,
  issueTemplates: `${kilnGithub}/issues/new/choose`,
  ci: `${kilnGithub}/actions/workflows/ci.yml`,
  license: `${kilnBlob}/LICENSE`,
  /** On-site changelog, rendered from the repository's CHANGELOG.md. */
  changelog: '/changelog',
  /** The source CHANGELOG.md in the Kiln repository. */
  changelogFile: `${kilnBlob}/CHANGELOG.md`,
  security: `${kilnBlob}/SECURITY.md`,
  contributing: `${kilnBlob}/CONTRIBUTING.md`,
  docsRepo: `https://github.com/${docsGitConfig.user}/${docsGitConfig.repo}`,
  appleContainer: 'https://github.com/apple/container',
  dockerDocs: 'https://docs.docker.com/',
  dockerComposeDocs: 'https://docs.docker.com/compose/',
  dockerfileReference: 'https://docs.docker.com/reference/dockerfile/',
  orbstack: 'https://orbstack.dev/',
  qemu: 'https://www.qemu.org/',
  k3s: 'https://k3s.io/',
  ubuntuCloudImages: 'https://cloud-images.ubuntu.com/noble/current/',
} as const;

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];

  return { segments, url: getImageUrl(segments, page.locale) };
}
