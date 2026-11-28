import { useQuery, useQueryClient } from "@tanstack/react-query";

import { getComments } from "@/api/comments";
import type { PostWithComments } from "@/api/posts";

/** One post and its comments, for the post detail screen. */
export function usePostDetail(postId: number) {
  const queryClient = useQueryClient();

  const post = queryClient.getQueryData<PostWithComments[]>(["posts"])?.find((p) => p.id === postId);

  // Comments are fetched for this post only, and cached per post.
  const commentsQuery = useQuery({
    queryKey: ["comments", postId],
    queryFn: () => getComments(postId),
  });

  return {
    post,
    comments: commentsQuery.data ?? [],
    isLoading: commentsQuery.isPending,
    error: commentsQuery.error,
  };
}
