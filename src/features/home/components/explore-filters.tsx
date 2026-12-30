import Search01Icon from '@hugeicons/core-free-icons/Search01Icon';
import { HugeiconsIcon } from '@hugeicons/react-native';
import { useTheme } from 'expo-router';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { DepthButton } from '@/components/buttons/depth-button';
import {
  categories,
  sorts,
  type CategoryLabel,
  type SortOption,
} from '../explore-options';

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
      {process.env.EXPO_OS === 'web' && (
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
            onPress={() =>
              onSortChange(sorts[(sorts.indexOf(sort) + 1) % sorts.length])
            }
          >
            <Text className="font-medium text-accent">{sort}</Text>
          </Pressable>
        </View>
      )}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        // Bleed into the grid's 18pt gutter so buttons and shadows aren't clipped.
        style={{ marginHorizontal: -18 }}
        contentContainerStyle={{
          gap: 8,
          paddingHorizontal: 18,
          paddingTop: 12,
          paddingBottom: 18,
        }}
      >
        {categories.map(([label, icon]) => (
          <DepthButton
            key={label}
            label={label}
            icon={icon}
            active={category === label}
            onPress={() => onCategoryChange(label)}
          />
        ))}
      </ScrollView>
    </View>
  );
}
