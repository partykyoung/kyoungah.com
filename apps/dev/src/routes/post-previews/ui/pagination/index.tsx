"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import * as styles from "./pagination.css";

type Props = {
  currentPage: number;
  numPages: number;
};

function Pagination({ currentPage, numPages }: Props) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  if (numPages <= 1) return null;

  const href = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());
    if (page === 1) params.delete("page");
    else params.set("page", String(page));
    const query = params.toString();
    return query ? `${pathname}?${query}` : pathname;
  };

  return (
    <nav className={styles.root} aria-label="글 목록 페이지">
      {currentPage > 1 ? (
        <Link className={styles.link} href={href(currentPage - 1)} rel="prev">
          이전
        </Link>
      ) : (
        <span className={styles.disabled} aria-disabled="true">
          이전
        </span>
      )}
      <ol className={styles.pages}>
        {Array.from({ length: numPages }, (_, index) => index + 1).map(
          (page) => (
            <li key={page}>
              {page === currentPage ? (
                <span
                  className={styles.current}
                  aria-current="page"
                  aria-label={`${page}페이지`}
                >
                  {page}
                </span>
              ) : (
                <Link
                  className={styles.link}
                  href={href(page)}
                  aria-label={`${page}페이지`}
                >
                  {page}
                </Link>
              )}
            </li>
          ),
        )}
      </ol>
      {currentPage < numPages ? (
        <Link className={styles.link} href={href(currentPage + 1)} rel="next">
          다음
        </Link>
      ) : (
        <span className={styles.disabled} aria-disabled="true">
          다음
        </span>
      )}
    </nav>
  );
}

export { Pagination };
