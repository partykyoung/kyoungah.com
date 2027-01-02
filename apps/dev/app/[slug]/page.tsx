import fs from "fs";
import matter from "gray-matter";
import { MDXContent } from "@/routes/post-detail";
import { getPostDetail } from "@/routes/post-detail/api/get-post-detail";
import { MdxFrontMatter } from "@/routes/post-detail/ui/mdx-frontmatter";
import * as styles from "@/routes/post-detail/ui/post-detail.css";

const cwd = process.cwd();

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  try {
    const slug = (await params).slug;
    const { frontmatter, code } = await getPostDetail(slug);

    return (
      <main>
        <article className={styles.article}>
          <MdxFrontMatter
            title={frontmatter.title as string}
            date={frontmatter.date as string}
            tags={frontmatter.tags as string[]}
          />
          <div className={styles.content}>
            <MDXContent code={code.value as string} />
          </div>
        </article>
      </main>
    );
  } catch (error) {
    return <div>Error</div>;
  }
}

export function generateStaticParams() {
  const POSTS_DERECTORY = `${cwd}/posts`;

  const posts = fs
    .readdirSync(POSTS_DERECTORY, {
      encoding: "utf-8",
    })
    .filter((post) => post.endsWith(".md"))
    .filter(
      (post) =>
        matter(fs.readFileSync(`${POSTS_DERECTORY}/${post}`, "utf8")).data
          .publish === true,
    )
    .map((post) => ({ slug: post.replace(".md", "") }));

  return posts;
}

export const dynamicParams = false;
