import fs from "fs";
import matter from "gray-matter";
import { compile } from "@mdx-js/mdx";
import { rehypeImageFigures } from "./rehype-image-figures";

import { pluginCollapsibleSections } from "@expressive-code/plugin-collapsible-sections";
import { pluginLineNumbers } from "@expressive-code/plugin-line-numbers";
import rehypeExpressiveCode from "rehype-expressive-code";

const cwd = process.cwd();

const rehypeExpressiveCodeOptions = {
  themes: ["one-light"],
  plugins: [pluginCollapsibleSections(), pluginLineNumbers()],
  styleOverrides: {
    codeFontFamily: "var(--font-family-mono)",
    codeFontSize: "0.875rem",
    codeLineHeight: "1.65",
    codePaddingInline: "1rem",
  },
};

async function getPostDetail(slug: string): Promise<{
  frontmatter: {
    [key: string]: string | string[];
  };
  code: {
    value: string;
  };
}> {
  const source = fs.readFileSync(`${cwd}/posts/${decodeURI(slug)}.md`, {
    encoding: "utf-8",
  });
  const { data, content } = matter(source);
  const code = await compile(content, {
    outputFormat: "function-body",
    remarkPlugins: [],
    rehypePlugins: [
      [rehypeExpressiveCode, rehypeExpressiveCodeOptions],
      rehypeImageFigures,
    ],
  });

  return {
    frontmatter: data,
    code: code as { value: string },
  };
}

export { getPostDetail };
