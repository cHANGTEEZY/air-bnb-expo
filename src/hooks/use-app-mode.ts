import { createContext, useContext, useState } from 'react';
import { Alert } from 'react-native';

import { useSession } from '@/api';
import { useKeyStore } from './use-key-store';

export function useStoredAppMode() {
  const { data, isPending } = useSession();
  const isSignedIn = Boolean(data?.session);
  const { value, setValue, isLoading } = useKeyStore<'host' | 'traveller'>(
    'app-mode',
    'traveller',
  );
  const isHost = isSignedIn && value === 'host';

  const [isSwitching, setSwitching] = useState(false);

  function switchMode() {
    if (isSignedIn) setSwitching(true);
  }

  function completeSwitch() {
    setSwitching(false);
    if (!isSignedIn) return;
    setValue(isHost ? 'traveller' : 'host').catch(() => {
      Alert.alert(
        'Mode not saved',
        'Your selection may reset when you reopen the app.',
      );
    });
  }

  return {
    isSignedIn,
    isHost,
    isLoading: isLoading || isPending,
    isSwitching,
    switchMode,
    completeSwitch,
  };
}

export const AppModeContext = createContext<ReturnType<
  typeof useStoredAppMode
> | null>(null);

export function useAppMode() {
  const mode = useContext(AppModeContext);
  if (!mode) throw new Error('AppModeContext is missing');
  return mode;
}
