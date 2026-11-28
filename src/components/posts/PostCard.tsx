import { Link } from "expo-router";
import { Pressable, Text } from "react-native";

import type { Post } from "@/api/posts";

type PostCardProps = {
  post: Post;
  commentCount: number;
};

export function PostCard({ post, commentCount }: PostCardProps) {
  return (
    <Link href={{ pathname: "/posts/[id]", params: { id: post.id } }} asChild>
      <Pressable className="rounded-xl border border-border-subtle bg-surface-card p-4 shadow-sm active:bg-surface-muted">
        <Text className="mb-1 text-base font-semibold capitalize text-content-primary">
          {post.title}
        </Text>
        <Text className="text-sm text-content-secondary" numberOfLines={2}>
          {post.body}
        </Text>
        <Text className="mt-3 border-t border-border-subtle pt-3 text-xs font-medium text-content-secondary">
          {commentCount} {commentCount === 1 ? "comment" : "comments"}
        </Text>
      </Pressable>
    </Link>
  );
}
  