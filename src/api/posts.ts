import type { Post, PostWithComments } from "@/types/post";
import { apiClient } from "./client";

/** All posts api
 * each post with comments embedded for the comments count
 * @function getPosts
 */
export async function getPosts(): Promise<PostWithComments[]> {
  const { data } = await apiClient.get<PostWithComments[]>("/posts", {
    params: { _embed: "comments" },
  });

  return data;
}

/** One post, without its comments.
 * @function getPost
 * @param id
 */
export async function getPost(id: number): Promise<Post> {
  const { data } = await apiClient.get<Post>(`/posts/${id}`);

  return data;
}
