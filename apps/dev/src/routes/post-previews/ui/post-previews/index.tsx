"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

import * as styles from "./post-previews.css";
import { useGetPosts } from "../../model/hooks/use-get-posts";

import { PostPreview } from "../post-preview";
import { Pagination } from "../pagination";

type Props = {
  numPages: number;
  tag?: string;
  tagName?: string;
};

function PostPreviews({ numPages, tag, tagName }: Props) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const pageParam = searchParams.get("page") ?? "1";
  const page = Number(pageParam);
  const validPage =
    /^\d+$/.test(pageParam) &&
    Number.isSafeInteger(page) &&
    page >= 1 &&
    page <= Math.max(1, numPages);
  const { posts, isLoading, isError } = useGetPosts(page, tag, validPage);

  return (
    <main className={styles.root}>
      {tagName && (
        <header className={styles.heading}>
          <Link href="/tags" className={styles.backLink}>
            전체 태그
          </Link>
          <h1 className={styles.title}>{tagName}</h1>
        </header>
      )}
      {!validPage ? (
        <p role="status">
          존재하지 않는 페이지입니다.{" "}
          <Link href={pathname}>첫 페이지로 이동</Link>
        </p>
      ) : isError ? (
        <p role="alert">
          글 목록을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.
        </p>
      ) : isLoading ? (
        <p role="status">글 목록을 불러오는 중입니다.</p>
      ) : posts.length === 0 ? (
        <p>아직 공개된 글이 없습니다.</p>
      ) : (
        <>
          <ul>
            {posts.map(({ date, slug, title }) => (
              <li key={slug} className={styles.postPreview}>
                <PostPreview date={date} slug={slug} title={title} />
              </li>
            ))}
          </ul>
          <Pagination currentPage={page} numPages={numPages} />
        </>
      )}
    </main>
  );
}

export { PostPreviews };
