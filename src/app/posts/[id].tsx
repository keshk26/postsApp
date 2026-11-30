import { Stack, useLocalSearchParams } from "expo-router";
import { FlatList } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ErrorState } from "@/components/global/ErrorState";
import { FavoriteHeaderButton } from "@/components/global/FavoriteHeaderButton";
import { Loading } from "@/components/global/Loading";
import { CommentCard } from "@/components/postDetail/CommentCard";
import { PostDetailHeader } from "@/components/postDetail/PostDetailHeader";
import { usePostDetail } from "@/hooks/usePostDetail";
import { useFavoritesStore } from "@/stores/useFavoritesStore";

/**
 * Post Detail screen that renders individual post
 */
const PostDetail = () => {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { post, comments, isLoading, error } = usePostDetail(Number(id));
  const isFavorite = useFavoritesStore((state) =>
    state.favoritePosts.includes(Number(id))
  );
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);

  if (isLoading) {
    return <Loading />;
  }

  if (error) {
    return <ErrorState message={error.message} />;
  }

  if (!post) {
    return <ErrorState message="Post not found" />;
  }

  return (
    <>
      <Stack.Screen
        options={{
          headerRight: () => (
            <FavoriteHeaderButton
              isSelected={isFavorite}
              onPress={() => toggleFavorite(post.id)}
            />
          )
        }}
      />
      <FlatList
        className="flex-1 bg-surface-screen"
        contentContainerClassName="gap-3 px-4 pt-4"
        contentContainerStyle={{ paddingBottom: insets.bottom }}
        data={comments}
        keyExtractor={(comment) => String(comment.id)}
        renderItem={({ item }) => <CommentCard comment={item} />}
        ListHeaderComponent={
          <PostDetailHeader post={post} commentCount={comments.length} />
        }
      />
    </>
  );
};

export default PostDetail;
