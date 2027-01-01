import { ModeTransition } from '@/components/storyboard/switching-mode';
import { AppModeContext, useStoredAppMode } from '@/hooks/use-app-mode';
import { useTheme } from 'expo-router';
import { NativeTabs } from 'expo-router/native-tabs';

import { TripProvider } from '@/features/home/trips';
import { useSession } from '@/api';

export default function AppLayout() {
  const { colors } = useTheme();
  const data = useSession();
  const mode = useStoredAppMode();
  if (mode.isLoading) return null;

  return (
    <AppModeContext value={mode}>
      <TripProvider>
        <NativeTabs
          tintColor={colors.primary}
          backgroundColor={colors.background}
        >
          <NativeTabs.Trigger name="(home)">
            <NativeTabs.Trigger.Label>Explore</NativeTabs.Trigger.Label>
            <NativeTabs.Trigger.Icon sf="magnifyingglass" md="search" />
          </NativeTabs.Trigger>
          <NativeTabs.Trigger name="saved">
            <NativeTabs.Trigger.Label>Saved</NativeTabs.Trigger.Label>
            <NativeTabs.Trigger.Icon
              sf={{ default: 'heart', selected: 'heart.fill' }}
              md="favorite"
            />
          </NativeTabs.Trigger>
          <NativeTabs.Trigger name="trips">
            <NativeTabs.Trigger.Label>Trips</NativeTabs.Trigger.Label>
            <NativeTabs.Trigger.Icon
              sf={{ default: 'suitcase', selected: 'suitcase.fill' }}
              md="luggage"
            />
          </NativeTabs.Trigger>
          <NativeTabs.Trigger name="settings">
            <NativeTabs.Trigger.Label>{mode.isHost ? "Menu" : data.data?.session ? "Profile" : "Log in"}</NativeTabs.Trigger.Label>
            <NativeTabs.Trigger.Icon
              sf={mode.isHost ? "line.3.horizontal" : { default: "person.circle", selected: "person.circle.fill" }}
              md={mode.isHost ? "menu" : "account_circle"}
            />
          </NativeTabs.Trigger>
        </NativeTabs>
      </TripProvider>
      {mode.isSwitching && (
        <ModeTransition toHost={!mode.isHost} onComplete={mode.completeSwitch} />
      )}
    </AppModeContext>
  );
}
