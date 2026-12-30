import { PlusSignIcon } from '@hugeicons/core-free-icons';
import { usePathname } from 'expo-router';
import { PressableFeedback } from 'heroui-native/pressable-feedback';
import { Typography } from 'heroui-native/text';
import {
  Children,
  cloneElement,
  isValidElement,
  useMemo,
  useState,
  type ReactElement,
  type ReactNode,
} from 'react';
import {
  Pressable,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { EaseView } from 'react-native-ease/uniwind';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useCSSVariable } from 'uniwind';

import { useAppColorScheme } from '@/hooks/use-app-color-scheme';
import { runHaptic } from '@/lib/haptics';

import {
  FAB_BACKDROP_TRANSITION,
  FAB_EDGE_MARGIN,
  FAB_HEADER_INSET,
  FAB_ITEM_GAP,
  FAB_ITEM_SIZE,
  FAB_MAIN_SIZE,
  FAB_OPEN_TRANSITION,
  FAB_PRESSED_SCALE,
  FAB_SHAPE_RADIUS,
  FAB_TAB_BAR_INSET,
  FAB_TEXT_GAP,
  FAB_TEXT_PADDING,
} from './constants';
import { FabContext } from './FabContext';
import { FabIconView } from './FabIconView';
import { FabItem, type InternalFabItemProps } from './FabItem';
import {
  getFabAlignment,
  type FabFeedback,
  type FabIcon,
  type FabPosition,
  type FabShape,
  type FabVariant,
} from './types';

const VARIANTS = {
  solid: {
    background: 'bg-accent',
    text: 'text-accent-foreground',
    colorVar: '--color-accent-foreground',
    fallback: { light: '#ffffff', dark: '#211219' },
  },
  surface: {
    background: 'bg-surface',
    text: 'text-surface-foreground',
    colorVar: '--color-surface-foreground',
    fallback: { light: '#232225', dark: '#ffffff' },
  },
  transparent: {
    background: '',
    text: 'text-foreground',
    colorVar: '--color-foreground',
    fallback: { light: '#232225', dark: '#ffffff' },
  },
} as const;

export type FabProps = {
  position?: FabPosition;
  hiddenOnScreens?: string[];
  offset?: { x?: number; y?: number };
  avoidHeader?: boolean;
  avoidTabBar?: boolean;
  icon?: FabIcon;
  iconSize?: number;
  openIcon?: FabIcon;
  text?: string;
  onPress?: () => void;
  children?: ReactNode;
  size?: number;
  shape?: FabShape;
  borderRadius?: number;
  padding?: number;
  paddingHorizontal?: number;
  paddingVertical?: number;
  variant?: FabVariant;
  backgroundColor?: string;
  color?: string;
  shadow?: boolean;
  feedback?: FabFeedback;
  pressedScale?: number;
  className?: string;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  disabled?: boolean;
  testID?: string;
};

function isScreenHidden(pathname: string, hiddenOnScreens?: string[]): boolean {
  if (!hiddenOnScreens?.length) return false;

  return hiddenOnScreens.some(name => {
    const withSlash = name.startsWith('/') ? name : `/${name}`;
    return (
      pathname === name ||
      pathname === withSlash ||
      pathname.endsWith(withSlash)
    );
  });
}

