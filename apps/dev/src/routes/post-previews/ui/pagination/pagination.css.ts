import { style } from "@vanilla-extract/css";

export const root = style({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "center",
  gap: "8px",
  paddingTop: "32px",
});

export const pages = style({
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: "4px",
  listStyle: "none",
});

const item = style({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  minWidth: "44px",
  minHeight: "44px",
  padding: "8px 12px",
  borderRadius: "6px",
  fontSize: "var(--font-size-label)",
});

export const link = style([
  item,
  {
    color: "var(--color-text-link)",
    selectors: {
      "&:hover": { backgroundColor: "var(--color-bg-subtle)" },
      "&:focus-visible": {
        outline: "2px solid var(--color-primary)",
        outlineOffset: "2px",
      },
    },
  },
]);

export const current = style([
  item,
  {
    color: "var(--color-action-primary-text)",
    backgroundColor: "var(--color-action-primary-bg)",
    fontWeight: "var(--font-weight-semibold)",
  },
]);

export const disabled = style([item, { color: "var(--color-text-muted)" }]);
