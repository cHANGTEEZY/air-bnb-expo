import * as Haptics from 'expo-haptics';
import type { ToastShowConfig } from 'heroui-native/toast';
import { Platform } from 'react-native';

export type HapticConfig =
  | { type: 'selection' }
  | { type: 'impact'; style?: Haptics.ImpactFeedbackStyle }
  | { type: 'notification'; style?: Haptics.NotificationFeedbackType }
  | { type: 'custom'; action: () => Promise<void> | void }
  | { type: 'none' };

const DEFAULT_HAPTIC: HapticConfig = {
  type: 'impact',
  style: Haptics.ImpactFeedbackStyle.Medium,
};

let hapticsUnavailableWarned = false;

function isHapticsUnavailableError(error: unknown): boolean {
  const message = error instanceof Error ? error.message : String(error);
  return /not available|native module|linked/i.test(message);
}

export async function runHaptic(
  config: HapticConfig = DEFAULT_HAPTIC,
): Promise<void> {
  if (Platform.OS === 'web') return;

  try {
    switch (config.type) {
      case 'selection': {
        await Haptics.selectionAsync();
        return;
      }
      case 'impact': {
        await Haptics.impactAsync(
          config.style ?? Haptics.ImpactFeedbackStyle.Medium,
        );
        return;
      }
      case 'notification': {
        const style = config.style ?? Haptics.NotificationFeedbackType.Success;
        if (
          Platform.OS === 'android' &&
          Platform.Version >= 30 &&
          style !== Haptics.NotificationFeedbackType.Warning
        ) {
          await Haptics.performAndroidHapticsAsync(
            style === Haptics.NotificationFeedbackType.Success
              ? Haptics.AndroidHaptics.Confirm
              : Haptics.AndroidHaptics.Reject,
          );
        } else {
          await Haptics.notificationAsync(style);
        }
        return;
      }
      case 'custom': {
        await config.action();
        return;
      }
      case 'none':
      default: {
        return;
      }
    }
  } catch (error) {
    if (isHapticsUnavailableError(error)) {
      if (__DEV__ && !hapticsUnavailableWarned) {
        hapticsUnavailableWarned = true;
        console.warn(
          '[haptics] Native feedback is unavailable on this device.',
        );
      }
      return;
    }
    throw error;
  }
}

type ShowToast = (config: ToastShowConfig) => void;
let showBoundToast: ShowToast | undefined;

// HeroUI exposes its toast manager through React. Bind it once for plain function callers.
export function bindHapticsToast(show: ShowToast) {
  showBoundToast = show;
  return () => {
    if (showBoundToast === show) showBoundToast = undefined;
  };
}

type HapticToastOptions = Omit<ToastShowConfig, 'label'> & { title?: string };

function play(config: HapticConfig, defaults: ToastShowConfig) {
  void runHaptic(config).catch(error => {
    if (__DEV__) console.warn('[haptics]', error);
  });

  return {
    showToast({ title = defaults.label, ...options }: HapticToastOptions = {}) {
      showBoundToast?.({ ...defaults, ...options, label: title });
    },
  };
}

function selection() {
  return play(
    { type: 'selection' },
    { variant: 'default', label: 'Information', duration: 2500 },
  );
}

export const haptics = {
  success() {
    return play(
      { type: 'notification', style: Haptics.NotificationFeedbackType.Success },
      { variant: 'success', label: 'Success', duration: 2500 },
    );
  },

  error() {
    return play(
      { type: 'notification', style: Haptics.NotificationFeedbackType.Error },
      { variant: 'danger', label: 'Something went wrong', duration: 4000 },
    );
  },

  info: selection,
  selection,
};
