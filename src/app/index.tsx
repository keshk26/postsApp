import { Stack } from "expo-router";
import { useState } from "react";
import { FlatList, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ErrorState } from "@/components/global/ErrorState";
import { FavoriteHeaderButton } from "@/components/global/FavoriteHeaderButton";
import { Loading } from "@/components/global/Loading";
import { PostCard } from "@/components/posts/PostCard";
import { PostListEmpty } from "@/components/posts/PostListEmpty";
import { PostSearchBar } from "@/components/posts/PostSearchBar";
import { usePosts } from "@/hooks/usePosts";

// Core screen displaying all posts
const Index = () => {
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState("");
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const { posts, isLoading, error } = usePosts(search, favoritesOnly);

  if (isLoading) {
    return <Loading />;
  }

  if (error) {
    return <ErrorState message={error.message} />;
  }

  return (
    <View className="flex-1 bg-surface-screen">
      <Stack.Screen
        options={{
          headerRight: () => (
            <FavoriteHeaderButton
              isSelected={favoritesOnly}
              onPress={() => setFavoritesOnly((value) => !value)}
            />
          ),
          headerTitle: favoritesOnly ? "Favorite Posts" : "Posts"
        }}
      />
      {!favoritesOnly && (
        <View className="px-4 pt-4">
          <PostSearchBar value={search} onChangeText={setSearch} />
        </View>
      )}
      <FlatList
        className="flex-1"
        contentContainerClassName="gap-3 px-4 pt-3"
        contentContainerStyle={{ paddingBottom: insets.bottom }}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        automaticallyAdjustKeyboardInsets
        data={posts}
        keyExtractor={(post) => String(post.id)}
        renderItem={({ item }) => (
          <PostCard post={item} commentCount={item.commentCount} />
        )}
        ListEmptyComponent={
          <PostListEmpty
            message={
              favoritesOnly ? "No favorite posts found" : "No posts found"
            }
          />
        }
      />
    </View>
  );
};

export default Index;
