import { useQuery } from "@tanstack/react-query";

import { getComments } from "@/api/comments";
import { getPosts } from "@/api/posts";

/** One post and its comments, for the post detail screen. */
export function usePostDetail(postId: number) {
  // Shares the list's cache, and fetches the posts if they are not there yet
  const postQuery = useQuery({
    queryKey: ["posts"],
    queryFn: getPosts,
    select: (posts) => posts.find((post) => post.id === postId),
    refetchOnMount: false,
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
