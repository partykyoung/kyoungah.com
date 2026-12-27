"use client";

import type * as React from "react";
import { Slot } from "@radix-ui/react-slot";

interface AspectRatioProps extends React.ComponentPropsWithRef<"div"> {
  asChild?: boolean;
  /** Height as a percentage of the width; retained for compatibility. */
  ratio?: number;
}

function AspectRatio({ asChild, className, ratio = 100, style, ...props }: AspectRatioProps) {
  const Comp = asChild ? Slot : "div";
  return (
    <Comp
      className={className}
      style={{ position: "relative", width: "100%", paddingBottom: `${ratio}%`, ...style }}
      {...props}
    />
  );
}

export type { AspectRatioProps };
export { AspectRatio };
