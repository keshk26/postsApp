import { Text, View } from "react-native";

/**
 * Error UI component for failing apis
 */
export function ErrorState({ message }: { message: string }) {
  return (
    <View className="flex-1 items-center justify-center bg-surface-screen px-6">
      <Text className="font-sans-regular text-center text-base text-status-error">
        {message}
      </Text>
    </View>
  );
}
