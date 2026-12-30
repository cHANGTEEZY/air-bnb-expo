import { Pressable, View } from "react-native";
import { EaseView } from "react-native-ease/uniwind";
import { useCSSVariable } from "uniwind";

import HapticPressable from "@/components/HapticButton";
import { useAppColorScheme } from "@/hooks/use-app-color-scheme";

import { Typography } from "heroui-native/text";

import { FAB_ITEM_SIZE, FAB_OPEN_TRANSITION, FAB_STAGGER_MS } from "./constants";
import { useFabContext } from "./FabContext";
import { FabIconView } from "./FabIconView";
import { getFabAlignment, type FabIcon } from "./types";

export type FabItemProps = {
  /** Hugeicons icon data, a custom element, or a render function. */
  icon: FabIcon;
  /** Optional label pill shown on the inner side of the icon. */
  label?: string;
  onPress: () => void;
  testID?: string;
};

/**
 * Internal props injected by `<Fab>` when cloning its children, so each item
 * knows its stack position without the consumer having to pass one.
 */
export type InternalFabItemProps = FabItemProps & {
  __index?: number;
  __count?: number;
};

export function FabItem({
  icon,
  label,
  onPress,
  testID,
  __index = 0,
  __count = 1,
}: InternalFabItemProps) {
  const { open, position, itemInset, closeMenu } = useFabContext();
  const { horizontal } = getFabAlignment(position);
  const isCentered = horizontal === "center";
  const scheme = useAppColorScheme();
  const surfaceForeground = useCSSVariable("--color-surface-foreground");
  const iconColor =
    typeof surfaceForeground === "string"
      ? surfaceForeground
      : scheme === "dark"
        ? "#ffffff"
        : "#232225";

  const delay = open
    ? __index * FAB_STAGGER_MS
    : (__count - 1 - __index) * FAB_STAGGER_MS;

  const handlePress = () => {
    onPress();
    closeMenu();
  };

  const pointerEvents = open ? (isCentered ? "box-none" : "auto") : "none";

  // The icon button carries the accessible name, so the label is a pointer-only shortcut.
  const labelPill = label ? (
    <Pressable
      accessible={false}
      importantForAccessibility="no-hide-descendants"
      aria-hidden
      tabIndex={-1}
      onPress={handlePress}
      className="rounded-full bg-surface px-3 py-1.5 shadow-surface"
      style={{ borderCurve: "continuous" }}
    >
      <Typography
        type="body-sm"
        weight="medium"
        className="text-foreground"
      >
        {label}
      </Typography>
    </Pressable>
  ) : null;

  const button = (
    <HapticPressable
      accessibilityRole="button"
      accessibilityLabel={label}
      // Collapsed items stay mounted for the exit animation.
      aria-hidden={!open}
      importantForAccessibility={open ? "auto" : "no-hide-descendants"}
      tabIndex={open ? 0 : -1}
      testID={testID}
      haptic={{ type: "selection" }}
      onPress={handlePress}
      className="items-center justify-center rounded-full bg-surface shadow-surface"
      style={{
        width: FAB_ITEM_SIZE,
        height: FAB_ITEM_SIZE,
        borderCurve: "continuous",
      }}
    >
      <FabIconView icon={icon} size={22} color={iconColor} strokeWidth={1.75} />
    </HapticPressable>
  );

  return (
    <EaseView
      pointerEvents={pointerEvents}
      style={{
        // Repeated in `style` because EaseView drops the prop on web.
        pointerEvents,
        // The label comes first in the tree, so this keeps it on the inner side.
        flexDirection: horizontal === "left" ? "row-reverse" : "row",
        alignItems: "center",
        alignSelf: isCentered ? "stretch" : undefined,
        marginLeft: horizontal === "left" ? itemInset : 0,
        marginRight: horizontal === "right" ? itemInset : 0,
        gap: 10,
      }}
      initialAnimate={{ opacity: 0, scale: 0.6, translateY: 10 }}
      animate={{
        opacity: open ? 1 : 0,
        scale: open ? 1 : 0.6,
        translateY: open ? 0 : 10,
      }}
      transition={{ ...FAB_OPEN_TRANSITION, delay }}
    >
      {isCentered ? (
        <>
          {/* Equal side slots keep the icon lined up with the main button. */}
          <View
            pointerEvents="box-none"
            style={{ flex: 1, alignItems: "flex-end" }}
          >
            {labelPill}
          </View>
          {button}
          <View pointerEvents="none" style={{ flex: 1 }} />
        </>
      ) : (
        <>
          {labelPill}
          {button}
        </>
      )}
    </EaseView>
  );
}
