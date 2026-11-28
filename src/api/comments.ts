import { apiClient } from "./client";

export type Comment = {
  postId: number;
  id: number;
  name: string;
  email: string;
  body: string;
};

/** The comments for one post. 
 * @function getComments
 * @param postId
*/
export async function getComments(postId: number): Promise<Comment[]> {
  const { data } = await apiClient.get<Comment[]>("/comments", {
    params: { postId },
  });
  return data;
}
