import { FlatList } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ErrorState } from "@/components/ErrorState";
import { Loading } from "@/components/Loading";
import { PostCard } from "@/components/posts/PostCard";
import { usePosts } from "@/hooks/usePosts";

export default function Index() {
  const insets = useSafeAreaInsets();
  const { posts, isLoading, error } = usePosts();

  if (isLoading) {
    return <Loading />;
  }

  if (error) {
    return <ErrorState message={error.message} />;
  }

  return (
    <FlatList
      className="flex-1 bg-surface-screen"
      contentContainerClassName="gap-3 px-4 pt-4"
      // Keep the last card clear of the home indicator / Android gesture bar
      contentContainerStyle={{ paddingBottom: insets.bottom + 16 }}
      data={posts}
      keyExtractor={(post) => String(post.id)}
      renderItem={({ item }) => (
        <PostCard post={item} commentCount={item.commentCount} />
      )}
    />
  );
}
