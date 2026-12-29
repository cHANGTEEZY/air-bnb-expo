import Search01Icon from "@hugeicons/core-free-icons/Search01Icon";
import { HugeiconsIcon } from "@hugeicons/react-native";
import { useTheme } from "expo-router";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";

import { categories, sorts, type CategoryLabel, type SortOption } from "../explore-options";

type ExploreFiltersProps = {
  query: string;
  category: CategoryLabel;
  sort: SortOption;
  onQueryChange: (query: string) => void;
  onCategoryChange: (category: CategoryLabel) => void;
  onSortChange: (sort: SortOption) => void;
};

export function ExploreFilters({
  query,
  category,
  sort,
  onQueryChange,
  onCategoryChange,
  onSortChange,
}: ExploreFiltersProps) {
  const { colors } = useTheme();

  return (
    <View>
      {process.env.EXPO_OS === "web" && (
        <View className="mt-2 flex-row items-center gap-3 rounded-full bg-surface-secondary px-5">
          <HugeiconsIcon icon={Search01Icon} size={20} color={colors.text} />
          <TextInput
            value={query}
            onChangeText={onQueryChange}
            placeholder="Search destinations"
            placeholderTextColor={colors.text}
            className="h-12 flex-1 text-base text-foreground"
          />
          <Pressable
            accessibilityRole="button"
            onPress={() => onSortChange(sorts[(sorts.indexOf(sort) + 1) % sorts.length])}
          >
            <Text className="font-medium text-accent">{sort}</Text>
          </Pressable>
        </View>
      )}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          gap: 22,
          flexGrow: 1,
          justifyContent: "space-between",
          paddingTop: 12,
          paddingBottom: 18,
        }}
      >
        {categories.map(([label, icon]) => {
          const selected = category === label;
          return (
            <Pressable
              key={label}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              onPress={() => onCategoryChange(label)}
              className="min-w-12 items-center gap-1 pb-2"
              style={{
                borderBottomWidth: 2,
                borderColor: selected ? colors.primary : "transparent",
              }}
            >
              <HugeiconsIcon
                icon={icon}
                color={selected ? colors.primary : colors.text}
                size={25}
                strokeWidth={1.65}
              />
              <Text
                className={
                  selected
                    ? "text-xs font-semibold text-accent"
                    : "text-xs font-medium text-foreground"
                }
              >
                {label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}
