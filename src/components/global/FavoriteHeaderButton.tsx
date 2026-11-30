import { Ionicons } from "@react-native-vector-icons/ionicons";
import { Pressable } from "react-native";

import colors from "@/theme/colors";

type FavoriteHeaderButtonProps = {
  isSelected: boolean;
  onPress: () => void;
};

// Favorite filter button for screen header
export const FavoriteHeaderButton = ({
  isSelected,
  onPress
}: FavoriteHeaderButtonProps) => {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="Favorite"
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
};
