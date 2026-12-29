import FavouriteIcon from "@hugeicons/core-free-icons/FavouriteIcon";
import Luggage01Icon from "@hugeicons/core-free-icons/Luggage01Icon";
import Search01Icon from "@hugeicons/core-free-icons/Search01Icon";
import { HugeiconsIcon } from "@hugeicons/react-native";
import { router, useTheme } from "expo-router";
import { Button } from "heroui-native/button";
import { Text, View } from "react-native";

type EmptyStaysProps = {
  title: string;
  message: string;
  action?: boolean;
  trips?: boolean;
};

export function EmptyStays({ title, message, action, trips }: EmptyStaysProps) {
  const { colors } = useTheme();
  return (
    <View className="items-center gap-3 px-6 py-16">
      <HugeiconsIcon
        icon={trips ? Luggage01Icon : action ? FavouriteIcon : Search01Icon}
        color={colors.primary}
        size={38}
      />
      <Text className="text-center text-xl font-semibold text-foreground">{title}</Text>
      <Text className="mb-3 text-center text-base text-muted">{message}</Text>
      {action && <Button onPress={() => router.navigate("/")}>Explore stays</Button>}
    </View>
  );
}
