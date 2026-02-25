import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Canvas, RoundedRect} from '@shopify/react-native-skia';

import {color, radius, spacing} from '../../theme';
import {NaluText} from '../common/NaluText';

interface WeeklyBarChartProps {
  values: number[];
  labels: string[];
  currentDayIndex: number;
}

export const WeeklyBarChart = ({
  values,
  labels,
  currentDayIndex,
}: WeeklyBarChartProps) => {
  const max = Math.max(1, ...values);
  const width = 320;
  const height = 160;
  const barWidth = 30;
  const gap = 14;

  return (
    <View style={styles.container} accessible accessibilityLabel={labels.map((label, index) => `${label}: ${values[index]} minutes`).join(', ')}>
      <Canvas style={{width, height}}>
        {values.map((value, index) => {
          const barHeight = (value / max) * (height - 20);
          const x = index * (barWidth + gap) + 8;
          const y = height - barHeight;
          const active = index === currentDayIndex;
          return (
            <RoundedRect
              key={`${index}_${value}`}
              x={x}
              y={y}
              width={barWidth}
              height={Math.max(4, barHeight)}
              r={radius.sm}
              color={active ? color.primary : 'rgba(93,138,168,0.6)'}
            />
          );
        })}
      </Canvas>
      <View style={styles.labelsRow}>
        {labels.map(label => (
          <NaluText
            key={label}
            variant="caption2"
            style={styles.label}
            colorOverride={color.onSurfaceSecondary}>
            {label}
          </NaluText>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: radius.lg,
    backgroundColor: color.surface,
    borderWidth: 1,
    borderColor: 'rgba(232,236,244,0.08)',
    padding: spacing.sm,
  },
  labelsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.sm,
    marginTop: spacing.xs,
  },
  label: {
    width: 30,
    textAlign: 'center',
  },
});
