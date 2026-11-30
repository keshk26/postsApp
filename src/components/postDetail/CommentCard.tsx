import { Text, View } from "react-native";

import type { Comment } from "@/types/comment";

/**
 * Comment card used in the post detail screen
 */
export const CommentCard = ({ comment }: { comment: Comment }) => {
  return (
    <View className="rounded-xl border border-border-subtle bg-surface-card p-4">
      <Text className="font-sans-semibold text-sm capitalize text-content-primary">
        {comment.name}
      </Text>
      <Text className="mb-2 font-sans-regular text-xs text-brand-primary">
        {comment.email}
      </Text>
      <Text className="font-sans-regular text-sm text-content-secondary">
        {comment.body}
      </Text>
    </View>
  );
};
