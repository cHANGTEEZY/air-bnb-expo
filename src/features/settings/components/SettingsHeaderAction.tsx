import { useSession } from '@/lib/auth-client';
import { HugeiconsIcon } from '@hugeicons/react-native';
import Notification01Icon from '@hugeicons/core-free-icons/Notification01Icon';
import { router, useTheme } from 'expo-router';
import { Pressable, View, Text } from 'react-native';
import { useAppMode } from '@/hooks/use-app-mode';

export function SettingsHeaderAction() {
  const { data } = useSession();
  const { colors } = useTheme();
  const { isHost } = useAppMode();
  const fallbackInitial = isHost ? 'G' : 'T';
  const initial =
    data?.user.name?.trim().slice(0, 1).toUpperCase() || fallbackInitial;

  return (
    <View className="flex-row items-center gap-2">
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Notifications"
        className="size-10 items-center justify-center rounded-full bg-default"
        onPress={() => router.push('/settings/notifications')}
      >
        <HugeiconsIcon
          icon={Notification01Icon}
          size={20}
          color={colors.text}
        />
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Personal information"
        className="size-10 items-center justify-center rounded-full bg-[#dff1e3] dark:bg-[#1d3929]"
        onPress={() =>
          router.push(data ? '/settings/personal-information' : '/sign-in')
        }
      >
        <Text className="text-lg font-semibold text-[#286431] dark:text-[#a7e5b5]">
          {initial}
        </Text>
      </Pressable>
    </View>
  );
}
