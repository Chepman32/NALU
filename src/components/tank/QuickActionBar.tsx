import React from 'react';
import {StyleSheet, View} from 'react-native';
import {useShallow} from 'zustand/react/shallow';

import {triggerHaptic} from '../../services/haptics';
import {useNaluStore} from '../../store/useNaluStore';
import {radius, spacing} from '../../theme';
import {IconActionButton} from '../common/IconActionButton';

interface QuickActionBarProps {
  onFeed: () => void;
  onModes: () => void;
  onFocus: () => void;
  onOpenSound: () => void;
  onOpenLight: () => void;
}

export const QuickActionBar = ({
  onFeed,
  onModes,
  onFocus,
  onOpenSound,
  onOpenLight,
}: QuickActionBarProps) => {
  const {
    activeMode,
    focusState,
    muted,
    nightOverride,
    launchCount,
    setNightOverride,
    cleanTank,
    toggleMute,
  } = useNaluStore(
    useShallow(state => ({
      activeMode: state.activeMode,
      focusState: state.focusState,
      muted: state.muted,
      nightOverride: state.nightOverride,
      launchCount: state.launchCount,
      setNightOverride: state.setNightOverride,
      cleanTank: state.cleanTank,
      toggleMute: state.toggleMute,
    })),
  );

  const showLabels = launchCount <= 5;

  return (
    <View style={styles.container} pointerEvents="box-none">
      <View style={styles.bar}>
        <IconActionButton
          icon="fishbowl-outline"
          label={showLabels ? 'Feed' : undefined}
          onPress={() => {
            triggerHaptic();
            onFeed();
          }}
        />
        <IconActionButton
          icon="star-four-points"
          label={showLabels ? 'Clean' : undefined}
          onPress={() => {
            triggerHaptic();
            cleanTank();
          }}
        />
        <IconActionButton
          family="feather"
          icon={nightOverride ? 'moon' : 'sun'}
          label={showLabels ? 'Light' : undefined}
          active={nightOverride}
          onPress={() => {
            triggerHaptic();
            setNightOverride(!nightOverride);
          }}
          onLongPress={onOpenLight}
        />
        <IconActionButton
          family="feather"
          icon={muted ? 'volume-x' : 'volume-2'}
          label={showLabels ? 'Sound' : undefined}
          active={!muted}
          onPress={() => {
            triggerHaptic();
            toggleMute();
          }}
          onLongPress={onOpenSound}
        />
        <IconActionButton
          icon="waves"
          label={showLabels ? 'Modes' : undefined}
          active={!!activeMode}
          onPress={() => {
            triggerHaptic();
            onModes();
          }}
        />
        <IconActionButton
          family="feather"
          icon="clock"
          label={showLabels ? 'Focus' : undefined}
          active={focusState.phase !== 'inactive'}
          onPress={() => {
            triggerHaptic();
            onFocus();
          }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: spacing.md,
    right: spacing.md,
    bottom: spacing.md,
  },
  bar: {
    borderRadius: radius.xl,
    backgroundColor: 'rgba(19,25,41,0.78)',
    borderWidth: 1,
    borderColor: 'rgba(232,236,244,0.1)',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 5,
  },
});
