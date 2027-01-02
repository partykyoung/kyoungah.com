import React from "react";
import clsx from "clsx";
import { AspectRatio, type AspectRatioProps } from "../aspect-ratio";

import styles from "./post-preview.module.css";

function PostPreview({
  children,
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={clsx(styles.root, className)} {...props}>
      {children}
    </div>
  );
}

function PostPreviewTitle({
  children,
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h2 className={clsx(styles.title, className)} {...props}>
      {children}
    </h2>
  );
}

interface PostPreviewThumbnailProps
  extends React.ImgHTMLAttributes<HTMLImageElement> {
  wrapperProps?: Omit<AspectRatioProps, "asChild" | "children">;
}

function PostPreviewThumbnail({
  className,
  wrapperProps,
  ...props
}: PostPreviewThumbnailProps) {
  return (
    <AspectRatio ratio={1} {...wrapperProps}>
      <img className={clsx(className)} {...props} />
    </AspectRatio>
  );
}

function PostPreviewDate({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span className={clsx(styles.date, className)} {...props}>
      {children}
    </span>
  );
}

function PostPreviewExcerpt({
  children,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p {...props}>{children}</p>;
}

export type { PostPreviewThumbnailProps };
export {
  PostPreview,
  PostPreviewTitle,
  PostPreviewThumbnail,
  PostPreviewDate,
  PostPreviewExcerpt,
};
