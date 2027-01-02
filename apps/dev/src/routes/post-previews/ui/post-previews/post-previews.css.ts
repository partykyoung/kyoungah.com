import { style } from "@vanilla-extract/css";

export const root = style({
  width: "100%",
  padding: "76px 0",
});

export const heading = style({ marginBottom: "40px" });
export const title = style({
  fontSize: "var(--font-size-h1)",
  lineHeight: "var(--line-height-h1)",
  fontWeight: "var(--font-weight-bold)",
  marginTop: "16px",
  overflowWrap: "anywhere",
});
export const backLink = style({
  color: "var(--color-text-link)",
  selectors: {
    "&:focus-visible": {
      outline: "2px solid var(--color-primary)",
      outlineOffset: "4px",
    },
  },
});

export const postPreview = style({
  paddingBottom: "24px",
  borderBottom: "1px solid rgba(var(--grey100-rgb), 0.5)",
  listStyle: "none",

  selectors: {
    "&:not(:last-of-type)": {
      marginBottom: "24px",
    },
  },
});
