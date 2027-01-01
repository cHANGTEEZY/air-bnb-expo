import { useAppMode } from '@/hooks/use-app-mode';
import { useIsFocused } from 'expo-router';
import { StyleSheet } from 'react-native';
import { EaseView, type AnimateProps } from 'react-native-ease';

import { Fab } from '@/components/fab';
import { useAppColorScheme } from '@/hooks/use-app-color-scheme';
import { Exchange01Icon } from '@hugeicons/core-free-icons';

const HIDDEN: AnimateProps = { opacity: 0, translateX: 10, scale: 0.8 };
const VISIBLE: AnimateProps = { opacity: 1, translateX: 0, scale: 1 };

export function SettingsFab() {
  const { isHost, switchMode } = useAppMode();
  const isDark = useAppColorScheme() === 'dark';
  const isVisible = useIsFocused();

  return (
    <EaseView
      pointerEvents="box-none"
      style={[StyleSheet.absoluteFill, { pointerEvents: 'box-none' }]}
      initialAnimate={HIDDEN}
      animate={isVisible ? VISIBLE : HIDDEN}
      transition={{
        type: 'timing',
        duration: 500,
        easing: 'easeOut',
      }}
      transformOrigin={{ y: 1 }}
    >
      <Fab
        position="bottom-center"
        offset={{ y: 8 }}
        shape="pill"
        icon={Exchange01Icon}
        iconSize={18}
        text={isHost ? 'Switch to traveling' : 'Switch to hosting'}
        paddingHorizontal={24}
        paddingVertical={2}
        backgroundColor={isDark ? '#FFFFFF' : '#232225'}
        color={isDark ? '#232225' : '#FFFFFF'}
        style={{
          height: 48,
          gap: 10,
          boxShadow: '0 6px 16px rgba(0, 0, 0, 0.25)',
        }}
        onPress={switchMode}
      />
    </EaseView>
  );
}
