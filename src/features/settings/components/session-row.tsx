import Login01Icon from '@hugeicons/core-free-icons/Login01Icon';
import Logout01Icon from '@hugeicons/core-free-icons/Logout01Icon';
import { router, useTheme } from 'expo-router';
import { Alert } from 'react-native';

import { useAppMode } from '@/hooks/use-app-mode';
import { authClient } from '@/lib/auth-client';
import { haptics } from '@/lib/haptics';
import { SettingsRow } from './settings-row';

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

export function SessionRow() {
  const { isSignedIn } = useAppMode();
  const { dark } = useTheme();

  return (
    <SettingsRow
      title={isSignedIn ? 'Sign out' : 'Sign in'}
      icon={isSignedIn ? Logout01Icon : Login01Icon}
      iconColor={dark ? 'white' : 'black'}
      iconBackground="#D91F50"
      onPress={isSignedIn ? signOut : () => router.push('/sign-in')}
      trailing={null}
    />
  );
}
