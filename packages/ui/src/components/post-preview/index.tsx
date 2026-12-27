import type * as React from "react";
import clsx from "clsx";
import { AspectRatio } from "../aspect-ratio/index.js";
import styles from "./post-preview.module.css";

function PostPreview({ children, className, ...props }: React.ComponentPropsWithRef<"div">) {
  return <div className={clsx(styles.root, className)} {...props}>{children}</div>;
}

function PostPreviewTitle({ children, className, ...props }: React.ComponentPropsWithRef<"h2">) {
  return <h2 className={clsx(styles.title, className)} {...props}>{children}</h2>;
}

function PostPreviewThumbnail({ className, ...props }: React.ComponentPropsWithRef<"img">) {
  return (
    <AspectRatio ratio={1}>
      <img className={clsx(className)} {...props} />
    </AspectRatio>
  );
}

function PostPreviewDate({ className, children, ...props }: React.ComponentPropsWithRef<"span">) {
  return <span className={clsx(styles.date, className)} {...props}>{children}</span>;
}

function PostPreviewExcerpt({ children, ...props }: React.ComponentPropsWithRef<"p">) {
  return <p {...props}>{children}</p>;
}

export {
  PostPreview, PostPreviewTitle, PostPreviewThumbnail, PostPreviewDate, PostPreviewExcerpt,
};
