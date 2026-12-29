import { MenuView } from "@expo/ui/community/menu";
import Sorting01Icon from "@hugeicons/core-free-icons/Sorting01Icon";
import { HugeiconsIcon } from "@hugeicons/react-native";
import { useTheme } from "expo-router";
import { Stack } from "expo-router/stack";
import { View } from "react-native";

import { sorts, type SortOption } from "../explore-options";

type ExploreToolbarProps = {
  sort: SortOption;
  onQueryChange: (query: string) => void;
  onSortChange: (sort: SortOption) => void;
};

export function ExploreToolbar({ sort, onQueryChange, onSortChange }: ExploreToolbarProps) {
  const { colors } = useTheme();

  if (process.env.EXPO_OS === "web") {
    return null;
  }

  return (
    <>
      <Stack.SearchBar
        placeholder="Search destinations"
        placement="stacked"
        hideWhenScrolling={false}
        obscureBackground={false}
        onChangeText={(event) => onQueryChange(event.nativeEvent.text)}
        onCancelButtonPress={() => onQueryChange("")}
        onClose={() => onQueryChange("")}
      />
      <Stack.Screen
        options={{
          headerRight: () => (
            <MenuView
              title="Sort stays"
              actions={sorts.map((title) => ({ title, state: sort === title ? "on" : "off" }))}
              onPressAction={({ nativeEvent }) => onSortChange(nativeEvent.event as SortOption)}
            >
              <View
                accessible
                accessibilityLabel="Sort stays"
                accessibilityRole="button"
                style={{
                  width: 44,
                  height: 44,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <HugeiconsIcon icon={Sorting01Icon} color={colors.text} size={22} />
              </View>
            </MenuView>
          ),
        }}
      />
    </>
  );
}
