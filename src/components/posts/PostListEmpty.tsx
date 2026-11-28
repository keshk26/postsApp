import { Text } from "react-native";

export function PostListEmpty({ message }: { message: string }) {
  return (
    <Text className="font-sans-regular py-8 text-center text-base text-content-secondary">
      {message}
    </Text>
  );
}
