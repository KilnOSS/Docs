import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';
import { Accordion, Accordions } from '@/components/accordion';
import { Step, Steps } from '@/components/steps';
import { Tab, Tabs } from '@/components/tabs';
import { CodeBlock } from '@/components/codeblock';
import { InlineTOC } from '@/components/inline-toc';
import { TypeTable } from '@/components/type-table';
import { ImageZoom } from '@/components/image-zoom';
import { Mermaid } from '@/components/mermaid';
import { Screenshot } from '@/components/screenshot';

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    Accordion,
    Accordions,
    Step,
    Steps,
    Tab,
    Tabs,
    CodeBlock,
    InlineTOC,
    TypeTable,
    ImageZoom,
    Mermaid,
    Screenshot,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
