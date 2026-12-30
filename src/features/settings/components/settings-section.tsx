import { createContext, use, type ReactNode } from "react";
import { View } from "react-native";

import { ListGroup } from "heroui-native/list-group";
import { Typography } from "heroui-native/text";

const SettingsSectionFormlessContext = createContext(false);

export function useSettingsSectionFormless() {
  return use(SettingsSectionFormlessContext);
}

type SettingsSectionProps = {
  title?: string;
  description?: string;
  children: ReactNode;
  className?: string;
  formless?: boolean;
};

export function SettingsSection({
  title,
  description,
  children,
  className,
  formless = false,
}: SettingsSectionProps) {
  return (
    <SettingsSectionFormlessContext value={formless}>
      <View className={formless ? "gap-2 p-0 m-0" : "gap-2"}>
        {title || description ? (
          <View className={formless ? "gap-0.5 p-0 m-0" : "gap-0.5 px-3"}>
            {title ? (
              <Typography
                type="h5"
                weight="medium"
                className="text-muted"
                accessibilityRole="header"
              >
                {title}
              </Typography>
            ) : null}
            {description ? (
              <Typography type="body-xs" className="text-muted/80">
                {description}
              </Typography>
            ) : null}
          </View>
        ) : null}
        <ListGroup
          variant={formless ? "transparent" : "default"}
          className={[
            "overflow-hidden",
            formless
              ? "m-0 rounded-none bg-transparent p-0 shadow-none"
              : "rounded-4xl",
            className,
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {children}
        </ListGroup>
      </View>
    </SettingsSectionFormlessContext>
  );
}
