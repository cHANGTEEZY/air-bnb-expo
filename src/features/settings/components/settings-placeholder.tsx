import { ScrollView } from "react-native";

import { Typography } from "heroui-native/text";

export function SettingsPlaceholder({ message }: { message: string }) {
  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ padding: 20, gap: 8 }}
    >
      <Typography type="h5">Coming soon</Typography>
      <Typography type="body" color="muted">
        {message}
      </Typography>
    </ScrollView>
  );
}
