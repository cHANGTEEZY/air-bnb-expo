import { type ComponentProps } from "react";
import { ScrollView } from "react-native";

import { router, type Href } from "expo-router";

import { useAppColorScheme } from "@/hooks/use-app-color-scheme";

import { SettingsRow } from "./settings-row";
import { SettingsSection } from "./settings-section";

export type SettingsMenuItem = {
  title: string;
  icon: NonNullable<ComponentProps<typeof SettingsRow>["icon"]>;
  href: Href;
};

export function SettingsMenu({ items }: { items: SettingsMenuItem[] }) {
  const iconColor = useAppColorScheme() === "light" ? "black" : "white";

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ padding: 20 }}
    >
      <SettingsSection formless>
        {items.map((item) => (
          <SettingsRow
            key={item.title}
            title={item.title}
            icon={item.icon}
            // SettingsRow only shows the icon when a background is set; formless rows hide it.
            iconBackground="transparent"
            iconColor={iconColor}
            onPress={() => router.push(item.href)}
          />
        ))}
      </SettingsSection>
    </ScrollView>
  );
}
