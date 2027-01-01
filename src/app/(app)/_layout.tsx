import { useTheme } from 'expo-router';
import { NativeTabs } from 'expo-router/native-tabs';
import { Stack } from 'expo-router/stack';

import { ModeTransition } from '@/components/storyboard/switching-mode';
import { TripProvider } from '@/features/home/trips';
import { AppModeContext, useStoredAppMode } from '@/hooks/use-app-mode';

export default function AppLayout() {
  const { colors } = useTheme();
  const mode = useStoredAppMode();
  if (mode.isLoading) return null;

  const { isHost, isSignedIn } = mode;

  return (
    <AppModeContext value={mode}>
      <TripProvider>
        <NativeTabs
          key={isHost ? 'host' : 'traveller'}
          tintColor={colors.primary}
          backgroundColor={colors.background}
        >
          <Stack.Protected guard={isHost}>
            <NativeTabs.Trigger name="today">
              <NativeTabs.Trigger.Label>Today</NativeTabs.Trigger.Label>
              <NativeTabs.Trigger.Icon sf="bookmark" md="bookmark_border" />
            </NativeTabs.Trigger>
            <NativeTabs.Trigger name="calendar">
              <NativeTabs.Trigger.Label>Calendar</NativeTabs.Trigger.Label>
              <NativeTabs.Trigger.Icon sf="calendar" md="calendar_today" />
            </NativeTabs.Trigger>
            <NativeTabs.Trigger name="listings">
              <NativeTabs.Trigger.Label>Listings</NativeTabs.Trigger.Label>
              <NativeTabs.Trigger.Icon sf="house" md="home" />
            </NativeTabs.Trigger>
            <NativeTabs.Trigger name="messages">
              <NativeTabs.Trigger.Label>Messages</NativeTabs.Trigger.Label>
              <NativeTabs.Trigger.Icon sf="message" md="chat_bubble_outline" />
            </NativeTabs.Trigger>
          </Stack.Protected>
          <Stack.Protected guard={!isHost}>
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
          </Stack.Protected>
          <NativeTabs.Trigger name="settings">
            <NativeTabs.Trigger.Label>
              {isHost ? 'Menu' : isSignedIn ? 'Profile' : 'Log in'}
            </NativeTabs.Trigger.Label>
            <NativeTabs.Trigger.Icon
              sf={
                isHost
                  ? 'line.3.horizontal'
                  : { default: 'person.circle', selected: 'person.circle.fill' }
              }
              md={isHost ? 'menu' : 'account_circle'}
            />
          </NativeTabs.Trigger>
        </NativeTabs>
      </TripProvider>
      {mode.isSwitching && (
        <ModeTransition toHost={!isHost} onComplete={mode.completeSwitch} />
      )}
    </AppModeContext>
  );
}
