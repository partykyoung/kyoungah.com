type Node = {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: Node[];
};

// Split image paragraphs at their actual parent so surrounding text and nested lists survive.
function rehypeImageFigures() {
  return function transform(parent: Node) {
    if (!parent.children) return;

    parent.children = parent.children.flatMap((node) => {
      transform(node);
      if (
        node.tagName !== "p" ||
        !node.children?.some((child) => child.tagName === "img")
      ) {
        return [node];
      }

      const blocks: Node[] = [];
      let text: Node[] = [];
      const flushText = () => {
        if (
          text.some((child) => child.type !== "text" || child.value?.trim())
        ) {
          blocks.push({ ...node, children: text });
        }
        text = [];
      };

      for (const child of node.children) {
        if (child.tagName !== "img") {
          text.push(child);
          continue;
        }

        flushText();
        const alt = child.properties?.alt;
        const children = [child];
        if (typeof alt === "string" && alt.trim()) {
          children.push({
            type: "element",
            tagName: "figcaption",
            children: [{ type: "text", value: alt }],
          });
        }
        blocks.push({
          type: "element",
          tagName: "figure",
          properties: { className: ["rehype-figure"] },
          children,
        });
      }
      flushText();
      return blocks;
    });
  };
}

export { rehypeImageFigures };
