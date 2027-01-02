"use client";

import dayjs from "dayjs";
import Link from "next/link";
import { getTagHref } from "@/routes/tags/model/tag";

import { Tags, Tag } from "@kyoungah/ui/build/components/tags";

import { H1 } from "../post-detail-elements";

import * as styles from "./mdx-frontmatter.css";

type Props = {
  title: string;
  date: string;
  tags: string[];
};

function MdxFrontMatter({ title, date, tags = [] }: Props) {
  return (
    <header className={styles.root}>
      <H1 className={styles.title}>{title}</H1>
      <time dateTime={dayjs(date).format("YYYY-MM-DD")} className={styles.date}>
        {dayjs(date).format("YYYY.MM.DD")}
      </time>
      <Tags asChild className={styles.tags}>
        <ul>
          {tags.map((tag) => (
            <li key={tag}>
              <Tag asChild className={styles.tag}>
                <Link href={getTagHref(tag)}>{tag}</Link>
              </Tag>
            </li>
          ))}
        </ul>
      </Tags>
    </header>
  );
}

export { MdxFrontMatter };
