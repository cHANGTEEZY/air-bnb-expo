import { router, useTheme } from 'expo-router';
import { NativeTabs } from 'expo-router/native-tabs';
import { Stack } from 'expo-router/stack';
import { useEffect, useRef } from 'react';

import { useSession } from '@/api';
import { ModeTransition } from '@/components/storyboard/switching-mode';
import { TravellingAccountDialog } from '@/features/settings/components/travelling-account-dialog';
import { AppModeContext, useAppModeState } from '@/hooks/use-app-mode';

export default function AppLayout() {
  const { data, isPending } = useSession();
  const sessionId = data?.session.id;
  const previousSession = useRef<string | null | undefined>(undefined);

  // Once the auth sheets close, select the new session's home tab even if
  // the guest opened sign-in from Settings.
  useEffect(() => {
    if (isPending) return;
    if (
      sessionId &&
      previousSession.current !== undefined &&
      previousSession.current !== sessionId
    ) {
      router.replace('/(app)/(home)');
    }
    previousSession.current = sessionId ?? null;
  }, [isPending, sessionId]);

  if (isPending) return null;
  return <AppTabs key={sessionId ?? 'guest'} />;
}

function AppTabs() {
  const { colors } = useTheme();
  const mode = useAppModeState();
  const { isHost, isSignedIn } = mode;
  const previousHost = useRef(isHost);

  useEffect(() => {
    if (previousHost.current !== isHost) {
      router.replace(isHost ? '/today' : '/(app)/(home)');
      previousHost.current = isHost;
    }
  }, [isHost]);

  return (
    <AppModeContext value={mode}>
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
      <TravellingAccountDialog />
      {mode.isSwitching && (
        <ModeTransition toHost={!isHost} onComplete={mode.completeSwitch} />
      )}
    </AppModeContext>
  );
}
