import { useQuery, useQueryClient } from "@tanstack/react-query";

import { getComments } from "@/api/comments";
import { getPost } from "@/api/posts";
import type { PostWithComments } from "@/types/post";

/** Hook gets one post and its comments, for the post detail screen. */
export const usePostDetail = (postId: number) => {
  const queryClient = useQueryClient();

  // The cached posts list with its comments embedded
  const findCachedPost = () =>
    queryClient
      .getQueryData<PostWithComments[]>(["posts"])
      ?.find((post) => post.id === postId);

  /* Get individual post from the cached posts list
    If not cached, fetches the individual post
  */
  const postQuery = useQuery({
    queryKey: ["post", postId],
    queryFn: () => getPost(postId),
    initialData: findCachedPost,
    staleTime: Infinity
  });

  /* Get the comments from the cached posts list
    If not cached, fetches the comments for the post
  */
  const commentsQuery = useQuery({
    queryKey: ["comments", postId],
    queryFn: () => getComments(postId),
    initialData: () => findCachedPost()?.comments,
    staleTime: Infinity
  });

  return {
    post: postQuery.data,
    comments: commentsQuery.data ?? [],
    isLoading: postQuery.isPending || commentsQuery.isPending,
    error: postQuery.error ?? commentsQuery.error
  };
};
