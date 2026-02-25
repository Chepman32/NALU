import React from 'react';
import {Alert, Pressable, StyleSheet, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';

import {NaluText} from '../../components/common/NaluText';
import {migrationService} from '../../services/migrationService';
import {useNaluStore} from '../../store/useNaluStore';
import {color, radius, spacing} from '../../theme';

export const AboutScreen = () => {
  const showOnboardingAgain = useNaluStore(state => state.showOnboardingAgain);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <NaluText variant="title1">About Nalu</NaluText>
        <NaluText variant="caption1" colorOverride={color.onSurfaceSecondary}>
          Made with care for restless minds.
        </NaluText>
      </View>

      <View style={styles.card}>
        <NaluText variant="body">Version 1.0.0</NaluText>
        <NaluText variant="caption1" colorOverride={color.onSurfaceSecondary}>
          Offline-first, no accounts, no pressure loops.
        </NaluText>
      </View>

      <Pressable
        style={styles.actionButton}
        onPress={() => {
          showOnboardingAgain();
          Alert.alert('Onboarding reset', 'The guide will show again on Tank.');
        }}>
        <NaluText variant="body">Show me around again</NaluText>
      </Pressable>

      <Pressable
        style={[styles.actionButton, styles.dangerButton]}
        onPress={() => {
          Alert.alert(
            'Reset app data',
            'Use this only if local data is corrupted.',
            [
              {text: 'Cancel', style: 'cancel'},
              {
                text: 'Reset',
                style: 'destructive',
                onPress: () => {
                  migrationService.resetToSafeDefaults();
                },
              },
            ],
          );
        }}>
        <NaluText variant="body">Reset app data</NaluText>
      </Pressable>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.background,
    padding: spacing.md,
    gap: spacing.md,
  },
  header: {
    gap: spacing.xs,
  },
  card: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(232,236,244,0.1)',
    backgroundColor: color.surface,
    padding: spacing.md,
    gap: spacing.xs,
  },
  actionButton: {
    minHeight: 52,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: 'rgba(232,236,244,0.15)',
    backgroundColor: color.surface,
    paddingHorizontal: spacing.md,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  dangerButton: {
    borderColor: 'rgba(231,76,60,0.4)',
  },
});
