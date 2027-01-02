import { globalStyle, style } from "@vanilla-extract/css";

export const article = style({
  minWidth: 0,
  maxWidth: "100%",
  paddingBottom: "3rem",
});

export const content = style({
  minWidth: 0,
  maxWidth: "100%",
});

globalStyle(`${content} > :first-child`, { marginTop: 0 });
globalStyle(`${content} > :last-child`, { marginBottom: 0 });
globalStyle(
  `${content} :is(h1, h2, h3, h4, h5, h6, p, li, figcaption, blockquote)`,
  {
    overflowWrap: "anywhere",
  },
);
globalStyle(`${content} :is(h1, h2, h3, h4, h5, h6)`, {
  scrollMarginTop: "2rem",
});

globalStyle(`${content} a`, {
  fontSize: "inherit",
  lineHeight: "inherit",
  fontWeight: "inherit",
  color: "var(--color-text-link)",
  textDecoration: "underline",
  textUnderlineOffset: "0.2em",
  overflowWrap: "anywhere",
});
globalStyle(`${content} a:focus-visible`, {
  outline: "2px solid var(--color-primary)",
  outlineOffset: "4px",
  borderRadius: "2px",
});

globalStyle(`${content} strong`, { fontWeight: "var(--font-weight-bold)" });
globalStyle(`${content} em`, { fontStyle: "italic" });
globalStyle(`${content} del`, { textDecoration: "line-through" });
globalStyle(`${content} :not(pre) > code`, {
  fontFamily: "var(--font-family-mono)",
  fontSize: "var(--font-size-code)",
  padding: "0.1em 0.3em",
  borderRadius: "4px",
  backgroundColor: "var(--color-bg-subtle)",
  border: "1px solid var(--color-border-default)",
  overflowWrap: "anywhere",
  boxDecorationBreak: "clone",
  WebkitBoxDecorationBreak: "clone",
});

globalStyle(`${content} :is(.expressive-code, .expressive-code .frame, pre)`, {
  minWidth: 0,
  maxWidth: "100%",
});
globalStyle(`${content} pre`, {
  overflowX: "auto",
  overscrollBehaviorX: "contain",
});

globalStyle(`${content} blockquote`, {
  margin: "1.5rem 0",
  padding: "0.25rem 1.25rem",
  borderInlineStart: "3px solid var(--color-primary)",
  backgroundColor: "var(--color-bg-subtle)",
  color: "var(--color-text-secondary)",
});
globalStyle(`${content} blockquote > :first-child`, { marginTop: 0 });
globalStyle(`${content} blockquote > :last-child`, { marginBottom: 0 });
globalStyle(`${content} li > :first-child`, { marginTop: 0 });
globalStyle(`${content} li > :last-child`, { marginBottom: 0 });
globalStyle(`${content} hr`, {
  border: 0,
  borderTop: "1px solid var(--color-border-default)",
  margin: "2.5rem 0",
});
