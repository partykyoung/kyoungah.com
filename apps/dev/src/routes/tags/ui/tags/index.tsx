"use client";

import Link from "next/link";
import { Tags, Tag } from "@kyoungah/ui/build/components/tags";

import { useGetTags } from "../../model/hooks/use-get-tags";
import { root, tagLink } from "./tags.css";
import { getTagName, getTagHref } from "../../model/tag";

function Tagsd() {
  const { tags } = useGetTags();

  return (
    <Tags className={root}>
      {tags.map((tag) => (
        <Tag key={tag} asChild className={tagLink}>
          <Link href={getTagHref(getTagName(tag))}>{tag}</Link>
        </Tag>
      ))}
    </Tags>
  );
}

export { Tagsd as Tags };
