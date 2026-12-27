import assert from "node:assert/strict";
import { test } from "node:test";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";
import { build } from "esbuild";

const root = fileURLToPath(new URL("../", import.meta.url));

test("the built package renders on the server with native props and asChild", async () => {
  const temporary = await mkdtemp(join(root, ".test-"));
  try {
    const output = join(temporary, "render.mjs");
    await build({
      stdin: {
        resolveDir: root,
        loader: "jsx",
        contents: `
          import React from "react";
          import { renderToStaticMarkup } from "react-dom/server";
          import { Button, AspectRatio, PostPreview, PostPreviewTitle, PostPreviewExcerpt, Tags, Tag, PostDetailH1, CircularLoader } from "@kyoungah/ui";
          import { Button as LegacyButton } from "@kyoungah/ui/build/components/button";
          export const sameExport = Button === LegacyButton;
          export const html = renderToStaticMarkup(<>
            <Button type="button" data-testid="button">Save</Button>
            <Button asChild><a href="/next">Next</a></Button>
            <AspectRatio className="ratio" style={{ paddingBottom: "75%" }} data-testid="ratio" />
            <PostPreview id="preview"><PostPreviewTitle id="title">Title</PostPreviewTitle><PostPreviewExcerpt id="excerpt">Text</PostPreviewExcerpt></PostPreview>
            <Tags><Tag>Tag</Tag></Tags><PostDetailH1>Heading</PostDetailH1>
            <CircularLoader role="status" aria-label="Loading" />
          </>);
        `,
      },
      outfile: output,
      bundle: true,
      platform: "node",
      format: "esm",
      external: ["react", "react-dom", "react/jsx-runtime"],
      logLevel: "silent",
    });
    const { html, sameExport } = await import(pathToFileURL(output).href);
    assert.equal(sameExport, true);
    assert.match(html, /<button[^>]*data-testid="button"/);
    assert.match(html, /<a[^>]*href="\/next"[^>]*>Next<\/a>/);
    assert.match(html, /class="ratio"[^>]*padding-bottom:75%/);
    assert.match(html, /id="preview"/);
    assert.match(html, /id="title"/);
    assert.match(html, /<p id="excerpt">Text<\/p>/);
    assert.match(html, /role="status" aria-label="Loading"/);
    const css = await readFile(join(temporary, "render.css"), "utf8");
    for (const match of html.matchAll(/class="([^"]+)"/g)) {
      for (const name of match[1].split(" ")) {
        if (name !== "ratio") assert.ok(css.includes(`.${name}`), `Missing CSS for ${name}`);
      }
    }
  } finally {
    await rm(temporary, { recursive: true, force: true });
  }
});

test("CSS can be bundled separately and client module boundaries survive the build", async () => {
  const result = await build({
    entryPoints: [join(root, "build/styles/index.css")],
    bundle: true,
    write: false,
    logLevel: "silent",
  });
  const css = result.outputFiles[0].text;
  assert.match(css, /--color-primary-500:\s*#2EB2FF/i);
  assert.match(css, /--color-action-primary-text:/);
  assert.ok(!css.includes("@import"));
  for (const path of ["button/index.js", "aspect-ratio/index.js", "tags/index.js", "post-detail/slotted.js"]) {
    assert.match(await readFile(join(root, "build/components", path), "utf8"), /^"use client";/);
  }
  assert.doesNotMatch(await readFile(join(root, "build/components/post-detail/index.js"), "utf8"), /^"use client";/);
});

test("semantic text and background pairs meet 4.5:1 in both themes", async () => {
  const palette = await readFile(join(root, "src/styles/color-palette.css"), "utf8");
  const tokens = await readFile(join(root, "src/styles/tokens.css"), "utf8");
  const declarations = (source) => Object.fromEntries([...source.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]));
  const [light, dark] = tokens.split(':root[data-theme="dark"]');
  const luminance = (hex) => {
    const channels = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map((n) => n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4);
    return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
  };
  for (const theme of [light, light + dark]) {
    const values = { ...declarations(palette), ...declarations(theme) };
    const resolve = (name, seen = new Set()) => {
      assert.ok(!seen.has(name), `Circular token ${name}`);
      seen.add(name);
      const value = values[name];
      assert.ok(value, `Missing token ${name}`);
      const reference = value.match(/^var\((--[\w-]+)\)$/);
      return reference ? resolve(reference[1], seen) : value;
    };
    const pairs = [
      ["text-primary", "bg-page"], ["text-secondary", "bg-page"], ["text-muted", "bg-page"],
      ["text-link", "bg-page"], ["action-primary-text", "action-primary-bg"],
      ["action-primary-text", "action-primary-hover"], ["action-primary-text", "action-primary-active"],
      ["action-strong-text", "action-strong-bg"],
      ...["info", "success", "warning", "danger"].map((status) => [`${status}-text`, `${status}-bg`]),
    ];
    for (const [foreground, background] of pairs) {
      const a = luminance(resolve(`--color-${foreground}`));
      const b = luminance(resolve(`--color-${background}`));
      const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
      assert.ok(ratio >= 4.5, `${foreground} on ${background}: ${ratio.toFixed(2)}:1`);
    }
  }
});
