import { useEffect, useState } from "react";
import { FlatList } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { getPosts, type Post } from "@/api/posts";
import { ErrorState } from "@/components/ErrorState";
import { Loading } from "@/components/Loading";
import { PostCard } from "@/components/posts/PostCard";

export default function Index() {
  const insets = useSafeAreaInsets();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    getPosts()
      .then((data) => {
        console.log(posts)
        if (!cancelled) setPosts(data);
      })
      .catch((e: unknown) => {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : "Something went wrong");
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <ErrorState message={error} />;
  }

  return (
    <FlatList
      className="flex-1 bg-surface-screen"
      contentContainerClassName="gap-3 px-4 pt-4"
      // Keep the last card clear of the home indicator / Android gesture bar
      contentContainerStyle={{ paddingBottom: insets.bottom + 16 }}
      data={posts}
      keyExtractor={(post) => String(post.id)}
      renderItem={({ item }) => <PostCard post={item} />}
    />
  );
}

