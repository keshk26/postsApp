import type { Comment } from "@/types/comment";
import { apiClient } from "./client";

/** The comments for one post.
 * @function getComments
 * @param postId
 */
export const getComments = async (postId: number): Promise<Comment[]> => {
  const { data } = await apiClient.get<Comment[]>("/comments", {
    params: { postId }
  });
  return data;
};
