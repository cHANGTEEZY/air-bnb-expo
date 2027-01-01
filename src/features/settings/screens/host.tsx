import BookOpen01Icon from '@hugeicons/core-free-icons/BookOpen01Icon';
import HelpCircleIcon from '@hugeicons/core-free-icons/HelpCircleIcon';
import Settings01Icon from '@hugeicons/core-free-icons/Settings01Icon';
import { Image } from 'expo-image';
import { router, useTheme } from 'expo-router';
import { Linking, Pressable, ScrollView, Text, View } from 'react-native';

import { SettingsFab } from '../components/settings-fab';
import { SettingsRow } from '../components/settings-row';
import { SettingsSection } from '../components/settings-section';
import PaintBrush01Icon from '@hugeicons/core-free-icons/PaintBrush01Icon';

function openResources() {
  Linking.openURL('https://www.airbnb.com/resources/hosting-homes').catch(
    () => {
      router.push('/settings/help-center');
    },
  );
}

export default function HostMenu() {
  const { dark } = useTheme();

  return (
    <View style={{ flex: 1 }}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 150 }}
      >
        <View
          className="my-12 items-center rounded-3xl px-5 py-5"
          style={{ backgroundColor: dark ? '#292826' : '#f5f2ed' }}
        >
          <Image
            source={require('@/assets/images/host.png')}
            contentFit="contain"
            style={{ width: '100%', maxWidth: 340, aspectRatio: 16 / 9 }}
          />
          <Text className="mt-2 text-lg font-semibold text-foreground">
            New to Airbnb?
          </Text>
          <Text className="mt-2 max-w-64 text-center text-sm text-muted">
            Discover tips and best practices shared by top-rated hosts.
          </Text>
          <Pressable
            accessibilityRole="link"
            onPress={openResources}
            className="mt-6 w-4/5 items-center rounded-xl bg-background py-3 active:opacity-70"
          >
            <Text className="font-semibold text-foreground">Get started</Text>
          </Pressable>
        </View>
        <SettingsSection formless>
          <SettingsRow
            title="Appearance"
            // description={getAppearanceLabel(appearance)}
            icon={PaintBrush01Icon}
            iconBackground="#7361BA"
            iconColor={dark ? 'white' : 'black'}
            onPress={() => router.push('/settings/appearance')}
          />
          <SettingsRow
            title="Account settings"
            icon={Settings01Icon}
            iconBackground="transparent"
            iconColor={dark ? 'white' : 'black'}
            onPress={() => router.push('/settings/account-settings')}
          />
          <SettingsRow
            title="Hosting resources"
            icon={BookOpen01Icon}
            iconBackground="transparent"
            iconColor={dark ? 'white' : 'black'}
            onPress={openResources}
          />
          <SettingsRow
            title="Get help"
            icon={HelpCircleIcon}
            iconBackground="transparent"
            iconColor={dark ? 'white' : 'black'}
            onPress={() => router.push('/settings/get-help')}
          />
        </SettingsSection>
      </ScrollView>
      <SettingsFab />
    </View>
  );
}
