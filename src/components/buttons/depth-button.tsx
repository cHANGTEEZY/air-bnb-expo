import { HugeiconsIcon } from '@hugeicons/react-native';
import { LinearGradient } from 'expo-linear-gradient';
import {
  isValidElement,
  useEffect,
  type ComponentProps,
  type ReactElement,
  type ReactNode,
} from 'react';
import {
  Platform,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { useCSSVariable } from 'uniwind';
import HapticPressable from '@/components/HapticButton';
import { useAppColorScheme } from '@/hooks/use-app-color-scheme';
import type { HapticConfig } from '@/lib/haptics';

type IconData = ComponentProps<typeof HugeiconsIcon>['icon'];

export type DepthButtonIcon =
  | IconData
  | ReactElement
  | string
  | ((props: { size: number; color: string }) => ReactNode);

export type DepthButtonProps = {
  label: string;
  icon?: DepthButtonIcon;
  children?: ReactNode;
  active?: boolean;
  disabled?: boolean;
  role?: 'button' | 'tab';
  haptic?: HapticConfig;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  onPress: () => void;
};

const LIP = 3;
const ICON_SIZE = 18;
const PRESS_IN_MS = 80;
const RELEASE_MS = 120;
const RELEASE_HOLD_MS = 60;
const HIT_SLOP = { top: 3, bottom: 3 };
const DEFAULT_HAPTIC: HapticConfig = { type: 'selection' };

// Android only draws inset box shadows from API 29.
const HAS_INSET_SHADOW =
  Platform.OS !== 'android' || Number(Platform.Version) >= 29;
const shade = (alpha: number) => `rgba(0,0,0,${alpha})`;
const light = (alpha: number) => `rgba(255,255,255,${alpha})`;

// Theme classes supply the fills; gradients and shadows supply the depth.
const APPEARANCE = {
  light: {
    plate: 'bg-border',
    face: 'bg-surface',
    rim: 'border-border',
    shadow: '0 2px 4px rgba(0,0,0,0.08)',
    raised: [shade(0), shade(0.035)],
    well: 'bg-default',
    wellShade: shade(0.055),
    selectedWellShade: light(0.15),
    wellShadow:
      'inset 0 5px 8px rgba(0,0,0,0.24), inset 0 1px 2px rgba(0,0,0,0.16), inset 0 -1px 2px rgba(255,255,255,0.85)',
    wellFallback: [shade(0.28), shade(0.07), shade(0)],
    wellTopShadow: '0 -2px 6px -1px rgba(0,0,0,0.10)',
    fallback: '#232225',
  },
  dark: {
    plate: 'bg-surface',
    face: 'bg-surface-tertiary',
    rim: 'border-foreground/10',
    shadow: '0 2px 4px rgba(0,0,0,0.35)',
    raised: [light(0.06), light(0)],
    well: 'bg-surface-tertiary',
    wellShade: shade(0.1),
    wellShadow:
      'inset 0 4px 7px rgba(0,0,0,0.7), inset 0 1px 3px rgba(0,0,0,0.5), inset 0 -1px 1px rgba(255,255,255,0.14)',
    wellFallback: [shade(0.6), shade(0.15), shade(0)],
    fallback: '#fcfcfc',
  },
} as const;

function DepthButtonGlyph({
  icon,
  color,
}: {
  icon: DepthButtonIcon;
  color: string;
}) {
  if (typeof icon === 'function') return icon({ size: ICON_SIZE, color });
  if (typeof icon === 'string') return <Text style={styles.glyph}>{icon}</Text>;
  if (isValidElement(icon)) return icon;

  return (
    <HugeiconsIcon
      icon={icon}
      size={ICON_SIZE}
      color={color}
      strokeWidth={1.75}
    />
  );
}

export function DepthButton({
  label,
  icon,
  children,
  active = false,
  disabled = false,
  role = 'button',
  haptic = DEFAULT_HAPTIC,
  style,
  testID,
  onPress,
}: DepthButtonProps) {
  const appearance = APPEARANCE[useAppColorScheme()];
  const foreground = useCSSVariable('--color-foreground');
  const iconColor =
    typeof foreground === 'string' && foreground
      ? foreground
      : appearance.fallback;

  const touch = useSharedValue(0);
  const selected = useSharedValue(active);

  useEffect(() => {
    selected.set(active);
  }, [active, selected]);

  useEffect(() => {
    if (disabled) touch.set(0);
  }, [disabled, touch]);

  // Resolve the target before animating so press and selection can't compete.
  const isDown = useDerivedValue(() => touch.get() === 1 || selected.get());
  const depth = useDerivedValue(() => {
    const down = isDown.get();
    return withTiming(down ? 1 : 0, {
      duration: down ? PRESS_IN_MS : RELEASE_MS,
    });
  });

  const faceMotionStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: LIP * depth.get() }],
  }));
  const raisedShadowStyle = useAnimatedStyle(() => ({
    opacity: 1 - depth.get(),
  }));
  const insetFaceStyle = useAnimatedStyle(() => ({
    opacity: depth.get(),
  }));

  function handlePressIn() {
    touch.set(1);
  }

  function handlePressOut() {
    // Give the parent's active prop a moment to take over on a selection tap.
    touch.set(withDelay(RELEASE_HOLD_MS, withTiming(0, { duration: 0 })));
  }

  return (
    <HapticPressable
      accessibilityRole={role}
      accessibilityLabel={label}
      accessibilityState={{ selected: active, disabled }}
      disabled={disabled}
      hitSlop={HIT_SLOP}
      haptic={haptic}
      hapticTrigger="onPress"
      testID={testID}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[styles.button, disabled && styles.disabled, style]}
    >
      {/* Keep the outer shadow outside the clipped face. */}
      {'wellTopShadow' in appearance && (
        <Animated.View
          style={[
            styles.plate,
            insetFaceStyle,
            { boxShadow: appearance.wellTopShadow },
          ]}
        />
      )}
      {/* Stationary base. The moving face reveals less of it as it sinks. */}
      <Animated.View style={[styles.plate, raisedShadowStyle]}>
        <View
          className={`flex-1 rounded-full ${appearance.plate}`}
          style={{ boxShadow: appearance.shadow }}
        />
      </Animated.View>
      <View className={appearance.plate} style={styles.plate} />
      <Animated.View style={[styles.face, faceMotionStyle]}>
        <View className={appearance.face} style={styles.fill}>
          <LinearGradient colors={appearance.raised} style={styles.fill} />
          <View className={`border ${appearance.rim}`} style={styles.rim} />
        </View>
        {/* The pressed and selected states share the same recessed layer. */}
        <Animated.View style={[styles.fill, insetFaceStyle]}>
          <View className={appearance.well} style={styles.fill} />
          <View
            style={[
              styles.fill,
              {
                backgroundColor:
                  active && 'selectedWellShade' in appearance
                    ? appearance.selectedWellShade
                    : appearance.wellShade,
              },
            ]}
          />
          <View
            style={[
              styles.rim,
              HAS_INSET_SHADOW && { boxShadow: appearance.wellShadow },
            ]}
          >
            {HAS_INSET_SHADOW ? null : (
              <LinearGradient
                colors={appearance.wellFallback}
                locations={[0, 0.3, 0.6]}
                style={styles.fill}
              />
            )}
          </View>
        </Animated.View>
        {/* Keep SVG icons above the absolute layers on web. */}
        <View style={styles.content}>
          {children ?? (
            <>
              {icon ? <DepthButtonGlyph icon={icon} color={iconColor} /> : null}
              <Text
                numberOfLines={1}
                className="shrink text-sm font-semibold text-foreground"
              >
                {label}
              </Text>
            </>
          )}
        </View>
      </Animated.View>
    </HapticPressable>
  );
}

const FILL = {
  position: 'absolute',
  top: 0,
  right: 0,
  bottom: 0,
  left: 0,
} as const;

const styles = StyleSheet.create({
  button: {
    alignSelf: 'flex-start',
    maxWidth: '100%',
    paddingBottom: LIP,
    borderRadius: 999,
  },
  disabled: { opacity: 0.5 },
  fill: FILL,
  plate: { ...FILL, top: LIP, borderRadius: 999, pointerEvents: 'none' },
  rim: { ...FILL, borderRadius: 999 },
  face: {
    minHeight: 38,
    borderRadius: 999,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
    paddingVertical: 6,
    pointerEvents: 'none',
  },
  content: {
    maxWidth: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  glyph: { fontSize: 16, lineHeight: 20 },
});
