import React, {useMemo, useState} from 'react';
import {
  Modal,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import {Gesture, GestureDetector} from 'react-native-gesture-handler';
import Animated, {FadeIn, FadeOut, Layout, SlideInDown} from 'react-native-reanimated';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useShallow} from 'zustand/react/shallow';

import {FocusRingOverlay} from '../../components/tank/FocusRingOverlay';
import {FishInfoSheet} from '../../components/tank/FishInfoSheet';
import {OnboardingOverlay} from '../../components/tank/OnboardingOverlay';
import {QuickActionBar} from '../../components/tank/QuickActionBar';
import {TankCanvas} from '../../components/tank/TankCanvas';
import {NaluText} from '../../components/common/NaluText';
import {useReducedMotion} from '../../hooks/useReducedMotion';
import {useTankEngine} from '../../hooks/useTankEngine';
import {triggerHaptic} from '../../services/haptics';
import {useNaluStore} from '../../store/useNaluStore';
import {color, radius, spacing} from '../../theme';
import {getLightPhase} from '../../utils/timeCycle';
import {TankStackParamList} from '../../navigation/types';

const QUICK_DURATIONS = [5, 10, 15, 25, 45, 60];

type Props = NativeStackScreenProps<TankStackParamList, 'TANK'>;

interface TankCanvasLayerProps {
  width: number;
  height: number;
  reduceMotion: boolean;
}

const TankCanvasLayer = React.memo(
  ({width, height, reduceMotion}: TankCanvasLayerProps) => {
    const {
      tank,
      fish,
      plants,
      decor,
      feedingParticles,
      activeMode,
      nightOverride,
      zoomScale,
      currentForce,
      motionIntensity,
      colorSaturation,
    } = useNaluStore(
      useShallow(state => ({
        tank: state.tank,
        fish: state.fish,
        plants: state.plants,
        decor: state.decor,
        feedingParticles: state.feedingParticles,
        activeMode: state.activeMode,
        nightOverride: state.nightOverride,
        zoomScale: state.zoomScale,
        currentForce: state.currentForce,
        motionIntensity: state.preferences.motionIntensity,
        colorSaturation: state.preferences.colorSaturation,
      })),
    );

    const lightPhase = nightOverride ? 'night' : getLightPhase(new Date());

    const motionScale = useMemo(() => {
      if (reduceMotion) {
        return 0.1;
      }
      if (activeMode === 'silent') {
        return 0.3;
      }
      return motionIntensity / 100;
    }, [activeMode, motionIntensity, reduceMotion]);

    return (
      <TankCanvas
        width={width}
        height={height}
        phase={lightPhase}
        biome={tank.biome}
        backgroundAssetId={tank.background}
        substrateAssetId={tank.substrate}
        activeMode={activeMode}
        nightOverride={nightOverride}
        zoomScale={zoomScale}
        currentForce={currentForce}
        motionScale={motionScale}
        clarity={tank.waterClarity}
        saturation={colorSaturation}
        fish={fish}
        plants={plants}
        decor={decor}
        feedingParticles={feedingParticles}
        reduceMotion={reduceMotion}
      />
    );
  },
);

