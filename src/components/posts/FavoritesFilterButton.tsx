import { Ionicons } from "@react-native-vector-icons/ionicons";
import { Pressable } from "react-native";

import colors from "@/theme/colors";

type FavoritesFilterButtonProps = {
  isSelected: boolean;
  onPress: () => void;
};

/** Header button that switches between all posts and favorites. */
export function FavoritesFilterButton({
  isSelected,
  onPress,
}: FavoritesFilterButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: isSelected }}
      className="h-9 w-9 items-center justify-center"
    >
      <Ionicons
        name={isSelected ? "star" : "star-outline"}
        size={22}
        color={colors.content.inverse}
      />
    </Pressable>
  );
}
