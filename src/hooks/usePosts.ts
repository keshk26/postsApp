import { useQuery } from "@tanstack/react-query";

import { getPosts } from "@/api/posts";
import { useFavoritesStore } from "@/stores/useFavoritesStore";
import type { PostWithCommentCount } from "@/types/post";

/**
 * Posts for the posts list, with the number of comments.
 * Shows either all favorite posts, or the posts matching the search
 * @function usePosts - posts hook
 */
export const usePosts = (search = "", favoritesOnly = false) => {
  const query = useQuery({ queryKey: ["posts"], queryFn: getPosts });
  const favoritePosts = useFavoritesStore((state) => state.favoritePosts);

  // add the comments count to each post
  const posts: PostWithCommentCount[] =
    query.data?.map(({ comments, ...post }) => ({
      ...post,
      commentCount: comments.length
    })) ?? [];

  let filteredPosts: PostWithCommentCount[];
  // Filter by favorites or search term
  if (favoritesOnly) {
    filteredPosts = posts.filter((post) => favoritePosts.includes(post.id));
  } else {
    const term = search.trim().toLowerCase();
    filteredPosts = posts.filter(
      (post) =>
        post.title.toLowerCase().includes(term) ||
        post.body.toLowerCase().includes(term)
    );
  }

  return {
    posts: filteredPosts,
    isLoading: query.isPending,
    error: query.error
  };
};
