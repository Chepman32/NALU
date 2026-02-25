import React from 'react';
import {
  GestureResponderEvent,
  Pressable,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

import {color, radius, spacing, typography} from '../../theme';
import {NaluIcon} from './NaluIcon';
import {NaluText} from './NaluText';

interface IconActionButtonProps {
  icon: string;
  family?: 'material' | 'feather';
  label?: string;
  active?: boolean;
  onPress: (event: GestureResponderEvent) => void;
  onLongPress?: (event: GestureResponderEvent) => void;
  style?: ViewStyle;
}

export const IconActionButton = ({
  icon,
  family,
  label,
  active,
  onPress,
  onLongPress,
  style,
}: IconActionButtonProps) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{scale: scale.value}],
  }));

  const onPressIn = () => {
    scale.value = withSpring(0.85, {damping: 12, stiffness: 200, mass: 1});
  };

  const onPressOut = () => {
    scale.value = withSpring(1, {damping: 12, stiffness: 200, mass: 1});
  };

  return (
    <View style={[styles.container, style]}>
      <Pressable
        accessibilityRole="button"
        onPress={onPress}
        onLongPress={onLongPress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        style={({pressed}) => [
          styles.pressable,
          active ? styles.active : null,
          pressed ? styles.pressed : null,
        ]}>
        <Animated.View style={animatedStyle}>
          <NaluIcon
            family={family}
            name={icon}
            size={22}
            color={active ? color.primary : color.onSurface}
          />
        </Animated.View>
      </Pressable>
      {label ? (
        <NaluText variant="caption2" style={styles.label} colorOverride={color.onSurfaceSecondary}>
          {label}
        </NaluText>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    width: 56,
  },
  pressable: {
    width: 52,
    height: 52,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(19,25,41,0.7)',
    borderWidth: 1,
    borderColor: 'rgba(232,236,244,0.15)',
  },
  active: {
    borderColor: color.primary,
    backgroundColor: 'rgba(46,134,193,0.2)',
  },
  pressed: {
    opacity: 0.95,
  },
  label: {
    marginTop: spacing.xs,
    fontSize: typography.caption2.fontSize,
    textAlign: 'center',
  },
});
