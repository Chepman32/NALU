import React from 'react';
import {StyleSheet, View} from 'react-native';
import Slider from '@react-native-community/slider';

import {color, spacing} from '../../theme';
import {NaluText} from '../common/NaluText';

interface SensorySliderProps {
  title: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
}

export const SensorySlider = ({
  title,
  value,
  min,
  max,
  step = 1,
  onChange,
}: SensorySliderProps) => (
  <View style={styles.container}>
    <View style={styles.header}>
      <NaluText variant="body">{title}</NaluText>
      <NaluText variant="caption1" colorOverride={color.onSurfaceSecondary}>
        {Math.round(value)}
      </NaluText>
    </View>
    <Slider
      minimumValue={min}
      maximumValue={max}
      step={step}
      value={value}
      minimumTrackTintColor={color.primary}
      maximumTrackTintColor={'rgba(232,236,244,0.18)'}
      thumbTintColor={color.onPrimary}
      onValueChange={onChange}
    />
  </View>
);

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
