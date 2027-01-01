import { useAppMode } from '@/hooks/use-app-mode';
import { router } from 'expo-router';
import { Alert, ScrollView, Text, View } from 'react-native';
import { useUniwind } from 'uniwind';

import { useTrips } from '@/features/home/trips';
import { authClient, useSession } from '@/lib/auth-client';
import { haptics } from '@/lib/haptics';
import { Avatar } from 'heroui-native/avatar';

import Login01Icon from '@hugeicons/core-free-icons/Login01Icon';
import Logout01Icon from '@hugeicons/core-free-icons/Logout01Icon';
import PaintBrush01Icon from '@hugeicons/core-free-icons/PaintBrush01Icon';
import File01Icon from '@hugeicons/core-free-icons/File01Icon';
import HelpCircleIcon from '@hugeicons/core-free-icons/HelpCircleIcon';
import Settings01Icon from '@hugeicons/core-free-icons/Settings01Icon';
import Shield01Icon from '@hugeicons/core-free-icons/Shield01Icon';

import { SettingsCard } from '../components/settings-card';
import { SettingsFab } from '../components/settings-fab';
import { SettingsRow } from '../components/settings-row';
import { SettingsSection } from '../components/settings-section';

export default function TravellerProfile() {
  const { switchMode } = useAppMode();
  const { data: session } = useSession();
  const { theme } = useUniwind();
  const { saved, trips } = useTrips();

  const iconColor = theme === 'light' ? 'black' : 'white';

  function signOut() {
    Alert.alert('Sign out?', 'You can keep exploring as a guest.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign out',
        style: 'destructive',
        onPress: async () => {
          try {
            const result = await authClient.signOut();
            if (result.error) throw result.error;
            haptics.success().showToast({ title: 'Signed out' });
          } catch {
            haptics.error().showToast({
              title: 'Couldn’t sign out',
              description: 'Check your connection and try again.',
            });
          }
        },
      },
    ]);
  }

  return (
    <View style={{ flex: 1 }}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={{ padding: 20, paddingBottom: 96, gap: 24 }}
      >
        <View className="flex-row items-center gap-4">
          <Avatar size="lg" className="size-20 bg-accent">
            <Avatar.Fallback
              classNames={{ text: 'text-2xl font-bold text-accent-foreground' }}
            >
              {session?.user.name?.trim().slice(0, 1).toUpperCase() || 'G'}
            </Avatar.Fallback>
          </Avatar>
          <View className="flex-1 gap-1">
            <Text className="text-2xl font-semibold text-foreground">
              {session?.user.name || 'Guest'}
            </Text>
            <Text className="text-muted">
              {session?.user.email || 'Exploring with Airbnb'}
            </Text>
            <Text className="text-muted">
              {saved.length} saved · {trips.length} planned
            </Text>
          </View>
        </View>
        <View className="gap-3 pt-3">
          <View className="flex-row gap-3">
            <SettingsCard
              accessibilityLabel="Past trips"
              onPress={() => router.push('/trips')}
            >
              {/*<SettingsCard.Badge>NEW</SettingsCard.Badge>*/}
              <SettingsCard.Media
                source={require('@/assets/images/travel.png')}
              />
              <SettingsCard.Title>Past trips</SettingsCard.Title>
            </SettingsCard>
            <SettingsCard accessibilityLabel="Connections">
              {/*<SettingsCard.Badge>NEW</SettingsCard.Badge>*/}
              <SettingsCard.Media
                source={require('@/assets/images/family.png')}
              />
              <SettingsCard.Title>Connections</SettingsCard.Title>
            </SettingsCard>
          </View>
          <SettingsCard
            orientation="horizontal"
            accessibilityLabel="Become a host"
            onPress={switchMode}
          >
            <SettingsCard.Media source={require('@/assets/images/house.png')} />
            <SettingsCard.Content>
              <SettingsCard.Title>Become a host</SettingsCard.Title>
              <SettingsCard.Description>
                It&apos;s easy to start hosting and earn extra income.
              </SettingsCard.Description>
            </SettingsCard.Content>
          </SettingsCard>
        </View>
        <SettingsSection formless>
          <SettingsRow
            title="Appearance"
            // description={getAppearanceLabel(appearance)}
            icon={PaintBrush01Icon}
            iconBackground="#7361BA"
            iconColor={iconColor}
            onPress={() => router.push('/settings/appearance')}
          />
          {/* <SettingsGap /> */}
          <SettingsRow
            title="Account settings"
            icon={Settings01Icon}
            iconBackground="#2D7FF9"
            iconColor={iconColor}
            onPress={() => router.push('/settings/account-settings')}
          />
          <SettingsRow
            title="Privacy"
            icon={Shield01Icon}
            iconBackground="#22A06B"
            iconColor={iconColor}
            onPress={() => router.push('/settings/privacy')}
          />
          <SettingsRow
            title="Legal"
            icon={File01Icon}
            iconBackground="#64748B"
            iconColor={iconColor}
            onPress={() => router.push('/settings/legal')}
          />
          <SettingsRow
            title="Get help"
            icon={HelpCircleIcon}
            iconBackground="#E97724"
            iconColor={iconColor}
            onPress={() => router.push('/settings/get-help')}
          />
          <SettingsRow
            title={session ? 'Sign out' : 'Sign in'}
            icon={session ? Logout01Icon : Login01Icon}
            iconColor={iconColor}
            iconBackground="#D91F50"
            onPress={session ? signOut : () => router.push('/sign-in')}
            trailing={null}
          />
        </SettingsSection>
      </ScrollView>

      <SettingsFab />
    </View>
  );
}
