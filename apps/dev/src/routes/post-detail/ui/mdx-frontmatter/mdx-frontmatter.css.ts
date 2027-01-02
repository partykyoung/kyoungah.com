import { style } from "@vanilla-extract/css";

export const root = style({
  paddingTop: "3rem",
  paddingBottom: "2rem",

  "@media": {
    "screen and (min-width: 992px)": {
      paddingTop: "6rem",
      paddingBottom: "2.5rem",
    },
  },
});

export const title = style({
  marginTop: 0,
  marginBottom: "1.5rem",
  overflowWrap: "anywhere",
});

export const date = style({
  fontSize: "var(--font-size-body-sm)",
  color: "var(--color-text-muted)",
});

export const tags = style({
  marginTop: "1rem",
  listStyle: "none",
});

export const tag = style({
  fontWeight: "var(--font-weight-light)",
  selectors: {
    "&:hover": { textDecoration: "underline" },
    "&:focus-visible": {
      outline: "2px solid var(--color-primary)",
      outlineOffset: "4px",
    },
  },
});
