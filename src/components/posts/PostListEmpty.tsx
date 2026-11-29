import { Text } from "react-native";

// Display if the post list is empty
export function PostListEmpty({ message }: { message: string }) {
  return (
    <Text className="font-sans-regular py-8 text-center text-base text-content-secondary">
      {message}
    </Text>
  );
}
