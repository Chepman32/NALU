import React from 'react';
import {Pressable, StyleSheet, Switch, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useShallow} from 'zustand/react/shallow';

import {SensorySlider} from '../../components/settings/SensorySlider';
import {NaluText} from '../../components/common/NaluText';
import {triggerHaptic} from '../../services/haptics';
import {useNaluStore} from '../../store/useNaluStore';
import {color, radius, spacing} from '../../theme';

const HAPTIC_OPTIONS: Array<'off' | 'light' | 'medium' | 'strong'> = [
  'off',
  'light',
  'medium',
  'strong',
];

export const SensoryControlsScreen = () => {
  const {preferences, updatePreference} = useNaluStore(
    useShallow(state => ({
      preferences: state.preferences,
      updatePreference: state.updatePreference,
    })),
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <NaluText variant="title1">Sensory Controls</NaluText>
        <NaluText variant="caption1" colorOverride={color.onSurfaceSecondary}>
          Tune every sensory channel independently.
        </NaluText>
      </View>

      <SensorySlider
        title="Motion intensity"
        min={0}
        max={100}
        value={preferences.motionIntensity}
        onChange={value => updatePreference('motionIntensity', Math.round(value))}
      />

      <SensorySlider
        title="Color saturation"
        min={50}
        max={150}
        value={preferences.colorSaturation}
        onChange={value => updatePreference('colorSaturation', Math.round(value))}
      />

      <SensorySlider
        title="Filter hum"
        min={0}
        max={100}
        value={preferences.soundFilterVol}
        onChange={value => updatePreference('soundFilterVol', Math.round(value))}
      />

      <SensorySlider
        title="Water flow"
        min={0}
        max={100}
        value={preferences.soundWaterVol}
        onChange={value => updatePreference('soundWaterVol', Math.round(value))}
      />

      <SensorySlider
        title="Nature layer"
        min={0}
        max={100}
        value={preferences.soundNatureVol}
        onChange={value => updatePreference('soundNatureVol', Math.round(value))}
      />

      <SensorySlider
        title="Pink noise"
        min={0}
        max={100}
        value={preferences.soundPinkVol}
        onChange={value => updatePreference('soundPinkVol', Math.round(value))}
      />

      <View style={styles.row}>
        <NaluText variant="body">No Surprises</NaluText>
        <Switch
          value={preferences.noSurprises}
          onValueChange={value => updatePreference('noSurprises', value)}
          thumbColor={preferences.noSurprises ? color.primary : '#fff'}
        />
      </View>

      <View style={styles.hapticWrap}>
        <NaluText variant="body" style={styles.hapticTitle}>
          Haptics
        </NaluText>
        <View style={styles.hapticRow}>
          {HAPTIC_OPTIONS.map(option => {
            const active = preferences.hapticIntensity === option;
            return (
              <Pressable
                key={option}
                style={[styles.hapticChip, active ? styles.hapticChipActive : null]}
                onPress={() => {
                  updatePreference('hapticIntensity', option);
                  if (option !== 'off') {
                    triggerHaptic();
                  }
                }}>
                <NaluText
                  variant="caption2"
                  colorOverride={active ? color.onPrimary : color.onSurface}>
                  {option}
                </NaluText>
              </Pressable>
            );
          })}
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.background,
  },
  header: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    gap: spacing.xs,
  },
  row: {
    minHeight: 52,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: color.divider,
  },
  hapticWrap: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: spacing.sm,
  },
  hapticTitle: {
    marginBottom: spacing.xs,
  },
  hapticRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  hapticChip: {
    minWidth: 66,
    minHeight: 36,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: 'rgba(232,236,244,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
  },
  hapticChipActive: {
    backgroundColor: color.primary,
    borderColor: color.primary,
  },
});
