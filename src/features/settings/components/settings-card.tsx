import {
  Children,
  createContext,
  isValidElement,
  use,
  type ReactNode,
} from "react";
import { Text, View } from "react-native";

import { Image, type ImageProps } from "expo-image";
import { PressableFeedback } from "heroui-native";

type SettingsCardOrientation = "vertical" | "horizontal";

type SettingsCardContextValue = {
  orientation: SettingsCardOrientation;
  formless: boolean;
};

const SettingsCardContext = createContext<SettingsCardContextValue | null>(
  null,
);

function useSettingsCard() {
  const value = use(SettingsCardContext);
  if (!value) {
    throw new Error("SettingsCard parts must be used inside SettingsCard");
  }
  return value;
}

type SettingsCardProps = {
  children: ReactNode;
  orientation?: SettingsCardOrientation;
  onPress?: () => void;
  className?: string;
  accessibilityLabel?: string;
  formless?: boolean;
};

const cardClipStyle = {
  borderCurve: "continuous" as const,
  overflow: "hidden" as const,
};

function SettingsCardRoot({
  children,
  orientation = "vertical",
  onPress,
  className,
  accessibilityLabel,
  formless = false,
}: SettingsCardProps) {
  const isHorizontal = orientation === "horizontal";
  const fillRow = !isHorizontal;
  const chromeClassName = formless
    ? "bg-transparent"
    : "overflow-hidden rounded-4xl bg-surface";
  const chromeStyle = formless
    ? { overflow: "hidden" as const }
    : cardClipStyle;
  const badges: ReactNode[] = [];
  const body: ReactNode[] = [];

  Children.forEach(children, (child) => {
    if (isValidElement(child) && child.type === SettingsCardBadge) {
      badges.push(child);
      return;
    }
    body.push(child);
  });

  const card = (
    <View
      className={[
        formless ? "m-0 bg-transparent p-0" : "bg-surface",
        isHorizontal
          ? formless
            ? "flex-row items-center gap-3"
            : "flex-row items-center gap-3 px-4 py-0.5"
          : formless
            ? "min-h-56 items-center justify-end"
            : "min-h-56 items-center justify-end pb-4",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{
        width: "100%",
        flex: fillRow ? 1 : undefined,
      }}
    >
      {body}
    </View>
  );

  const content = (
    <SettingsCardContext value={{ orientation, formless }}>
      {card}
    </SettingsCardContext>
  );

  const frameStyle = {
    position: "relative" as const,
    overflow: "visible" as const,
    ...(fillRow ? { flex: 1, minWidth: 0 } : null),
  };

  const surface = onPress ? (
    <PressableFeedback
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      className={[chromeClassName, formless ? "m-0 p-0" : null]
        .filter(Boolean)
        .join(" ")}
      style={{
        ...chromeStyle,
        flex: fillRow ? 1 : undefined,
        width: "100%",
      }}
    >
      {content}
      <PressableFeedback.Ripple
        className={formless ? "overflow-hidden" : "overflow-hidden rounded-4xl"}
        styles={{ container: chromeStyle }}
        animation={{
          progress: { baseDuration: 140 },
        }}
      />
    </PressableFeedback>
  ) : (
    <View
      className={[chromeClassName, formless ? "m-0 p-0" : null]
        .filter(Boolean)
        .join(" ")}
      style={{
        ...chromeStyle,
        flex: fillRow ? 1 : undefined,
        width: "100%",
      }}
    >
      {content}
    </View>
  );

  return (
    <View style={frameStyle}>
      <View
        className={
          formless
            ? "m-0 bg-transparent p-0"
            : "rounded-4xl bg-surface shadow-surface"
        }
        style={{
          borderCurve: formless ? undefined : "continuous",
          flex: fillRow ? 1 : undefined,
          width: "100%",
        }}
      >
        {surface}
      </View>
      {badges}
    </View>
  );
}

type SettingsCardMediaProps = {
  source: ImageProps["source"];
};

function SettingsCardMedia({ source }: SettingsCardMediaProps) {
  const { orientation } = useSettingsCard();
  const size = orientation === "horizontal" ? 100 : 136;

  return (
    <Image
      source={source}
      contentFit="contain"
      accessibilityIgnoresInvertColors
      accessible={false}
      style={{ width: size, height: size }}
    />
  );
}

type SettingsCardContentProps = {
  children: ReactNode;
  className?: string;
};

function SettingsCardContent({
  children,
  className,
}: SettingsCardContentProps) {
  return (
    <View
      className={["min-w-0 flex-1 gap-1", className].filter(Boolean).join(" ")}
    >
      {children}
    </View>
  );
}

type SettingsCardTitleProps = {
  children: ReactNode;
  className?: string;
};

function SettingsCardTitle({ children, className }: SettingsCardTitleProps) {
  const { orientation, formless } = useSettingsCard();

  return (
    <Text
      className={[
        "text-lg font-semibold leading-7 text-foreground",
        orientation === "vertical"
          ? formless
            ? "text-center"
            : "mt-2 text-center"
          : "text-left",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </Text>
  );
}

type SettingsCardDescriptionProps = {
  children: ReactNode;
  className?: string;
};

function SettingsCardDescription({
  children,
  className,
}: SettingsCardDescriptionProps) {
  return (
    <Text
      className={["text-sm leading-6 text-muted", className]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </Text>
  );
}

type SettingsCardBadgeProps = {
  children: ReactNode;
  className?: string;
};

function SettingsCardBadge({ children, className }: SettingsCardBadgeProps) {
  return (
    <View
      className={["rounded-full shadow-surface", className]
        .filter(Boolean)
        .join(" ")}
      style={{
        position: "absolute",
        top: -10,
        right: 14,
        zIndex: 10,
        backgroundColor: "#3E5270",
        borderCurve: "continuous",
      }}
    >
      <Text className="text-[11px] font-semibold uppercase tracking-wide text-white">
        {children}
      </Text>
    </View>
  );
}

export const SettingsCard = Object.assign(SettingsCardRoot, {
  Media: SettingsCardMedia,
  Content: SettingsCardContent,
  Title: SettingsCardTitle,
  Description: SettingsCardDescription,
  Badge: SettingsCardBadge,
});
