import { Suspense } from "react";
import { PostPreviews } from "./post-previews";

type Props = {
  numPages: number;
  tag?: string;
  tagName?: string;
};

function PostPreviewsPage(props: Props) {
  return (
    <Suspense fallback={<p role="status">글 목록을 불러오는 중입니다.</p>}>
      <PostPreviews {...props} />
    </Suspense>
  );
}

export { PostPreviewsPage };
