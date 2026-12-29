import { View } from 'react-native';

type SettingsGapProps = {
  className?: string;
};

export function SettingsGap({ className = 'h-0.5' }: SettingsGapProps) {
  return <View className={`bg-muted/10 ${className}`} />;
}
