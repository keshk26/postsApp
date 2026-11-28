import { Pressable, Text, View } from "react-native";

type PostFilterProps = {
  favoritesOnly: boolean;
  onChange: (favoritesOnly: boolean) => void;
};

export function PostFilter({ favoritesOnly, onChange }: PostFilterProps) {
  return (
    <View className="flex-row gap-2">
      <FilterButton
        label="All"
        isSelected={!favoritesOnly}
        onPress={() => onChange(false)}
      />
      <FilterButton
        label="Favorites"
        isSelected={favoritesOnly}
        onPress={() => onChange(true)}
      />
    </View>
  );
}

type FilterButtonProps = {
  label: string;
  isSelected: boolean;
  onPress: () => void;
};

function FilterButton({ label, isSelected, onPress }: FilterButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: isSelected }}
      className={`h-11 flex-1 items-center justify-center rounded-xl border ${
        isSelected ? "border-brand-primary bg-brand-primary" : "border-border-subtle bg-surface-card"}`}
    >
      <Text className={`text-sm font-sans-medium ${isSelected ? "text-content-inverse" : "text-content-secondary"}`}>
        {label}
      </Text>
    </Pressable>
  );
}
