import { haptics } from '@/lib/haptics';
import { useTheme } from 'expo-router';
import LottieView from 'lottie-react-native';
import { useCallback, useEffect, useRef } from 'react';
import { AccessibilityInfo, Modal, StyleSheet, Text, View } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';

const logo = require('@/assets/animations/airbnb-logo.json');
const logoSpeed = 1;
const playbackMs = ((logo.op - logo.ip) / logo.fr / logoSpeed) * 1000;

export function ModeTransition({
  toHost,
  onComplete,
}: {
  toHost: boolean;
  onComplete: () => void;
}) {
  const { colors, dark } = useTheme();
  const backgroundColor = dark ? colors.background : '#FFF5F0';
  const target = toHost ? 'hosting' : 'travelling';
  const label = 'Switching to ' + target;
  const reducedMotion = useReducedMotion();

  const completed = useRef(false);
  const finish = useCallback(() => {
    if (completed.current) return;
    completed.current = true;
    onComplete();
    haptics.success().showToast({
      title: 'hello',
    });
  }, [onComplete]);

  useEffect(() => {
    if (reducedMotion) {
      finish();
      return;
    }
    // Recover if the native player never reports completion.
    const timeout = setTimeout(finish, playbackMs + 2000);
    return () => clearTimeout(timeout);
  }, [finish, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <Modal
      visible
      animationType="none"
      backdropColor={backgroundColor}
      onShow={() => AccessibilityInfo.announceForAccessibility(label)}
      onRequestClose={() => {}}
    >
      <View style={[s.cover, { backgroundColor }]}>
        <LottieView
          source={logo}
          style={s.logo}
          autoPlay
          loop={false}
          speed={logoSpeed}
          onAnimationFinish={cancelled => {
            if (!cancelled) finish();
          }}
          onAnimationFailure={finish}
        />
        <Text style={[s.coverTitle, { color: colors.text }]}>{label}</Text>
      </View>
    </Modal>
  );
}

const s = StyleSheet.create({
  cover: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    gap: 8,
  },
  logo: { width: 180, height: 180 },
  coverTitle: {
    fontSize: 16,
    fontWeight: '400',
    textAlign: 'center',
  },
});
