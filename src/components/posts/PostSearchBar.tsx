import { Pressable, Text, TextInput, View } from "react-native";

import colors from "@/theme/colors";

type PostSearchBarProps = {
  value: string;
  onChangeText: (text: string) => void;
};

/**
 * Search Bar for searching post by title or body
 */
export const PostSearchBar = ({ value, onChangeText }: PostSearchBarProps) => {
  return (
    <View className="flex-row items-center rounded-xl border border-border-subtle bg-surface-card px-4">
      <TextInput
        className="h-12 flex-1 font-sans-regular text-[16px] text-content-primary"
        value={value}
        onChangeText={onChangeText}
        placeholder="Search posts"
        placeholderTextColor={colors.content.secondary}
        selectionColor={colors.brand.primary}
        accessibilityLabel="Search posts"
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
      />
      {value.length > 0 && (
        <Pressable
          onPress={() => onChangeText("")}
          accessibilityRole="button"
          accessibilityLabel="Clear search"
          hitSlop={12}
          className="pl-3"
        >
          <Text className="font-sans-medium text-sm text-brand-primary">
            Clear
          </Text>
        </Pressable>
      )}
    </View>
  );
};
