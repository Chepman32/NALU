import React from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
import {Canvas, Circle, Path, Skia} from '@shopify/react-native-skia';

import {useNaluStore} from '../../store/useNaluStore';
import {color, spacing} from '../../theme';
import {formatTimer} from '../../utils/format';
import {NaluText} from '../common/NaluText';

interface FocusRingOverlayProps {
  onLongPress?: () => void;
}

const RING_SIZE = 72;
const STROKE = 4;

export const FocusRingOverlay = ({onLongPress}: FocusRingOverlayProps) => {
  const focusState = useNaluStore(state => state.focusState);

  if (focusState.phase === 'inactive') {
    return null;
  }

  const progress =
    focusState.totalSeconds > 0
      ? 1 - focusState.remainingSeconds / focusState.totalSeconds
      : 1;

  const sweep = Math.max(0.01, Math.min(progress, 1)) * 360;

  const arcPath = Skia.Path.Make();
  arcPath.addArc(
    {
      x: STROKE,
      y: STROKE,
      width: RING_SIZE - STROKE * 2,
      height: RING_SIZE - STROKE * 2,
    },
    -90,
    sweep,
  );

  const ringColor =
    focusState.phase === 'break'
      ? color.success
      : focusState.phase === 'complete'
        ? color.info
        : '#E8A020';

  return (
    <View style={styles.wrapper} pointerEvents="box-none">
      <Pressable onLongPress={onLongPress} style={styles.hitbox}>
        <Canvas style={styles.canvas}>
          <Circle
            cx={RING_SIZE / 2}
            cy={RING_SIZE / 2}
            r={(RING_SIZE - STROKE) / 2}
            color={'rgba(232,236,244,0.15)'}
            style="stroke"
            strokeWidth={STROKE}
          />
          <Path path={arcPath} style="stroke" strokeCap="round" strokeWidth={STROKE} color={ringColor} />
        </Canvas>
        <View style={styles.timerTextWrap}>
          <NaluText variant="caption1" colorOverride={color.onSurface}>
            {formatTimer(focusState.remainingSeconds)}
          </NaluText>
        </View>
      </Pressable>

      {focusState.taskLabel ? (
        <View style={styles.taskLabelWrap}>
          <NaluText variant="caption2" colorOverride={color.onPrimary}>
            {focusState.taskLabel}
          </NaluText>
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    ...StyleSheet.absoluteFillObject,
  },
  hitbox: {
    alignSelf: 'center',
    marginTop: spacing.lg,
    width: RING_SIZE,
    height: RING_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  canvas: {
    width: RING_SIZE,
    height: RING_SIZE,
  },
  timerTextWrap: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  taskLabelWrap: {
    position: 'absolute',
    bottom: spacing.xxxl,
    left: spacing.md,
    maxWidth: 220,
    borderRadius: 8,
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
});
