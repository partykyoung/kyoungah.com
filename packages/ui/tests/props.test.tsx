import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { AspectRatio } from "../src/components/aspect-ratio";
import { Button } from "../src/components/button";
import { CircularLoader } from "../src/components/circular-loader";
import * as PostDetail from "../src/components/post-detail";
import {
  PostPreview,
  PostPreviewTitle,
  PostPreviewThumbnail,
  PostPreviewDate,
  PostPreviewExcerpt,
} from "../src/components/post-preview";
import { Tag, Tags } from "../src/components/tags";

const components: [string, React.ElementType, string][] = [
  ["AspectRatio", AspectRatio, "div"],
  ["Button", Button, "button"],
  ["CircularLoader", CircularLoader, "span"],
  ["PostPreview", PostPreview, "div"],
  ["PostPreviewTitle", PostPreviewTitle, "h2"],
  ["PostPreviewThumbnail", PostPreviewThumbnail, "img"],
  ["PostPreviewDate", PostPreviewDate, "span"],
  ["PostPreviewExcerpt", PostPreviewExcerpt, "p"],
  ["Tag", Tag, "span"],
  ["Tags", Tags, "div"],
  ["PostDetailH1", PostDetail.PostDetailH1, "h1"],
  ["PostDetailH2", PostDetail.PostDetailH2, "h2"],
  ["PostDetailH3", PostDetail.PostDetailH3, "h3"],
  ["PostDetailH4", PostDetail.PostDetailH4, "h4"],
  ["PostDetailH5", PostDetail.PostDetailH5, "h5"],
  ["PostDetailH6", PostDetail.PostDetailH6, "h6"],
  ["PostDetailP", PostDetail.PostDetailP, "p"],
  ["PostDetailUl", PostDetail.PostDetailUl, "ul"],
  ["PostDetailOl", PostDetail.PostDetailOl, "ol"],
  ["PostDetailLi", PostDetail.PostDetailLi, "li"],
  ["PostDetailLink", PostDetail.PostDetailLink, "a"],
  ["PostDetailImg", PostDetail.PostDetailImg, "img"],
  ["PostDetailFigure", PostDetail.PostDetailFigure, "figure"],
  ["PostDetailFigCaption", PostDetail.PostDetailFigCaption, "figcaption"],
  ["PostDetailSpan", PostDetail.PostDetailSpan, "span"],
];

function openingTag(markup: string, tag: string): string {
  const match = markup.match(new RegExp(`<${tag}\\b[^>]*>`));
  expect(match, `Expected a ${tag} element in ${markup}`).not.toBeNull();
  return match![0];
}

describe("consumer DOM props", () => {
  it.each(components)(
    "%s forwards styles, classes and attributes to %s",
    (_name, Component, tag) => {
      const baseline = openingTag(renderToStaticMarkup(<Component />), tag);
      const markup = renderToStaticMarkup(
        <Component
          id="consumer-id"
          className="consumer-class"
          style={{ marginTop: 12 }}
          title="Consumer title"
          aria-label="Consumer label"
          data-consumer="custom"
        />,
      );
      const element = openingTag(markup, tag);

      expect(element).toContain('id="consumer-id"');
      expect(element).toContain("consumer-class");
      expect(element).toContain("margin-top:12px");
      expect(element).toContain('title="Consumer title"');
      expect(element).toContain('aria-label="Consumer label"');
      expect(element).toContain('data-consumer="custom"');

      const baseClasses =
        baseline.match(/class="([^"]*)"/)?.[1].split(/\s+/) ?? [];
      for (const baseClass of baseClasses) {
        expect(element).toContain(baseClass);
      }
    },
  );

  it("keeps native button and anchor attributes", () => {
    expect(
      renderToStaticMarkup(<Button type="submit" disabled form="editor" />),
    ).toContain('type="submit" disabled="" form="editor"');
    expect(
      renderToStaticMarkup(
        <PostDetail.PostDetailLink
          href="/posts"
          target="_blank"
          rel="noreferrer"
        />,
      ),
    ).toContain('href="/posts" target="_blank" rel="noreferrer"');
  });
});

describe("inline style overrides", () => {
  it("keeps the existing percentage ratio and lets the consumer override defaults", () => {
    const defaults = renderToStaticMarkup(<AspectRatio ratio={56.25} />);
    expect(defaults).toContain(
      "position:relative;width:100%;padding-bottom:56.25%",
    );

    const custom = renderToStaticMarkup(
      <AspectRatio
        ratio={56.25}
        style={{ width: "80%", paddingBottom: "40%", backgroundColor: "red" }}
      />,
    );
    expect(custom).toContain(
      "position:relative;width:80%;padding-bottom:40%;background-color:red",
    );
  });

  it("merges loader size and thickness with the consumer's styles", () => {
    const markup = renderToStaticMarkup(
      <CircularLoader
        size={32}
        thickness={2}
        style={{ width: 48, color: "red" }}
      />,
    );
    expect(markup).toContain(
      "border-width:2px;width:48px;height:32px;color:red",
    );
  });

  it("allows thumbnail image and wrapper props to be set independently", () => {
    const markup = renderToStaticMarkup(
      <PostPreviewThumbnail
        src="/thumbnail.png"
        alt="Thumbnail"
        className="image-class"
        style={{ objectFit: "cover" }}
        wrapperProps={{
          id: "frame",
          className: "frame-class",
          ratio: 56.25,
          style: { borderRadius: 8 },
          "aria-label": "Image frame",
        }}
      />,
    );
    const wrapper = openingTag(markup, "div");
    const image = openingTag(markup, "img");
    expect(wrapper).toContain('id="frame"');
    expect(wrapper).toContain('class="frame-class"');
    expect(wrapper).toContain("padding-bottom:56.25%;border-radius:8px");
    expect(wrapper).toContain('aria-label="Image frame"');
    expect(image).toContain('class="image-class"');
    expect(image).toContain("object-fit:cover");
    expect(image).toContain('alt="Thumbnail"');
    expect(image).not.toContain("wrapperProps");
  });
});

const slottedComponents: [string, React.ElementType][] = [
  ["AspectRatio", AspectRatio],
  ["Button", Button],
  ["Tag", Tag],
  ["Tags", Tags],
  ["PostDetailLink", PostDetail.PostDetailLink],
  ["PostDetailImg", PostDetail.PostDetailImg],
];

describe("asChild composition", () => {
  it.each(slottedComponents)(
    "%s merges props onto the child without an extra wrapper",
    (_name, Component) => {
      const markup = renderToStaticMarkup(
        <Component
          asChild
          className="parent-class"
          style={{ color: "red", marginTop: 8 }}
          title="Shared title"
          data-parent="parent"
        >
          <a
            href="/posts"
            className="child-class"
            style={{ color: "blue" }}
            data-child="child"
          >
            Posts
          </a>
        </Component>,
      );
      expect(markup).toMatch(/^<a\b[^>]*>Posts<\/a>$/);
      expect(markup).toContain("parent-class child-class");
      expect(markup).toContain("color:blue");
      expect(markup).toContain("margin-top:8px");
      expect(markup).toContain('title="Shared title"');
      expect(markup).toContain('data-parent="parent"');
      expect(markup).toContain('data-child="child"');
      expect(markup).toContain('href="/posts"');
    },
  );
});
