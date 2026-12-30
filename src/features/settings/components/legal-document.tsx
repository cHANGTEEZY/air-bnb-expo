import { ScrollView, View } from "react-native";

import { Typography } from "heroui-native/text";

import { type LegalContent } from "../lib/legal-content";

export function LegalDocument({ content }: { content: LegalContent }) {
  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ padding: 20, paddingBottom: 40, gap: 24 }}
    >
      <View className="gap-3">
        <Typography type="body-sm" color="muted">
          Last updated: {content.lastUpdated}
        </Typography>
        <View className="rounded-2xl bg-surface-secondary p-4">
          <Typography type="body-sm">
            This is sample content for demonstration only. It is not a real
            legal agreement.
          </Typography>
        </View>
      </View>
      {content.sections.map((section, index) => (
        <View key={section.heading} className="gap-2">
          <Typography type="h5" accessibilityRole="header">
            {index + 1}. {section.heading}
          </Typography>
          <Typography type="body" color="muted">
            {section.body}
          </Typography>
        </View>
      ))}
    </ScrollView>
  );
}
