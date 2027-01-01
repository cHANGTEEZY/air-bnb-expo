import { SettingsHeaderAction } from '@/features/settings/components/SettingsHeaderAction';
import { useAppMode } from '@/hooks/use-app-mode';
import { Stack } from 'expo-router/stack';

export default function Layout() {
  const { isHost, isSignedIn } = useAppMode();
  return (
    <Stack
      screenOptions={{
        headerLargeTitleEnabled: true,
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: isHost ? 'Menu' : 'Profile',
          headerRight: isSignedIn
            ? () => <SettingsHeaderAction />
            : undefined,
        }}
      />
      <Stack.Screen name="appearance" options={{ title: 'Appearance' }} />
      <Stack.Protected guard={isSignedIn}>
        <Stack.Screen
          name="account-settings"
          options={{ title: 'Account Settings' }}
        />
        <Stack.Screen name="privacy" options={{ title: 'Privacy' }} />
        <Stack.Screen
          name="personal-information"
          options={{ title: 'Personal information' }}
        />
        <Stack.Screen
          name="login-and-security"
          options={{ title: 'Login and security' }}
        />
        <Stack.Screen name="payments" options={{ title: 'Payments' }} />
        <Stack.Screen name="notifications" options={{ title: 'Notifications' }} />
      </Stack.Protected>
      <Stack.Screen name="legal" options={{ title: 'Legal' }} />
      <Stack.Screen
        name="terms-of-service"
        options={{ title: 'Terms of Service' }}
      />
      <Stack.Screen
        name="privacy-policy"
        options={{ title: 'Privacy Policy' }}
      />
      <Stack.Screen name="get-help" options={{ title: 'Get help' }} />
      <Stack.Screen name="help-center" options={{ title: 'Help Center' }} />
      <Stack.Screen name="safety-issue" options={{ title: 'Safety issue' }} />
      <Stack.Screen
        name="neighborhood-concern"
        options={{ title: 'Neighborhood concern' }}
      />
      <Stack.Screen name="feedback" options={{ title: 'Give feedback' }} />
    </Stack>
  );
}