export const TankScreen = ({navigation}: Props) => {
  useTankEngine();

  const reduceMotion = useReducedMotion();
  const [layout, setLayout] = useState({width: 0, height: 0});
  const [showTaskSheet, setShowTaskSheet] = useState(false);
  const [taskInput, setTaskInput] = useState('');
  const [showDurationSheet, setShowDurationSheet] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const {
    launchCount,
    onboarding,
    focusState,
    preferences,
    selectedFishId,
    quickActionExpanded,
    setCurrentForce,
    setZoomScale,
    feedFish,
    triggerFleeing,
    setSelectedFishId,
    setQuickActionExpanded,
    updatePreference,
    startFocus,
    pauseFocus,
    resumeFocus,
    stopFocus,
    markLaunch,
  } = useNaluStore(
    useShallow(state => ({
      launchCount: state.launchCount,
      onboarding: state.onboarding,
      focusState: state.focusState,
      preferences: state.preferences,
      selectedFishId: state.selectedFishId,
      quickActionExpanded: state.quickActionExpanded,
      setCurrentForce: state.setCurrentForce,
      setZoomScale: state.setZoomScale,
      feedFish: state.feedFish,
      triggerFleeing: state.triggerFleeing,
      setSelectedFishId: state.setSelectedFishId,
      setQuickActionExpanded: state.setQuickActionExpanded,
      updatePreference: state.updatePreference,
      startFocus: state.startFocus,
      pauseFocus: state.pauseFocus,
      resumeFocus: state.resumeFocus,
      stopFocus: state.stopFocus,
      markLaunch: state.markLaunch,
    })),
  );

  React.useEffect(() => {
    markLaunch();
  }, [markLaunch]);

  React.useEffect(() => {
    if (!toast) {
      return;
    }

    const timeout = setTimeout(() => {
      setToast(null);
    }, 1600);

    return () => clearTimeout(timeout);
  }, [toast]);

  const selectedFish = useMemo(
    () =>
      selectedFishId
        ? useNaluStore.getState().fish.find(item => item.id === selectedFishId) ?? null
        : null,
    [selectedFishId],
  );

  const nearestFish = (x: number, y: number) => {
    if (layout.width <= 0 || layout.height <= 0) {
      return null;
    }

    const normalizedX = x / layout.width;
    const normalizedY = y / layout.height;
    const fish = useNaluStore.getState().fish;

    return fish.reduce(
      (closest, current) => {
        const dx = current.positionX - normalizedX;
        const dy = current.positionY - normalizedY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (!closest || dist < closest.distance) {
          return {distance: dist, fishId: current.id};
        }
        return closest;
      },
      null as null | {distance: number; fishId: string},
    );
  };

  const tapGesture = Gesture.Tap()
    .runOnJS(true)
    .maxDistance(10)
    .onEnd(event => {
      if (layout.width <= 0 || layout.height <= 0) {
        return;
      }
      const x = Math.min(0.95, Math.max(0.05, event.x / layout.width));
      const y = Math.min(0.55, Math.max(0.1, event.y / layout.height));
      feedFish(x, y);
      triggerHaptic();
    });

  const doubleTapGesture = Gesture.Tap()
    .runOnJS(true)
    .numberOfTaps(2)
    .maxDistance(12)
    .onEnd(() => {
      triggerFleeing();
      triggerHaptic('impactMedium');
    });

  const horizontalPan = Gesture.Pan()
    .runOnJS(true)
    .maxPointers(1)
    .onUpdate(event => {
      setCurrentForce(event.translationX / 200);
    })
    .onEnd(() => {
      setCurrentForce(0);
    });

  const topPullGesture = Gesture.Pan()
    .runOnJS(true)
    .maxPointers(1)
    .onEnd(event => {
      if (event.y > layout.height * 0.2 || event.translationY < 50) {
        return;
      }
      feedFish(0.5, 0.15, 3);
      setToast('Fed!');
      triggerHaptic();
    });

  const pinchGesture = Gesture.Pinch()
    .runOnJS(true)
    .onUpdate(event => {
      setZoomScale(event.scale);
    })
    .onEnd(() => {
      if (useNaluStore.getState().zoomScale < 1) {
        setZoomScale(1);
      }
    });

  const longPressFishGesture = Gesture.LongPress()
    .runOnJS(true)
    .minDuration(500)
    .onEnd(event => {
      const nearest = nearestFish(event.x, event.y);
      if (nearest && nearest.distance < 0.11) {
        setSelectedFishId(nearest.fishId);
      }
    });

  const swipeUpGesture = Gesture.Pan()
    .runOnJS(true)
    .onEnd(event => {
      const fromBottom = layout.height - event.y;
      if (fromBottom < 70 && event.translationY < -45) {
        setQuickActionExpanded(true);
      }
      if (quickActionExpanded && event.translationY > 60) {
        setQuickActionExpanded(false);
      }
    });

  const combined = Gesture.Simultaneous(
    Gesture.Exclusive(doubleTapGesture, tapGesture),
    horizontalPan,
    topPullGesture,
    pinchGesture,
    longPressFishGesture,
    swipeUpGesture,
  );

  const onFocusPress = () => {
    if (focusState.phase === 'inactive' || focusState.phase === 'complete') {
      setTaskInput(focusState.taskLabel || '');
      setShowTaskSheet(true);
      return;
    }

    if (focusState.phase === 'paused') {
      resumeFocus();
      setToast('Resumed');
      return;
    }

    if (focusState.phase === 'focus' || focusState.phase === 'break') {
      pauseFocus();
      setToast('Paused');
      return;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <GestureDetector gesture={combined}>
        <View
          style={styles.canvasWrap}
          onLayout={event => {
            const {width, height} = event.nativeEvent.layout;
            setLayout(current =>
              current.width === width && current.height === height
                ? current
                : {width, height},
            );
          }}>
          {layout.width > 0 && layout.height > 0 ? (
            <TankCanvasLayer
              width={layout.width}
              height={layout.height}
              reduceMotion={reduceMotion}
            />
          ) : null}

          {launchCount <= 3 ? (
            <Animated.View entering={FadeIn} exiting={FadeOut} style={styles.feedHintWrap}>
              <View style={styles.feedHintDot} />
            </Animated.View>
          ) : null}

          <FocusRingOverlay onLongPress={() => setShowDurationSheet(true)} />

          <QuickActionBar
            onFeed={() => {
              feedFish(0.5, 0.18, 2);
              setToast('Fed!');
            }}
            onModes={() => navigation.getParent()?.navigate('MODES_TAB')}
            onFocus={onFocusPress}
            onOpenSound={() => navigation.getParent()?.navigate('PROFILE_TAB')}
            onOpenLight={() => {
              setToast('Light panel');
            }}
          />

          {quickActionExpanded ? (
            <Animated.View entering={SlideInDown} layout={Layout.springify()} style={styles.expandedPanel}>
              <View style={styles.expandedHeader}>
                <NaluText variant="headline">Quick Controls</NaluText>
                <Pressable onPress={() => setQuickActionExpanded(false)}>
                  <NaluText variant="caption1" colorOverride={color.onSurfaceSecondary}>
                    Close
                  </NaluText>
                </Pressable>
              </View>
              <View style={styles.quickRows}>
                <Pressable
                  style={styles.quickChip}
                  onPress={() => {
                    updatePreference('noSurprises', !preferences.noSurprises);
                  }}>
                  <NaluText variant="caption1">No Surprises</NaluText>
                  <NaluText variant="caption1" colorOverride={color.onSurfaceSecondary}>
                    {preferences.noSurprises ? 'On' : 'Off'}
                  </NaluText>
                </Pressable>
                <Pressable
                  style={styles.quickChip}
                  onPress={() => {
                    navigation.getParent()?.navigate('PROFILE_TAB');
                  }}>
                  <NaluText variant="caption1">Sensory Controls</NaluText>
                  <NaluText variant="caption1" colorOverride={color.onSurfaceSecondary}>
                    Open
                  </NaluText>
                </Pressable>
              </View>
            </Animated.View>
          ) : null}

          <OnboardingOverlay visible={onboarding.enabled} />

          {toast ? (
            <Animated.View style={styles.toast} entering={FadeIn} exiting={FadeOut}>
              <NaluText variant="caption1" colorOverride={'#fff'}>
                {toast}
              </NaluText>
            </Animated.View>
          ) : null}
        </View>
      </GestureDetector>

      <FishInfoSheet fish={selectedFish} onClose={() => setSelectedFishId(null)} />

      <Modal visible={showTaskSheet} transparent animationType="slide" onRequestClose={() => setShowTaskSheet(false)}>
        <Pressable style={styles.modalScrim} onPress={() => setShowTaskSheet(false)}>
          <Pressable style={styles.sheet}>
            <NaluText variant="title3">Start Focus Session</NaluText>
            <NaluText
              variant="caption1"
              colorOverride={color.onSurfaceSecondary}
              style={styles.sheetSubtitle}>
              Add a short task anchor (max 30 chars).
            </NaluText>
            <TextInput
              value={taskInput}
              onChangeText={value => setTaskInput(value.slice(0, 30))}
              maxLength={30}
              placeholder="What are you focusing on?"
              placeholderTextColor={color.onSurfaceSecondary}
              style={styles.input}
            />
            <View style={styles.sheetActions}>
              <Pressable style={styles.sheetButtonGhost} onPress={() => setShowTaskSheet(false)}>
                <NaluText variant="caption1">Cancel</NaluText>
              </Pressable>
              <Pressable
                style={styles.sheetButton}
                onPress={() => {
                  startFocus(taskInput);
                  setShowTaskSheet(false);
                  setToast('Focus on');
                }}>
                <NaluText variant="caption1" colorOverride={color.onPrimary}>
                  Start
                </NaluText>
              </Pressable>
            </View>
          </Pressable>
        </Pressable>
      </Modal>

      <Modal visible={showDurationSheet} transparent animationType="fade" onRequestClose={() => setShowDurationSheet(false)}>
        <Pressable style={styles.modalScrim} onPress={() => setShowDurationSheet(false)}>
          <View style={styles.durationSheet}>
            <NaluText variant="headline">Focus Duration</NaluText>
            <View style={styles.durationRow}>
              {QUICK_DURATIONS.map(duration => (
                <Pressable
                  key={duration}
                  style={[
                    styles.durationChip,
                    preferences.focusDuration === duration ? styles.durationChipActive : null,
                  ]}
                  onPress={() => {
                    updatePreference('focusDuration', duration);
                    stopFocus();
                    setShowDurationSheet(false);
                  }}>
                  <NaluText
                    variant="caption1"
                    colorOverride={
                      preferences.focusDuration === duration
                        ? color.onPrimary
                        : color.onSurface
                    }>
                    {duration}m
                  </NaluText>
                </Pressable>
              ))}
            </View>
          </View>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.background,
  },
  canvasWrap: {
    flex: 1,
    overflow: 'hidden',
  },
  feedHintWrap: {
    position: 'absolute',
    top: '26%',
    alignSelf: 'center',
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(107,200,255,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  feedHintDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#B6E6FF',
  },
  expandedPanel: {
    position: 'absolute',
    left: spacing.md,
    right: spacing.md,
    bottom: 110,
    borderRadius: radius.lg,
    backgroundColor: 'rgba(19,25,41,0.9)',
    borderWidth: 1,
    borderColor: 'rgba(232,236,244,0.1)',
    padding: spacing.md,
  },
  expandedHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  quickRows: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  quickChip: {
    flex: 1,
    minHeight: 44,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: 'rgba(232,236,244,0.1)',
    padding: spacing.sm,
    justifyContent: 'space-between',
  },
  toast: {
    position: 'absolute',
    alignSelf: 'center',
    bottom: 200,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: 'rgba(39,174,96,0.92)',
  },
  modalScrim: {
    flex: 1,
    backgroundColor: color.overlay,
    justifyContent: 'flex-end',
  },
  sheet: {
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    backgroundColor: color.surfaceElevated,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  sheetSubtitle: {
    marginBottom: spacing.xs,
  },
  input: {
    borderWidth: 1,
    borderColor: 'rgba(232,236,244,0.2)',
    borderRadius: radius.md,
    color: color.onSurface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  sheetActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  sheetButton: {
    minWidth: 74,
    minHeight: 44,
    borderRadius: radius.md,
    backgroundColor: color.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
  },
  sheetButtonGhost: {
    minWidth: 74,
    minHeight: 44,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: 'rgba(232,236,244,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
  },
  durationSheet: {
    backgroundColor: color.surfaceElevated,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    gap: spacing.md,
  },
  durationRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  durationChip: {
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: 'rgba(232,236,244,0.2)',
    minWidth: 56,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
  },
  durationChipActive: {
    backgroundColor: color.primary,
    borderColor: color.primary,
  },
});
