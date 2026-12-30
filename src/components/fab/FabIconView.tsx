import { HugeiconsIcon } from "@hugeicons/react-native";
import { isValidElement } from "react";

import type { FabIcon } from "./types";

type FabIconViewProps = {
  icon: FabIcon;
  size: number;
  color: string;
  strokeWidth: number;
};

/** Renders any accepted `FabIcon` form. */
export function FabIconView({ icon, size, color, strokeWidth }: FabIconViewProps) {
  if (typeof icon === "function") return icon({ size, color });
  if (isValidElement(icon)) return icon;

  return (
    <HugeiconsIcon
      icon={icon}
      size={size}
      color={color}
      strokeWidth={strokeWidth}
    />
  );
}
