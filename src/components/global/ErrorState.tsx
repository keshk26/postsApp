import { Text, View } from "react-native";

/**
 * Error UI component for failing apis
 */
export const ErrorState = ({ message }: { message: string }) => {
  return (
    <View className="flex-1 items-center justify-center bg-surface-screen px-6">
      <Text className="text-center font-sans-regular text-base text-status-error">
        {message}
      </Text>
    </View>
  );
};
