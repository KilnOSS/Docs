import { source } from '@/lib/source';
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  EditOnGitHub,
  MarkdownCopyButton,
  ViewOptionsPopover,
} from 'fumadocs-ui/layouts/docs/page';
import { notFound } from 'next/navigation';
import { getMDXComponents } from '@/components/mdx';
import { OpenInAI } from '@/components/open-in-ai';
import type { Metadata } from 'next';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import { docsGitConfig, getPageImageUrl } from '@/lib/shared';

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'medium',
  timeZone: 'UTC',
});

export default async function Page(props: PageProps<'/docs/[[...slug]]'>) {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  const { body: MDX, toc } = await page.data.load();
  const markdownUrl = `${page.url}.md`;
  const contentPath = `content/docs/${encodeURI(page.path)}`;
  const githubUrl = `https://github.com/${docsGitConfig.user}/${docsGitConfig.repo}/blob/${docsGitConfig.branch}/${contentPath}`;
  const historyUrl = `https://github.com/${docsGitConfig.user}/${docsGitConfig.repo}/commits/${docsGitConfig.branch}/${contentPath}`;

  return (
    <DocsPage
      toc={toc}
      full={page.data.full}
      footer={{ enabled: false }}
      tableOfContent={{ style: 'clerk' }}
      tableOfContentPopover={{ style: 'clerk' }}
    >
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription className="mb-0">{page.data.description}</DocsDescription>
      <div className="flex flex-row flex-wrap gap-2 items-center border-b pb-6">
        <MarkdownCopyButton markdownUrl={markdownUrl} />
        <OpenInAI />
        <ViewOptionsPopover markdownUrl={markdownUrl} githubUrl={githubUrl} />
      </div>
      <DocsBody>
        <MDX
          components={getMDXComponents({
            // this allows you to link to other pages with relative file paths
            a: createRelativeLink(source, page),
          })}
        />
      </DocsBody>
      <footer className="mt-10 flex flex-wrap items-center gap-3 border-t pt-6 text-sm text-fd-muted-foreground">
        {page.data.lastModified && (
          <p>
            Last updated on{' '}
            <a
              href={historyUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="underline decoration-fd-border underline-offset-4 transition-colors hover:text-fd-accent-foreground"
            >
              <time dateTime={page.data.lastModified.toISOString()}>
                {dateFormatter.format(page.data.lastModified)}
              </time>
            </a>
          </p>
        )}
        <EditOnGitHub href={githubUrl} className="ms-auto" />
      </footer>
    </DocsPage>
  );
}

export async function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata(props: PageProps<'/docs/[[...slug]]'>): Promise<Metadata> {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  return {
    title: page.data.title,
    description: page.data.description,
    openGraph: {
      images: getPageImageUrl(page).url,
    },
  };
}
