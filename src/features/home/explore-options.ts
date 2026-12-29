import BeachIcon from "@hugeicons/core-free-icons/BeachIcon";
import City01Icon from "@hugeicons/core-free-icons/City01Icon";
import CottageIcon from "@hugeicons/core-free-icons/CottageIcon";
import Home01Icon from "@hugeicons/core-free-icons/Home01Icon";
import House02Icon from "@hugeicons/core-free-icons/House02Icon";
import PoolIcon from "@hugeicons/core-free-icons/PoolIcon";

export const categories = [
  ["All stays", Home01Icon],
  ["Cabins", CottageIcon],
  ["Coastal", BeachIcon],
  ["Pools", PoolIcon],
  ["Villas", House02Icon],
  ["City", City01Icon],
] as const;

export const sorts = ["Recommended", "Lowest price", "Highest rating"] as const;

export type CategoryLabel = (typeof categories)[number][0];
export type SortOption = (typeof sorts)[number];
