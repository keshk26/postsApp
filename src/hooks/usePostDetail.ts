import { useQuery, useQueryClient } from "@tanstack/react-query";

import { getComments } from "@/api/comments";
import { getPost } from "@/api/posts";
import type { PostWithComments } from "@/types/post";

/** Hook gets one post and its comments, for the post detail screen. */
export function usePostDetail(postId: number) {
  const queryClient = useQueryClient();

  /* Get individual post from the cached posts list
    If not cached, fetches the individual post
  */
  const postQuery = useQuery({
    queryKey: ["post", postId],
    queryFn: () => getPost(postId),
    initialData: () =>
      queryClient
        .getQueryData<PostWithComments[]>(["posts"])
        ?.find((post) => post.id === postId),
    staleTime: Infinity,
  });

  // Comments for individual post
  const commentsQuery = useQuery({
    queryKey: ["comments", postId],
    queryFn: () => getComments(postId),
  });

  return {
    post: postQuery.data,
    comments: commentsQuery.data ?? [],
    isLoading: postQuery.isPending || commentsQuery.isPending,
    error: postQuery.error ?? commentsQuery.error,
  };
}
