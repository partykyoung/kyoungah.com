import { useCallback } from "react";
import { getPosts } from "../../api/get-posts";
import { useQuery } from "@kyoungah/query";

function useGetPosts(page: number, tag?: string, enabled = true) {
  const queryFn = useCallback(() => getPosts(page, tag), [page, tag]);
  const { data, isLoading, isError } = useQuery({
    queryKey: ["posts", tag ?? null, page],
    queryFn,
    enabled,
  });

  return { posts: data?.posts ?? [], isLoading, isError };
}

export { useGetPosts };
