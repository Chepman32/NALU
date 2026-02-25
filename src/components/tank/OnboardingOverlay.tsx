import React, {useEffect} from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
import Animated, {FadeIn, FadeOut} from 'react-native-reanimated';
import {useShallow} from 'zustand/react/shallow';

import {useNaluStore} from '../../store/useNaluStore';
import {color, radius, spacing} from '../../theme';
import {NaluText} from '../common/NaluText';

const CARDS = [
  {
    title: 'Quick actions',
    body: 'Feed, clean, lights, sound, modes, and focus are always here.',
  },
  {
    title: 'Move around',
    body: 'Use tabs to switch between Tank, Modes, Build, and Profile.',
  },
  {
    title: 'Tap to feed',
    body: 'Tap the water surface any time and fish will respond naturally.',
  },
];

interface OnboardingOverlayProps {
  visible: boolean;
}

export const OnboardingOverlay = ({visible}: OnboardingOverlayProps) => {
  const {onboarding, dismissOnboarding, nextOnboardingCard} = useNaluStore(
    useShallow(state => ({
      onboarding: state.onboarding,
      dismissOnboarding: state.dismissOnboarding,
      nextOnboardingCard: state.nextOnboardingCard,
    })),
  );

  useEffect(() => {
    if (!visible) {
      return;
    }

    const timer = setTimeout(() => {
      nextOnboardingCard();
    }, 1500);

    return () => {
      clearTimeout(timer);
    };
  }, [nextOnboardingCard, onboarding.visibleCardIndex, visible]);

  if (!visible || !onboarding.enabled) {
    return null;
  }

  const card = CARDS[onboarding.visibleCardIndex];
  if (!card) {
    return null;
  }

  return (
    <Animated.View style={styles.overlay} entering={FadeIn} exiting={FadeOut}>
      <View style={styles.headerRow}>
        <Pressable onPress={dismissOnboarding}>
          <NaluText variant="caption1" colorOverride={color.onPrimary}>
            Got it
          </NaluText>
        </Pressable>
      </View>
      <Pressable onPress={nextOnboardingCard} style={styles.card}>
        <NaluText variant="headline">{card.title}</NaluText>
        <NaluText
          variant="callout"
          style={styles.body}
          colorOverride={color.onSurfaceSecondary}>
          {card.body}
        </NaluText>
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xxxl,
    pointerEvents: 'box-none',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: spacing.md,
  },
  card: {
    backgroundColor: 'rgba(19,25,41,0.85)',
    borderWidth: 1,
    borderColor: 'rgba(232,236,244,0.12)',
    borderRadius: radius.lg,
    padding: spacing.md,
  },
  body: {
    marginTop: spacing.sm,
  },
});
