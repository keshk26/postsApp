import { Ionicons } from "@react-native-vector-icons/ionicons";
import { Link } from "expo-router";
import { Pressable, Text, View } from "react-native";

import type { Post } from "@/types/post";
import { useFavoritesStore } from "@/stores/useFavoritesStore";
import colors from "@/theme/colors";

type PostCardProps = {
  post: Post;
  commentCount: number;
};

export function PostCard({ post, commentCount }: PostCardProps) {
  return (
    <View>
      <Link href={{ pathname: "/posts/[id]", params: { id: post.id } }} asChild>
        <Pressable className="rounded-xl border border-border-subtle bg-surface-card p-4 shadow-sm active:bg-surface-muted">
          <Text className="mb-1 text-base font-sans-semibold capitalize text-content-primary">
            {post.title}
          </Text>
          <Text className="font-sans-regular text-sm text-content-secondary" numberOfLines={3}>
            {post.body}
          </Text>
          <Text className="mt-3 border-t border-border-subtle pt-3 text-xs font-sans-medium text-content-secondary">
            {commentCount} {commentCount === 1 ? "comment" : "comments"}
          </Text>
        </Pressable>
      </Link>
      <FavoriteButton postId={post.id} />
    </View>
  );
}

// A sibling of the card's link, not a child, so pressing it never opens the post
function FavoriteButton({ postId }: { postId: number }) {
  const isFavorite = useFavoritesStore((state) =>
    state.favoritePosts.includes(postId),
  );
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);

  return (
    <Pressable
      onPress={() => toggleFavorite(postId)}
      className="absolute bottom-0.5 right-1 h-11 w-11 items-center justify-center"
    >
      <Ionicons
        name={isFavorite ? "star" : "star-outline"}
        size={22}
        color={colors.brand.primary}
      />
    </Pressable>
  );
}
