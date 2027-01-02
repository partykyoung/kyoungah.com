"use client";

import React from "react";
import type { ImageProps } from "next/image";
import NextLink from "next/link";
import clsx from "clsx";
import * as PostDetail from "@kyoungah/ui/build/components/post-detail";
import { ClientImage } from "./client-image";

import * as styles from "./post-detail-elements.css";

function H1(props: PostDetail.PostDetailH1Props) {
  return <PostDetail.PostDetailH1 {...props} />;
}

function H2(props: PostDetail.PostDetailH2Props) {
  return <PostDetail.PostDetailH2 {...props} />;
}

function H3(props: PostDetail.PostDetailH3Props) {
  return <PostDetail.PostDetailH3 {...props} />;
}

function H4(props: PostDetail.PostDetailH4Props) {
  return <PostDetail.PostDetailH4 {...props} />;
}

function H5(props: PostDetail.PostDetailH5Props) {
  return <PostDetail.PostDetailH5 {...props} />;
}

function H6(props: PostDetail.PostDetailH6Props) {
  return <PostDetail.PostDetailH6 {...props} />;
}

function P(props: PostDetail.PostDetailPProps) {
  return <PostDetail.PostDetailP {...props} />;
}

function Ul(props: PostDetail.PostDetailUlProps) {
  return <PostDetail.PostDetailUl {...props} />;
}

function Ol(props: PostDetail.PostDetailOlProps) {
  return <PostDetail.PostDetailOl {...props} />;
}

function Li(props: PostDetail.PostDetailLiProps) {
  return <PostDetail.PostDetailLi {...props} />;
}

function Link({
  href,
  className,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  if (!href || /^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(href)) {
    return (
      <PostDetail.PostDetailLink href={href} className={className} {...props} />
    );
  }

  return (
    <PostDetail.PostDetailLink asChild className={className}>
      <NextLink href={href} {...props} />
    </PostDetail.PostDetailLink>
  );
}

function Img({ className, ...props }: Omit<ImageProps, "fill">) {
  return (
    <PostDetail.PostDetailImg asChild className={className}>
      <ClientImage {...props} />
    </PostDetail.PostDetailImg>
  );
}

function Figure({ className, ...props }: PostDetail.PostDetailFigureProps) {
  return <PostDetail.PostDetailFigure className={clsx(className)} {...props} />;
}

function FigureCaption({
  className,
  ...props
}: PostDetail.PostDetailFigCaptionProps) {
  return (
    <PostDetail.PostDetailFigCaption className={clsx(className)} {...props} />
  );
}

function Div({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={clsx(styles.div, className)} {...props} />;
}

export {
  H1,
  H2,
  H3,
  H4,
  H5,
  H6,
  P,
  Ul,
  Ol,
  Li,
  Link,
  Img,
  Div,
  Figure,
  FigureCaption,
};
