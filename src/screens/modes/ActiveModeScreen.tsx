import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {Pressable, StyleSheet, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {Gesture, GestureDetector} from 'react-native-gesture-handler';
import Animated, {FadeIn, FadeOut, runOnJS} from 'react-native-reanimated';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useShallow} from 'zustand/react/shallow';

import {NaluText} from '../../components/common/NaluText';
import {GROUNDING_STEPS, MODE_DEFINITIONS} from '../../constants/modes';
import {triggerHaptic} from '../../services/haptics';
import {useNaluStore} from '../../store/useNaluStore';
import {color, radius, spacing} from '../../theme';
import {ModesStackParamList} from '../../navigation/types';

type Props = NativeStackScreenProps<ModesStackParamList, 'MODES_ACTIVE'>;

export const ActiveModeScreen = ({navigation, route}: Props) => {
  const modeId = route.params.modeId;

  const {completeCalmMode, setActiveMode} = useNaluStore(
    useShallow(state => ({
      completeCalmMode: state.completeCalmMode,
      setActiveMode: state.setActiveMode,
    })),
  );

  const [groundingStep, setGroundingStep] = useState(0);

  const mode = useMemo(
    () => MODE_DEFINITIONS.find(item => item.id === modeId),
    [modeId],
  );

  useEffect(() => {
    return () => {
      completeCalmMode();
    };
  }, [completeCalmMode]);

  const exitMode = useCallback(() => {
    setActiveMode(null);
    completeCalmMode();
    navigation.goBack();
  }, [completeCalmMode, navigation, setActiveMode]);

  const advanceGroundingStep = useCallback(() => {
    setGroundingStep(prev => Math.min(prev + 1, GROUNDING_STEPS.length - 1));
    triggerHaptic();
  }, []);

  const tapAdvance = Gesture.Tap().onEnd(() => {
    if (modeId !== 'grounding') {
      return;
    }
    runOnJS(advanceGroundingStep)();
  });

  const swipeDownExit = Gesture.Pan().onEnd(event => {
    if (event.velocityY > 400 || event.translationY > 80) {
      runOnJS(exitMode)();
    }
  });

  const gesture = Gesture.Simultaneous(tapAdvance, swipeDownExit);

  const overlayOpacity = modeId === 'grounding' ? 0.35 : 0.45;
  const promptText =
    modeId === 'grounding'
      ? GROUNDING_STEPS[groundingStep]
      : mode?.description ?? 'Mode active.';

  return (
    <SafeAreaView style={styles.container}>
      <GestureDetector gesture={gesture}>
        <View style={styles.container}>
          <Animated.View
            style={[styles.overlay, {backgroundColor: `rgba(0,0,0,${overlayOpacity})`}]}>
            <View style={styles.header}>
              <Pressable style={styles.exitButton} onPress={exitMode}>
                <NaluText variant="headline" colorOverride={color.onPrimary}>
                  X
                </NaluText>
              </Pressable>
              <NaluText variant="caption2" colorOverride={color.onSurfaceSecondary}>
                Exit
              </NaluText>
            </View>

            <Animated.View entering={FadeIn} exiting={FadeOut} style={styles.content}>
              <NaluText variant="title2" style={styles.title} colorOverride={color.onPrimary}>
                {mode?.name ?? 'Mode'}
              </NaluText>
              <NaluText variant="body" style={styles.prompt} colorOverride={color.onPrimary}>
                {promptText}
              </NaluText>

              {modeId === 'grounding' ? (
                <View style={styles.dotRow}>
                  {GROUNDING_STEPS.map((_, index) => (
                    <View
                      key={`dot_${index}`}
                      style={[
                        styles.dot,
                        index <= groundingStep ? styles.dotActive : null,
                      ]}
                    />
                  ))}
                </View>
              ) : null}
            </Animated.View>
          </Animated.View>
        </View>
      </GestureDetector>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    padding: spacing.lg,
  },
  header: {
    alignItems: 'flex-end',
  },
  exitButton: {
    width: 52,
    height: 52,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.28)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
  },
  title: {
    marginBottom: spacing.md,
  },
  prompt: {
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  dotRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: radius.full,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  dotActive: {
    backgroundColor: color.onPrimary,
  },
});
