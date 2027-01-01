import { HugeiconsIcon } from '@hugeicons/react-native';
import { useTheme } from 'expo-router';
import type { ComponentProps } from 'react';
import { ScrollView, Text, View } from 'react-native';

type HostPlaceholderProps = {
  icon: ComponentProps<typeof HugeiconsIcon>['icon'];
  title: string;
  description: string;
};

export function HostPlaceholder({ icon, title, description }: HostPlaceholderProps) {
  const { colors } = useTheme();

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 24 }}
    >
      <View className="items-center gap-3">
        <View className="size-20 items-center justify-center rounded-full bg-default">
          <HugeiconsIcon icon={icon} color={colors.text} size={36} />
        </View>
        <Text className="text-center text-xl font-semibold text-foreground">{title}</Text>
        <Text className="max-w-72 text-center text-base text-muted">{description}</Text>
      </View>
    </ScrollView>
  );
}
