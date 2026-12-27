"use client";

import type * as React from "react";
import clsx from "clsx";
import { Slot } from "@radix-ui/react-slot";
import styles from "./button.module.css";

interface ButtonProps extends React.ComponentPropsWithRef<"button"> {
  asChild?: boolean;
}

function Button({ asChild = false, children, className, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp className={clsx(styles.root, className)} {...props}>
      {children}
    </Comp>
  );
}

export type { ButtonProps };
export { Button };
