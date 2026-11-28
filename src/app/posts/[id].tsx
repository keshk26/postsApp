import { useLocalSearchParams } from "expo-router";
import { FlatList } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ErrorState } from "@/components/ErrorState";
import { Loading } from "@/components/Loading";
import { CommentCard } from "@/components/postDetail/CommentCard";
import { PostDetailHeader } from "@/components/postDetail/PostDetailHeader";
import { usePostDetail } from "@/hooks/usePostDetail";

export default function PostDetail() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { post, comments, isLoading, error } = usePostDetail(Number(id));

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
    <FlatList
      className="flex-1 bg-surface-screen"
      contentContainerClassName="gap-3 px-4 pt-4"
      // Keep the last comment clear of the home indicator / Android gesture bar
      contentContainerStyle={{ paddingBottom: insets.bottom + 16 }}
      data={comments}
      keyExtractor={(comment) => String(comment.id)}
      renderItem={({ item }) => <CommentCard comment={item} />}
      ListHeaderComponent={
        <PostDetailHeader post={post} commentCount={comments.length} />
      }
    />
  );
}
