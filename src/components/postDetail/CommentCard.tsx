import { Text, View } from "react-native";

import type { Comment } from "@/api/comments";

export function CommentCard({ comment }: { comment: Comment }) {
  return (
    <View className="rounded-xl border border-border-subtle bg-surface-card p-4">
      <Text className="text-sm font-semibold capitalize text-content-primary">
        {comment.name}
      </Text>
      <Text className="mb-2 text-xs text-brand-primary">{comment.email}</Text>
      <Text className="text-sm text-content-secondary">{comment.body}</Text>
    </View>
  );
}
