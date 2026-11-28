import { useQuery } from "@tanstack/react-query";

import { getPosts, type Post } from "@/api/posts";

export type PostWithCommentCount = Post & { commentCount: number };

/** All posts for the posts list, each with its number of comments. */
export function usePosts() {
  const query = useQuery({ queryKey: ["posts"], queryFn: getPosts });

  const posts: PostWithCommentCount[] =
    query.data?.map(({ comments, ...post }) => ({
      ...post,
      commentCount: comments.length,
    })) ?? [];
  
  return {
    posts,
    isLoading: query.isPending,
    error: query.error,
  };
}
