import { ActivityIndicator, View } from "react-native";

/**
 * Loading indicator used throughout the app
 */
export const Loading = () => {
  return (
    <View className="flex-1 items-center justify-center bg-surface-screen">
      <ActivityIndicator size="large" className="text-brand-primary" />
    </View>
  );
};
