import fs from "fs";
import path from "path";
import { notFound } from "next/navigation";
import { PostPreviewsPage } from "@/routes/post-previews";
import { getTagName, getTagSlug } from "@/routes/tags/model/tag";
import tagsData from "../../../public/jsons/tags.json";

const tags = tagsData.tags.map((label) => {
  const name = getTagName(label);
  return { name, slug: getTagSlug(name) };
});

export default async function TagPage({
  params,
}: {
  params: Promise<{ tag: string }>;
}) {
  const { tag } = await params;
  const tagSlug = decodeURIComponent(tag);
  const selectedTag = tags.find(({ slug }) => slug === tagSlug);
  if (!selectedTag) notFound();

  const firstPage = JSON.parse(
    fs.readFileSync(
      path.join(process.cwd(), "public/jsons", `${selectedTag.slug}-1.json`),
      "utf8",
    ),
  ) as { numPages: number };

  return (
    <PostPreviewsPage
      tag={selectedTag.slug}
      tagName={selectedTag.name}
      numPages={firstPage.numPages}
    />
  );
}

export function generateStaticParams() {
  return tags.map(({ slug }) => ({ tag: slug }));
}

export const dynamicParams = false;
