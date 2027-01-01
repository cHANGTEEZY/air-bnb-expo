import Exchange01Icon from '@hugeicons/core-free-icons/Exchange01Icon';
import { useTheme } from 'expo-router';
import { View } from 'react-native';

import { Fab } from '@/components/fab';
import { useAppMode } from '@/hooks/use-app-mode';
import HostMenu from './screens/host';
import TravellerProfile from './screens/traveller';

export default function Settings() {
  const { isHost, isSignedIn, switchMode, isSwitching } = useAppMode();
  const { dark } = useTheme();

  return (
    <View style={{ flex: 1 }}>
      {isHost ? <HostMenu /> : <TravellerProfile />}
      {isSignedIn && (
        <Fab
          position="bottom-center"
          offset={{ y: 8 }}
          icon={Exchange01Icon}
          iconSize={18}
          text={isHost ? 'Switch to travelling' : 'Switch to hosting'}
          paddingHorizontal={24}
          paddingVertical={2}
          backgroundColor={dark ? '#FFFFFF' : '#232225'}
          color={dark ? '#232225' : '#FFFFFF'}
          style={{
            height: 48,
            gap: 10,
            boxShadow: '0 6px 16px rgba(0, 0, 0, 0.25)',
          }}
          disabled={isSwitching}
          onPress={switchMode}
        />
      )}
    </View>
  );
}