export function Fab({
  position = 'bottom-right',
  hiddenOnScreens,
  offset,
  avoidHeader = true,
  avoidTabBar = true,
  icon,
  iconSize,
  openIcon,
  text,
  onPress,
  children,
  size,
  shape,
  borderRadius,
  padding,
  paddingHorizontal,
  paddingVertical,
  variant = 'solid',
  backgroundColor,
  color,
  shadow,
  feedback = 'highlight',
  pressedScale = FAB_PRESSED_SCALE,
  className,
  style,
  accessibilityLabel,
  disabled = false,
  testID,
}: FabProps) {
  const pathname = usePathname();
  const insets = useSafeAreaInsets();
  const scheme = useAppColorScheme();
  const variantStyle = VARIANTS[variant];
  const themeColor = useCSSVariable(variantStyle.colorVar);
  const iconColor =
    color ??
    (typeof themeColor === 'string'
      ? themeColor
      : variantStyle.fallback[scheme]);

  const [open, setOpen] = useState(false);

  // Collapse the menu if the route changes while it's open, so it never
  // reappears expanded on the next screen. Adjusted during render (rather
  // than in an effect) to avoid an extra cascading render.
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    if (open) setOpen(false);
  }

  const items = useMemo(
    () => Children.toArray(children).filter(isValidElement),
    [children],
  );
  const isMenuMode = items.length > 0;
  const { vertical, horizontal } = getFabAlignment(position);
  const isMiddle = vertical === 'center';
  // Menus open upward unless the button sits at the top of the screen.
  const expandsUp = vertical !== 'top';
  const alignItems =
    horizontal === 'left'
      ? 'flex-start'
      : horizontal === 'right'
        ? 'flex-end'
        : 'center';

  const hasText = Boolean(text);
  const resolvedIcon = icon ?? (hasText ? undefined : PlusSignIcon);
  const resolvedShape = shape ?? (hasText ? 'pill' : 'circle');
  const hidden = isScreenHidden(pathname, hiddenOnScreens);

  if (hidden) {
    return null;
  }

  const closeMenu = () => setOpen(false);

  const handlePressIn = () => {
    runHaptic({ type: isMenuMode ? 'selection' : 'impact' }).catch(error => {
      if (__DEV__) console.warn('[haptics]', error);
    });
  };

  const handleMainPress = () => {
    if (isMenuMode) {
      setOpen(prev => !prev);
    } else {
      onPress?.();
    }
  };

  const offsetX = offset?.x ?? 0;
  const offsetY = offset?.y ?? 0;

  const anchorStyle: ViewStyle = {
    top:
      insets.top +
      (avoidHeader ? FAB_HEADER_INSET : 0) +
      FAB_EDGE_MARGIN +
      (vertical === 'bottom' ? 0 : offsetY),
    bottom:
      insets.bottom +
      (avoidTabBar ? (FAB_TAB_BAR_INSET ?? 0) : 0) +
      FAB_EDGE_MARGIN +
      (vertical === 'bottom' ? offsetY : isMiddle ? -offsetY : 0),
    left:
      insets.left + FAB_EDGE_MARGIN + (horizontal === 'right' ? 0 : offsetX),
    right:
      insets.right +
      FAB_EDGE_MARGIN +
      (horizontal === 'right'
        ? offsetX
        : horizontal === 'center'
          ? -offsetX
          : 0),
    flexDirection: expandsUp ? 'column-reverse' : 'column',
    alignItems,
    gap: FAB_ITEM_GAP,
  };

  const padX = paddingHorizontal ?? padding;
  const padY = paddingVertical ?? padding;
  const hasCustomPadding = padX !== undefined || padY !== undefined;
  const isCircle = resolvedShape === 'circle';
  const isStacked = isCircle && hasText;

  const fitsContent = padX !== undefined && padY !== undefined;
  const boxSize = size ?? (fitsContent ? undefined : FAB_MAIN_SIZE);

  let boxStyle: ViewStyle;
  if (isStacked) {
    boxStyle = hasCustomPadding
      ? { minWidth: boxSize, minHeight: boxSize, aspectRatio: 1, gap: 2 }
      : { width: boxSize, height: boxSize, padding: 6, gap: 2 };
  } else if (hasText || hasCustomPadding) {
    boxStyle = {
      flexDirection: 'row',
      gap: FAB_TEXT_GAP,
      maxWidth: '100%',
      minWidth: boxSize,
      minHeight: boxSize,
      paddingHorizontal: hasText ? FAB_TEXT_PADDING : 0,
    };
  } else {
    boxStyle = { width: boxSize, height: boxSize };
  }

  const showShadow = shadow ?? variant !== 'transparent';
  const buttonClassName = [
    'items-center justify-center',
    backgroundColor ? '' : variantStyle.background,
    showShadow ? 'shadow-overlay' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const radius = borderRadius ?? FAB_SHAPE_RADIUS[resolvedShape];
  const overlayStyle: ViewStyle = {
    borderRadius: StyleSheet.flatten(style)?.borderRadius ?? radius,
    borderCurve: 'continuous',
    overflow: 'hidden',
  };

  const visibleIcon = isMenuMode && open && openIcon ? openIcon : resolvedIcon;
  const rotatesIcon = isMenuMode && !openIcon && resolvedIcon === PlusSignIcon;

  const clonedItems = items.map((item, index) =>
    cloneElement(item as ReactElement<InternalFabItemProps>, {
      key: (item as ReactElement).key ?? index,
      __index: index,
      __count: items.length,
    }),
  );

  return (
    <View
      pointerEvents="box-none"
      style={StyleSheet.absoluteFill}
      testID={testID}
    >
      {isMenuMode ? (
        <EaseView
          pointerEvents={open ? 'auto' : 'none'}
          style={[
            StyleSheet.absoluteFill,
            { pointerEvents: open ? 'auto' : 'none' },
          ]}
          animate={{ opacity: open ? 1 : 0 }}
          transition={FAB_BACKDROP_TRANSITION}
        >
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Close menu"
            aria-hidden={!open}
            importantForAccessibility={open ? 'auto' : 'no-hide-descendants'}
            tabIndex={open ? 0 : -1}
            onPress={closeMenu}
            className="flex-1 bg-backdrop"
          />
        </EaseView>
      ) : null}

      <FabContext.Provider
        value={{
          open,
          position,
          itemCount: items.length,
          itemInset: hasText
            ? 0
            : Math.max(0, ((boxSize ?? 0) - FAB_ITEM_SIZE) / 2),
          closeMenu,
        }}
      >
        <View pointerEvents="box-none" style={[styles.anchor, anchorStyle]}>
          {isMiddle ? (
            <View pointerEvents="none" style={styles.spacer} />
          ) : null}

          <PressableFeedback
            accessibilityRole="button"
            accessibilityLabel={
              accessibilityLabel || text || testID || 'Floating action button'
            }
            accessibilityState={isMenuMode ? { expanded: open } : undefined}
            isDisabled={disabled}
            animation={
              feedback === 'none'
                ? 'disable-all'
                : {
                    scale: {
                      value: pressedScale,
                      ignoreScaleCoefficient: true,
                      timingConfig: { duration: 150 },
                    },
                  }
            }
            onPressIn={handlePressIn}
            onPress={handleMainPress}
            className={buttonClassName}
            style={[
              boxStyle,
              {
                overflow: 'visible',
                borderRadius: radius,
                borderCurve: 'continuous',
                opacity: disabled ? 0.5 : 1,
              },
              padX !== undefined && { paddingHorizontal: padX },
              padY !== undefined && { paddingVertical: padY },
              backgroundColor ? { backgroundColor } : null,
              style,
            ]}
          >
            {feedback === 'highlight' ? (
              <PressableFeedback.Highlight
                style={overlayStyle}
                animation={{
                  backgroundColor: { value: iconColor },
                  opacity: {
                    value: [0, 0.12],
                    timingConfig: { duration: 150 },
                  },
                }}
              />
            ) : null}

            {visibleIcon ? (
              <EaseView
                animate={{ rotate: rotatesIcon && open ? 45 : 0 }}
                transition={FAB_OPEN_TRANSITION}
              >
                <FabIconView
                  icon={visibleIcon}
                  size={iconSize ?? (hasText ? 20 : 24)}
                  color={iconColor}
                  strokeWidth={2}
                />
              </EaseView>
            ) : null}

            {hasText ? (
              <Typography
                type={isStacked ? 'body-xs' : 'body'}
                weight="semibold"
                truncate
                className={variantStyle.text}
                style={[styles.text, color ? { color } : null]}
              >
                {text}
              </Typography>
            ) : null}
            {feedback === 'ripple' && !disabled ? (
              <PressableFeedback.Ripple
                styles={{ container: overlayStyle }}
                animation={{
                  backgroundColor: { value: iconColor },
                  opacity: { value: [0, 0.2, 0] },
                  progress: {
                    baseDuration: 250,
                    ignoreDurationCoefficient: true,
                  },
                }}
              />
            ) : null}
          </PressableFeedback>

          {isMiddle ? (
            <View
              pointerEvents="box-none"
              style={[styles.spacer, styles.middleItems, { alignItems }]}
            >
              {clonedItems}
            </View>
          ) : (
            clonedItems
          )}
        </View>
      </FabContext.Provider>
    </View>
  );
}

const styles = StyleSheet.create({
  anchor: {
    position: 'absolute',
  },
  spacer: {
    flex: 1,
  },
  middleItems: {
    alignSelf: 'stretch',
    flexDirection: 'column-reverse',
    gap: FAB_ITEM_GAP,
  },
  text: {
    flexShrink: 1,
  },
});

Fab.Item = FabItem;
