import { apiClient } from "./client";
import type { Comment } from "./comments";

export type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

export type PostWithComments = Post & { comments: Comment[] };


/** All posts, each with its comments embedded, in a single request. 
 * @function getPosts
*/
export async function getPosts(): Promise<PostWithComments[]> {
  const { data } = await apiClient.get<PostWithComments[]>("/posts", {
    params: { _embed: "comments" },
  });

  return data;
}
