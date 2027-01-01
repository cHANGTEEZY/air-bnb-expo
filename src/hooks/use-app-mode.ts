import { createContext, useContext, useState } from 'react';
import { Alert } from 'react-native';

import { useKeyStore } from './use-key-store';

export function useStoredAppMode() {
  const { value, setValue, isLoading } = useKeyStore<'host' | 'traveller'>(
    'app-mode',
    'traveller',
  );
  const isHost = value === 'host';

  const [isSwitching, setSwitching] = useState(false);

  function switchMode() {
    setSwitching(true);
  }

  function completeSwitch() {
    setSwitching(false);
    setValue(isHost ? 'traveller' : 'host').catch(() => {
      Alert.alert(
        'Mode not saved',
        'Your selection may reset when you reopen the app.',
      );
    });
  }

  return { isHost, switchMode, isLoading, isSwitching, completeSwitch };
}

export const AppModeContext = createContext<ReturnType<
  typeof useStoredAppMode
> | null>(null);

export function useAppMode() {
  const mode = useContext(AppModeContext);
  if (!mode) throw new Error('AppModeContext is missing');
  return mode;
}
