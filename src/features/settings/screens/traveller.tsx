import { useAppMode } from '@/hooks/use-app-mode';
import { router } from 'expo-router';
import { ScrollView, View } from 'react-native';
import { useUniwind } from 'uniwind';

import { useTrips } from '@/features/home/trips';

import Luggage01Icon from '@hugeicons/core-free-icons/Luggage01Icon';
import PaintBrush01Icon from '@hugeicons/core-free-icons/PaintBrush01Icon';
import File01Icon from '@hugeicons/core-free-icons/File01Icon';
import HelpCircleIcon from '@hugeicons/core-free-icons/HelpCircleIcon';
import Settings01Icon from '@hugeicons/core-free-icons/Settings01Icon';
import Shield01Icon from '@hugeicons/core-free-icons/Shield01Icon';

import { ProfileSummary } from '../components/profile-summary';
import { SettingsCard } from '../components/settings-card';
import { SessionRow } from '../components/session-row';
import { SettingsRow } from '../components/settings-row';
import { SettingsSection } from '../components/settings-section';

export default function TravellerProfile() {
  const { isSignedIn, switchMode, hasTravellingAccount, promptCreation } =
    useAppMode();
  const { theme } = useUniwind();
  const { saved, trips } = useTrips();

  const iconColor = theme === 'light' ? 'black' : 'white';

  return (
    <View style={{ flex: 1 }}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={{ padding: 20, paddingBottom: isSignedIn ? 120 : 40, gap: 24 }}
      >
        <ProfileSummary detail={`${saved.length} saved · ${trips.length} planned`} />
        {isSignedIn && (
          <View className="gap-3 pt-3">
            <View className="flex-row gap-3">
              <SettingsCard
                accessibilityLabel="Past trips"
                onPress={() => router.push('/trips')}
              >
                <SettingsCard.Media
                  source={require('@/assets/images/travel.png')}
                />
                <SettingsCard.Title>Past trips</SettingsCard.Title>
              </SettingsCard>
              <SettingsCard accessibilityLabel="Connections">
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
        )}
        <SettingsSection formless>
          {isSignedIn && !hasTravellingAccount && (
            <SettingsRow
              title="Create travelling account"
              icon={Luggage01Icon}
              iconBackground="#D91F50"
              iconColor={iconColor}
              onPress={promptCreation}
            />
          )}
          <SettingsRow
            title="Appearance"
            icon={PaintBrush01Icon}
            iconBackground="#7361BA"
            iconColor={iconColor}
            onPress={() => router.push('/settings/appearance')}
          />
          {isSignedIn && (
            <>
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
            </>
          )}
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
          <SessionRow />
        </SettingsSection>
      </ScrollView>
    </View>
  );
}
