import { useQuery } from "@tanstack/react-query";

import { getPosts, type Post } from "@/api/posts";
import { useFavoritesStore } from "@/stores/useFavoritesStore";

export type PostWithCommentCount = Post & { commentCount: number };

/**
 * Posts for the posts list, with the number of comments.
 * Search posts by title or body, and optionally keep only favorites
 * @function usePosts - posts hook
 */
export function usePosts(search = "", favoritesOnly = false) {
  const query = useQuery({ queryKey: ["posts"], queryFn: getPosts });
  const favoritePosts = useFavoritesStore((state) => state.favoritePosts);

  const posts: PostWithCommentCount[] =
    query.data?.map(({ comments, ...post }) => ({
      ...post,
      commentCount: comments.length,
    })) ?? [];

  const term = search.trim().toLowerCase();
  let searchedPosts = posts
  if (term) {
    searchedPosts = posts.filter((post) =>
      post.title.toLowerCase().includes(term) ||
      post.body.toLowerCase().includes(term),
    )
  }
  const filteredPosts = favoritesOnly
    ? searchedPosts.filter((post) => favoritePosts.includes(post.id))
    : searchedPosts;

  return {
    posts: filteredPosts,
    isLoading: query.isPending,
    error: query.error,
  };
}
