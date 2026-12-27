"use client";

import type * as React from "react";
import clsx from "clsx";
import { Slot } from "@radix-ui/react-slot";
import styles from "./post-detail.module.css";

// ----------- link ----------- //

interface PostDetailLinkProps<T extends HTMLAnchorElement = HTMLAnchorElement> extends React.AnchorHTMLAttributes<T>, React.RefAttributes<T> {
  asChild?: boolean;
}

function PostDetailLink<T extends HTMLAnchorElement = HTMLAnchorElement>({
  asChild,
  className,
  ...props
}: PostDetailLinkProps<T>) {
  const Comp = asChild ? Slot : "a";

  return <Comp className={clsx(styles.link, className)} {...props} />;
}

// ----------- img ----------- //

interface PostDetailImgProps<T extends HTMLImageElement = HTMLImageElement> extends React.ImgHTMLAttributes<T>, React.RefAttributes<T> {
  asChild?: boolean;
}

function PostDetailImg<T extends HTMLImageElement = HTMLImageElement>({
  asChild,
  className,
  ...props
}: PostDetailImgProps<T>) {
  const Comp = asChild ? Slot : "img";
  return <Comp className={clsx(styles.img, className)} {...props} />;
}


export { PostDetailLink, PostDetailImg };
export type { PostDetailLinkProps, PostDetailImgProps };
