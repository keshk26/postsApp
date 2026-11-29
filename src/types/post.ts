import type { Comment } from "./comment";

export type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

export type PostWithComments = Post & { comments: Comment[] };

export type PostWithCommentCount = Post & { commentCount: number };
