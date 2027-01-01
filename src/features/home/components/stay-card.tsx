import FavouriteIcon from '@hugeicons/core-free-icons/FavouriteIcon';
import StarIcon from '@hugeicons/core-free-icons/StarIcon';
import { HugeiconsIcon } from '@hugeicons/react-native';
import { Image } from 'expo-image';
import { useTheme } from 'expo-router';
import { useEffect, useRef } from 'react';
import {
  Keyboard,
  Pressable,
  Text,
  View,
  type ViewInstance,
} from 'react-native';

import { haptics } from '@/lib/haptics';

import type { StayBounds } from '../stay-transition';
import type { Stay } from '../stays';
import { useTrips } from '../trips';

type StayCardProps = {
  stay: Stay;
  width: number;
  fontScale: number;
  planned?: boolean;
  onPress: (bounds: StayBounds | null) => void;
  registerMeasure?: (
    stayId: string,
    measure: () => Promise<StayBounds | null>,
  ) => () => void;
};

function measureView(view: ViewInstance | null) {
  return new Promise<StayBounds | null>(resolve => {
    if (!view) {
      resolve(null);
      return;
    }
    view.measureInWindow((x, y, width, height) => {
      resolve(width > 0 && height > 0 ? { x, y, width, height } : null);
    });
  });
}

export function StayCard({
  stay,
  width,
  fontScale,
  planned,
  onPress,
  registerMeasure,
}: StayCardProps) {
  const { colors } = useTheme();
  const { saved, toggleSaved, trips } = useTrips();
  const photoRef = useRef<ViewInstance>(null);
  const liked = saved.includes(stay);
  const dates = planned && trips.find(trip => trip.stay === stay)?.dates;

  useEffect(() => {
    if (!registerMeasure) return;
    return registerMeasure(stay.id, () => measureView(photoRef.current));
  }, [registerMeasure, stay.id]);

  return (
    <View style={{ width }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${stay.name} in ${stay.city}, ${dates ? dates + ', $' + stay.price * 2 + ' for 2 nights' : '$' + stay.price + ' per night'}, rated ${stay.rating}`}
        onPress={() => {
          Keyboard.dismiss();
          void measureView(photoRef.current).then(onPress);
        }}
        style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}
      >
        <View ref={photoRef} collapsable={false}>
          <Image
            source={stay.photo}
            contentFit="cover"
            contentPosition={stay.id === 'ridge' ? 'left' : 'center'}
            style={{ width: '100%', aspectRatio: 1, borderRadius: 18 }}
          />
        </View>
        {fontScale <= 1.15 && Number(stay.rating) >= 4.97 && (
          <View className="absolute left-2.5 top-3 rounded-full bg-white px-2 py-1">
            <Text className="text-[10px] font-semibold text-black">
              Guest favorite
            </Text>
          </View>
        )}
        <View className="mt-2 flex-row items-center gap-1">
          <Text
            numberOfLines={1}
            className="flex-1 text-[16px] font-semibold text-foreground"
          >
            {stay.city}
          </Text>
          <HugeiconsIcon
            icon={StarIcon}
            size={13}
            color={colors.text}
            fill={colors.text}
          />
          <Text className="text-[13px] text-foreground">{stay.rating}</Text>
        </View>
        <Text className="mt-0.5 text-sm text-muted" numberOfLines={1}>
          {dates || stay.name}
        </Text>
        <Text className="mt-1 text-sm text-foreground">
          <Text className="font-semibold">
            ${dates ? stay.price * 2 : stay.price}
          </Text>
          {dates ? ' for 2 nights' : ' per night'}
        </Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${liked ? 'Unsave' : 'Save'} ${stay.name}`}
        accessibilityState={{ selected: liked }}
        onPress={() => {
          toggleSaved(stay);
          if (liked) {
            haptics
              .info()
              .showToast({ title: `${stay.name} removed from Saved` });
          } else {
            haptics.success().showToast({ title: `${stay.name} saved` });
          }
        }}
        className="absolute right-0.5 top-0.5 size-11 items-center justify-center"
      >
        <HugeiconsIcon
          icon={FavouriteIcon}
          color="white"
          fill={liked ? '#ed2555' : 'rgba(0,0,0,0.36)'}
          strokeWidth={1.8}
          size={25}
        />
      </Pressable>
    </View>
  );
}
