import { apiInstance } from "@/shared/api/api-instance";
import type { Post } from "../model/types/post";

type Posts = {
  currentPage: number;
  limit: number;
  numPages: number;
  posts: Post[];
  skip: number;
};

async function getPosts(page = 1, tag?: string): Promise<Posts> {
  const prefix = tag ? encodeURIComponent(tag.toLowerCase()) : "page";
  const data = await apiInstance<Posts>(`/jsons/${prefix}-${page}.json`);

  return {
    ...data,
    posts: data.posts.map((post) => ({
      ...post,
      slug: post.slug.startsWith("/") ? post.slug : `/${post.slug}`,
    })),
  };
}

export type { Posts };
export { getPosts };
