import { createContext, useContext, useState } from 'react';

import { usersApi, useSession } from '@/api';

type Step = 'idle' | 'prompt' | 'creating' | 'error' | 'switching';

// The tab layout remounts this hook for each session. Never inherit another
// user's host preference or an in-flight account creation.
export function useAppModeState() {
  const { data, refetch } = useSession();
  const isSignedIn = Boolean(data?.session);
  const [isHost, setHost] = useState(false);
  const [created, setCreated] = useState(false);
  const hasTravellingAccount = created || Boolean(data?.user.hasTravellingAccount);
  const [step, setStep] = useState<Step>(
    isSignedIn && !hasTravellingAccount ? 'prompt' : 'idle',
  );

  function switchMode() {
    if (!isSignedIn || step !== 'idle') return;
    setStep(isHost && !hasTravellingAccount ? 'prompt' : 'switching');
  }

  async function confirmCreation() {
    if (!isSignedIn || (step !== 'prompt' && step !== 'error')) return;
    if (!hasTravellingAccount) {
      setStep('creating');
      try {
        const profile = await usersApi.createTravellingAccount();
        if (
          !profile.hasTravellingAccount ||
          profile.travellingAccount?.userId !== data?.user.id
        ) {
          throw new Error('Missing travelling account');
        }
        setCreated(true);
        void refetch();
      } catch {
        setStep('error');
        return;
      }
    }
    setStep(isHost ? 'switching' : 'idle');
  }

  function completeSwitch() {
    if (step !== 'switching') return;
    setHost(!isHost);
    setStep('idle');
  }

  return {
    isSignedIn,
    isHost,
    isSwitching: step === 'switching',
    switchMode,
    completeSwitch,
    hasTravellingAccount,
    promptCreation() {
      if (isSignedIn && !hasTravellingAccount && step === 'idle') setStep('prompt');
    },
    showPrompt: step === 'prompt' || step === 'creating' || step === 'error',
    isCreating: step === 'creating',
    creationFailed: step === 'error',
    confirmCreation,
    cancelCreation() {
      if (step === 'prompt' || step === 'error') setStep('idle');
    },
  };
}

export const AppModeContext = createContext<ReturnType<
  typeof useAppModeState
> | null>(null);

export function useAppMode() {
  const mode = useContext(AppModeContext);
  if (!mode) throw new Error('AppModeContext is missing');
  return mode;
}
