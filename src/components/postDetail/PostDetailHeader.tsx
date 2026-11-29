import { Text, View } from "react-native";

import type { Post } from "@/types/post";

type PostDetailHeaderProps = {
  post: Post;
  commentCount: number;
};

/**
 * Post detail header displaying the post information
 */
export function PostDetailHeader({
  post,
  commentCount,
}: PostDetailHeaderProps) {
  return (
    <View className="gap-3">
      <View className="rounded-xl border border-border-subtle bg-surface-card p-4 shadow-sm">
        <Text className="mb-2 text-xl font-sans-bold capitalize text-content-primary">
          {post.title}
        </Text>
        <Text className="font-sans-regular text-base text-content-secondary">
          {post.body}
        </Text>
      </View>
      <Text className="mt-3 text-base font-sans-semibold text-content-primary">
        {commentCount} {commentCount === 1 ? "Comment" : "Comments"}
      </Text>
    </View>
  );
}
