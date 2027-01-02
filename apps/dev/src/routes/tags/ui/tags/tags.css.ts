import { style } from "@vanilla-extract/css";

export const root = style({
  width: "100%",
  padding: "76px 0",
});

export const tagLink = style({
  selectors: {
    "&:hover": { textDecoration: "underline" },
    "&:focus-visible": {
      outline: "2px solid var(--color-primary)",
      outlineOffset: "4px",
    },
  },
});
