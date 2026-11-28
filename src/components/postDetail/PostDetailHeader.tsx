import { Text, View } from "react-native";

import type { Post } from "@/api/posts";

type PostDetailHeaderProps = {
  post: Post;
  commentCount: number;
};

export function PostDetailHeader({ post, commentCount }: PostDetailHeaderProps) {
  return (
    <View className="gap-3">
      <View className="rounded-xl border border-border-subtle bg-surface-card p-4 shadow-sm">
        <Text className="mb-3 text-xs font-semibold text-brand-primary">
          User {post.userId}
        </Text>
        <Text className="mb-2 text-xl font-bold capitalize text-content-primary">
          {post.title}
        </Text>
        <Text className="text-base text-content-secondary">{post.body}</Text>
      </View>
      <Text className="mt-3 text-base font-semibold text-content-primary">
        {commentCount} {commentCount === 1 ? "Comment" : "Comments"}
      </Text>
    </View>
  );
}
