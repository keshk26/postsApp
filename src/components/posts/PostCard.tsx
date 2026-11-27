import { Text, View } from "react-native";

import type { Post } from "@/api/posts";

export function PostCard({ post }: { post: Post }) {
  return (
    <View className="rounded-xl border border-border-subtle bg-surface-card p-4 shadow-sm">
      <AuthorBadge userId={post.userId} />
      <Text className="mb-1 text-base font-semibold capitalize text-content-primary">
        {post.title}
      </Text>
      <Text className="text-sm text-content-secondary" numberOfLines={2}>
        {post.body}
      </Text>
    </View>
  );
}

function AuthorBadge({ userId }: { userId: number }) {
  return (
    <View className="mb-3 flex-row items-center gap-2">
      <View className="h-8 w-8 items-center justify-center rounded-full bg-surface-brand">
        <Text className="text-xs font-bold text-brand-primary">{userId}</Text>
      </View>
      <Text className="text-xs font-semibold text-brand-primary">
        User {userId}
      </Text>
    </View>
  );
}
