import { Text } from "react-native";

// Display if the post list is empty
export const PostListEmpty = ({ message }: { message: string }) => {
  return (
    <Text className="py-8 text-center font-sans-regular text-base text-content-secondary">
      {message}
    </Text>
  );
};
