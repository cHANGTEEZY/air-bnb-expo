import type { ComponentProps, ReactElement, ReactNode } from "react";

import type { HugeiconsIcon } from "@hugeicons/react-native";

export type FabPosition =
  | "top-left"
  | "top-center"
  | "top-right"
  | "center-left"
  | "center"
  | "center-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right";

export type IconData = ComponentProps<typeof HugeiconsIcon>["icon"];

/**
 * Hugeicons icon data, a custom icon element, or a render function that
 * receives the resolved size and color.
 */
export type FabIcon =
  | IconData
  | ReactElement
  | ((props: { size: number; color: string }) => ReactNode);

export type FabShape = "circle" | "pill" | "rounded" | "square";

export type FabFeedback = "highlight" | "ripple" | "scale" | "none";

export type FabVariant = "solid" | "surface" | "transparent";

type FabAlignment = {
  vertical: "top" | "center" | "bottom";
  horizontal: "left" | "center" | "right";
};

export function getFabAlignment(position: FabPosition): FabAlignment {
  return {
    vertical: position.startsWith("top")
      ? "top"
      : position.startsWith("bottom")
        ? "bottom"
        : "center",
    horizontal: position.endsWith("left")
      ? "left"
      : position.endsWith("right")
        ? "right"
        : "center",
  };
}
