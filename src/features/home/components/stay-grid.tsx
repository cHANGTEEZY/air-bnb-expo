import { useState, type ReactNode } from "react";
import { FlatList, View, useWindowDimensions } from "react-native";

import { StayDetails } from "../stay-details";
import type { Stay } from "../stays";
import { StayCard } from "./stay-card";

type StayGridProps = {
  data: Stay[];
  header?: ReactNode;
  planned?: boolean;
  empty: ReactNode;
};

export function StayGrid({ data, header, planned, empty }: StayGridProps) {
  const { width, fontScale } = useWindowDimensions();
  const columns = Math.max(1, Math.min(5, Math.floor(width / Math.max(175, 155 * fontScale))));
  const [selected, setSelected] = useState<Stay | null>(null);

  return (
    <>
      <FlatList
        key={columns}
        numColumns={columns}
        data={data}
        contentInsetAdjustmentBehavior="automatic"
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          paddingHorizontal: 18,
          paddingBottom: 28,
          paddingTop: header ? 0 : 12,
        }}
        columnWrapperStyle={columns > 1 ? { gap: 14 } : undefined}
        ListHeaderComponent={header ? <View>{header}</View> : undefined}
        ItemSeparatorComponent={() => <View style={{ height: 22 }} />}
        ListEmptyComponent={<View>{empty}</View>}
        keyExtractor={(stay) => stay.id}
        renderItem={({ item: stay }) => (
          <StayCard
            stay={stay}
            width={(width - 36 - (columns - 1) * 14) / columns}
            fontScale={fontScale}
            planned={planned}
            onPress={() => setSelected(stay)}
          />
        )}
      />
      {selected && <StayDetails stay={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
