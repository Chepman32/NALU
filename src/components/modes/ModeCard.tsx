import React from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

import {ModeDefinition} from '../../constants/modes';
import {color, radius, spacing} from '../../theme';
import {NaluIcon} from '../common/NaluIcon';
import {NaluText} from '../common/NaluText';

interface ModeCardProps {
  mode: ModeDefinition;
  onPress: () => void;
}

export const ModeCard = ({mode, onPress}: ModeCardProps) => {
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{scale: scale.value}],
  }));

  return (
    <Pressable
      style={styles.pressable}
      onPress={onPress}
      onPressIn={() => {
        scale.value = withSpring(0.96, {damping: 15, stiffness: 180});
      }}
      onPressOut={() => {
        scale.value = withSpring(1, {damping: 15, stiffness: 180});
      }}>
      <Animated.View
        style={[
          styles.card,
          {
            backgroundColor: mode.gradient[0],
            borderColor: mode.gradient[1],
          },
          animatedStyle,
        ]}>
        <View style={styles.iconWrap}>
          <NaluIcon name={mode.icon} size={30} color={color.onPrimary} />
        </View>
        <NaluText variant="title3" colorOverride={color.onPrimary}>
          {mode.name}
        </NaluText>
        <NaluText variant="caption1" colorOverride={'rgba(255,255,255,0.82)'}>
          {mode.tagline}
        </NaluText>
      </Animated.View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  pressable: {
    flex: 1,
    minWidth: '48%',
  },
  card: {
    minHeight: 160,
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.md,
    justifyContent: 'space-between',
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    backgroundColor: 'rgba(255,255,255,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
