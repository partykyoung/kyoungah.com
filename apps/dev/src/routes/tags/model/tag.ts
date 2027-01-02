function getTagName(label: string): string {
  return label.replace(/ \(\d+\)$/, "");
}

function getTagSlug(name: string): string {
  return name.toLowerCase();
}

function getTagHref(name: string): string {
  return `/tags/${encodeURIComponent(getTagSlug(name))}`;
}

export { getTagName, getTagSlug, getTagHref };
