import type * as React from "react";
import clsx from "clsx";

import styles from "./post-detail.module.css";


// ----------- h1 ----------- //
interface PostDetailH1Props extends React.ComponentPropsWithRef<"h1"> {}

function PostDetailH1({ className, ...props }: PostDetailH1Props) {
  return <h1 className={clsx(styles.h1, className)} {...props} />;
}

// ----------- h2 ----------- //

interface PostDetailH2Props extends React.ComponentPropsWithRef<"h1"> {}

function PostDetailH2({ className, ...props }: PostDetailH2Props) {
  return <h2 className={clsx(styles.h2, className)} {...props} />;
}

// ----------- h3 ----------- //

interface PostDetailH3Props extends React.ComponentPropsWithRef<"h1"> {}

function PostDetailH3({ className, ...props }: PostDetailH3Props) {
  return <h3 className={clsx(styles.h3, className)} {...props} />;
}

// ----------- h4 ----------- //

interface PostDetailH4Props extends React.ComponentPropsWithRef<"h1"> {}

function PostDetailH4({ className, ...props }: PostDetailH4Props) {
  return <h4 className={clsx(styles.h4, className)} {...props} />;
}

// ----------- h5 ----------- //

interface PostDetailH5Props extends React.ComponentPropsWithRef<"h1"> {}

function PostDetailH5({ className, ...props }: PostDetailH5Props) {
  return <h5 className={clsx(styles.h5, className)} {...props} />;
}

// ----------- h6 ----------- //

interface PostDetailH6Props extends React.ComponentPropsWithRef<"h1"> {}

function PostDetailH6({ className, ...props }: PostDetailH6Props) {
  return <h6 className={clsx(styles.h6, className)} {...props} />;
}

// ----------- p ----------- //

interface PostDetailPProps extends React.ComponentPropsWithRef<"p"> {}

function PostDetailP({ className, ...props }: PostDetailPProps) {
  return <p className={clsx(styles.p, className)} {...props} />;
}
// ----------- ul ----------- //

interface PostDetailUlProps extends React.ComponentPropsWithRef<"ul"> {}

function PostDetailUl({ className, ...props }: PostDetailUlProps) {
  return <ul className={clsx(styles.ul, className)} {...props} />;
}

// ----------- ol ----------- //

interface PostDetailOlProps extends React.ComponentPropsWithRef<"ol"> {}

function PostDetailOl({ className, ...props }: PostDetailOlProps) {
  return <ol className={clsx(styles.ol, className)} {...props} />;
}

// ----------- li ----------- //

interface PostDetailLiProps extends React.ComponentPropsWithRef<"li"> {}

function PostDetailLi({ className, ...props }: PostDetailLiProps) {
  return <li className={clsx(styles.li, className)} {...props} />;
}

// ----------- figure ----------- //

interface PostDetailFigureProps extends React.ComponentPropsWithRef<"figure"> {}

function PostDetailFigure({ className, ...props }: PostDetailFigureProps) {
  return <figure className={clsx(styles.figure, className)} {...props} />;
}

// ----------- figcaption ----------- //

interface PostDetailFigCaptionProps extends React.ComponentPropsWithRef<"figcaption"> {}

function PostDetailFigCaption({
  className,
  ...props
}: PostDetailFigCaptionProps) {
  return <figcaption className={clsx(styles.caption, className)} {...props} />;
}

// ----------- span ----------- //

interface PostDetailSpanProps extends React.ComponentPropsWithRef<"span"> {}

function PostDetailSpan({ className, ...props }: PostDetailSpanProps) {
  return <span className={clsx(styles.span, className)} {...props} />;
}

export {
  type PostDetailH1Props,
  type PostDetailH2Props,
  type PostDetailH3Props,
  type PostDetailH4Props,
  type PostDetailH5Props,
  type PostDetailH6Props,
  type PostDetailPProps,
  type PostDetailUlProps,
  type PostDetailOlProps,
  type PostDetailLiProps,
  type PostDetailFigureProps,
  type PostDetailFigCaptionProps,
  type PostDetailSpanProps,
  PostDetailH1,
  PostDetailH2,
  PostDetailH3,
  PostDetailH4,
  PostDetailH5,
  PostDetailH6,
  PostDetailP,
  PostDetailUl,
  PostDetailOl,
  PostDetailLi,
  PostDetailFigure,
  PostDetailFigCaption,
  PostDetailSpan,
};

export { PostDetailLink, PostDetailImg } from "./slotted.js";
export type { PostDetailLinkProps, PostDetailImgProps } from "./slotted.js";
