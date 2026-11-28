import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type FavoritesState = {
  favoritePosts: number[];
  toggleFavorite: (postId: number) => void;
};

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set) => ({
      favoritePosts: [],
      toggleFavorite: (postId) =>
        set(({ favoritePosts }) => {
          if (favoritePosts.includes(postId)) {
            return {
              favoritePosts: favoritePosts.filter((id) => id !== postId),
            };
          }
          return { favoritePosts: [...favoritePosts, postId] };
        }),
    }),
    {
      // Storage key; changing it loses the saved favorites
      name: "favorites",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
