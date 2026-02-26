import {create} from 'zustand';
import {createJSONStorage, persist} from 'zustand/middleware';

import {
  BuildUndoItem,
  CalmModeId,
  CalmSession,
  Decor,
  FeedingParticle,
  Fish,
  FocusSession,
  FocusState,
  OnboardingState,
  UserPreferences,
} from '../types/domain';
import {createId} from '../utils/ids';
import {
  initialCalmSessions,
  initialDecor,
  initialFish,
  initialFocusSessions,
  initialOnboarding,
  initialPlants,
  initialPreferences,
  initialTank,
} from './seed';
import {mmkvStorage} from './storage';

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const randomInRange = (min: number, max: number) =>
  Math.random() * (max - min) + min;

interface SpeciesMotionProfile {
  cruiseSpeed: number;
  maxSpeed: number;
  neighborRadius: number;
  wanderStrength: number;
  depthTarget: number;
  depthPull: number;
  turnBlend: number;
}

const getSpeciesMotionProfile = (speciesId: string): SpeciesMotionProfile => {
  const normalizedId = speciesId.toLowerCase();

  if (normalizedId.includes('shrimp')) {
    return {
      cruiseSpeed: 0.002,
      maxSpeed: 0.0045,
      neighborRadius: 0.15,
      wanderStrength: 0.00015,
      depthTarget: 0.8,
      depthPull: 0.0016,
      turnBlend: 0.3,
    };
  }

  if (normalizedId.includes('catfish') || normalizedId.includes('loach')) {
    return {
      cruiseSpeed: 0.0023,
      maxSpeed: 0.0052,
      neighborRadius: 0.18,
      wanderStrength: 0.00017,
      depthTarget: 0.78,
      depthPull: 0.0014,
      turnBlend: 0.24,
    };
  }

  if (normalizedId.includes('goldfish')) {
    return {
      cruiseSpeed: 0.0028,
      maxSpeed: 0.0065,
      neighborRadius: 0.23,
      wanderStrength: 0.00022,
      depthTarget: 0.56,
      depthPull: 0.001,
      turnBlend: 0.2,
    };
  }

  if (
    normalizedId.includes('tetra') ||
    normalizedId.includes('rasbora') ||
    normalizedId.includes('minnow')
  ) {
    return {
      cruiseSpeed: 0.0031,
      maxSpeed: 0.0062,
      neighborRadius: 0.24,
      wanderStrength: 0.0002,
      depthTarget: 0.45,
      depthPull: 0.00082,
      turnBlend: 0.18,
    };
  }

  return {
    cruiseSpeed: 0.0025,
    maxSpeed: 0.0058,
    neighborRadius: 0.2,
    wanderStrength: 0.00018,
    depthTarget: 0.55,
    depthPull: 0.0009,
    turnBlend: 0.2,
  };
};

export interface NaluStoreState {
  hydrated: boolean;
  launchCount: number;
  actionBarLabelsShown: number;
  muted: boolean;
  nightOverride: boolean;
  quickActionExpanded: boolean;
  zoomScale: number;
  currentForce: number;
  placementInProgress: boolean;
  activeMode: CalmModeId | null;
  activeModeStartedAt: string | null;
  tank: typeof initialTank;
  fish: Fish[];
  plants: typeof initialPlants;
  decor: Decor[];
  feedingParticles: FeedingParticle[];
  preferences: UserPreferences;
  onboarding: OnboardingState;
  focusState: FocusState;
  focusSessions: FocusSession[];
  calmSessions: CalmSession[];
  buildUndoStack: BuildUndoItem[];
  recentBuildChanges: BuildUndoItem[];
  selectedFishId: string | null;
}

export interface NaluStoreActions {
  markHydrated: () => void;
  markLaunch: () => void;
  dismissOnboarding: () => void;
  nextOnboardingCard: () => void;
  showOnboardingAgain: () => void;
  setQuickActionExpanded: (expanded: boolean) => void;
  setZoomScale: (scale: number) => void;
  setCurrentForce: (force: number) => void;
  setSelectedFishId: (fishId: string | null) => void;
  setPlacementInProgress: (active: boolean) => void;
  setNightOverride: (active: boolean) => void;
  toggleMute: () => void;
  feedFish: (x: number, y: number, count?: number) => void;
  removeParticle: (particleId: string) => void;
  cleanTank: () => void;
  updatePreference: <K extends keyof UserPreferences>(
    key: K,
    value: UserPreferences[K],
  ) => void;
  setActiveMode: (mode: CalmModeId | null) => void;
  completeCalmMode: () => void;
  startFocus: (taskLabel: string) => void;
  pauseFocus: () => void;
  resumeFocus: () => void;
  stopFocus: () => void;
  tickFocus: () => void;
  updateFishPositions: (deltaSeconds: number) => void;
  triggerFleeing: () => void;
  selectCompanionFish: (fishId: string) => void;
  addDecorItem: (decor: Omit<Decor, 'id' | 'createdAt'>) => void;
  updateDecorItem: (decorId: string, patch: Partial<Decor>) => void;
  removeDecorItem: (decorId: string) => void;
  undoLastBuildChange: () => void;
  undoBuildChangeById: (changeId: string) => void;
}

export type NaluStore = NaluStoreState & NaluStoreActions;

const createInitialFocusState = (): FocusState => ({
  phase: 'inactive',
  startedAt: null,
  remainingSeconds: initialPreferences.focusDuration * 60,
  totalSeconds: initialPreferences.focusDuration * 60,
  taskLabel: '',
  companionFishId: initialFish[0]?.id ?? null,
  lastTickAt: null,
});

const pushUndoStack = (stack: BuildUndoItem[], item: BuildUndoItem) =>
  [item, ...stack].slice(0, 10);

const pushRecent = (stack: BuildUndoItem[], item: BuildUndoItem) =>
  [item, ...stack].slice(0, 5);

const applyDecorPatch = (decor: Decor, patch: Partial<Decor>) => ({
  ...decor,
  ...patch,
});

const resolveCompanionFishId = (
  fish: Fish[],
  preferredFishId: string | null | undefined,
) => {
  if (!fish.length) {
    return null;
  }
  if (preferredFishId && fish.some(item => item.id === preferredFishId)) {
    return preferredFishId;
  }
  return fish[0].id;
};

export const useNaluStore = create<NaluStore>()(
  persist(
    (set, get) => ({
      hydrated: false,
      launchCount: 0,
      actionBarLabelsShown: 0,
      muted: false,
      nightOverride: false,
      quickActionExpanded: false,
      zoomScale: 1,
      currentForce: 0,
      placementInProgress: false,
      activeMode: null,
      activeModeStartedAt: null,
      tank: initialTank,
      fish: initialFish,
      plants: initialPlants,
      decor: initialDecor,
      feedingParticles: [],
      preferences: {
        ...initialPreferences,
        companionFishId: initialFish[0]?.id ?? '',
      },
      onboarding: initialOnboarding,
      focusState: createInitialFocusState(),
      focusSessions: initialFocusSessions,
      calmSessions: initialCalmSessions,
      buildUndoStack: [],
      recentBuildChanges: [],
      selectedFishId: null,

      markHydrated: () => {
        set({hydrated: true});
      },

      markLaunch: () => {
        const state = get();
        const launchCount = state.launchCount + 1;
        const actionBarLabelsShown = Math.min(launchCount, 5);
        set({launchCount, actionBarLabelsShown});
      },

      dismissOnboarding: () => {
        const onboarding = get().onboarding;
        const now = Date.now();
        const delta = now - onboarding.cardStartAt;
        const shouldSuppress = onboarding.visibleCardIndex === 0 && delta < 500;

        set({
          onboarding: {
            ...onboarding,
            enabled: false,
            dismissedAt: now,
            firstDismissDeltaMs: onboarding.visibleCardIndex === 0 ? delta : null,
            visibleCardIndex: shouldSuppress ? 3 : onboarding.visibleCardIndex,
          },
        });
      },

      nextOnboardingCard: () => {
        const onboarding = get().onboarding;
        if (!onboarding.enabled) {
          return;
        }

        const nextIndex = onboarding.visibleCardIndex + 1;
        if (nextIndex > 2) {
          set({
            onboarding: {
              ...onboarding,
              enabled: false,
              visibleCardIndex: 3,
            },
          });
          return;
        }

        set({
          onboarding: {
            ...onboarding,
            visibleCardIndex: nextIndex,
            cardStartAt: Date.now(),
          },
        });
      },

      showOnboardingAgain: () => {
        set({
          onboarding: {
            enabled: true,
            visibleCardIndex: 0,
            cardStartAt: Date.now(),
            dismissedAt: null,
            firstDismissDeltaMs: null,
          },
        });
      },

      setQuickActionExpanded: expanded => {
        set({quickActionExpanded: expanded});
      },

      setZoomScale: scale => {
        set({zoomScale: clamp(scale, 1, 4)});
      },

      setCurrentForce: force => {
        set({currentForce: clamp(force, -1, 1)});
      },

      setSelectedFishId: fishId => {
        set({selectedFishId: fishId});
      },

      setPlacementInProgress: active => {
        set({placementInProgress: active});
      },

      setNightOverride: active => {
        set({nightOverride: active});
      },

      toggleMute: () => {
        set(state => ({muted: !state.muted}));
      },

      feedFish: (x, y, count = Math.round(randomInRange(1, 3))) => {
        const particles: FeedingParticle[] = Array.from({length: count}, (_, index) => ({
          id: createId(`food_${index}`),
          x: clamp(x + randomInRange(-0.04, 0.04), 0.05, 0.95),
          y: clamp(y + randomInRange(-0.02, 0.02), 0.08, 0.35),
          velocityX: randomInRange(-0.0007, 0.0007),
          velocityY: randomInRange(0.0011, 0.0021),
          createdAt: Date.now(),
        }));

        set(state => ({
          feedingParticles: [...state.feedingParticles, ...particles].slice(-40),
          fish: state.fish.map(f => ({
            ...f,
            behaviorState: 'FEEDING',
            velocityX: f.velocityX * 1.2 + (x - f.positionX) * 0.007,
            velocityY: f.velocityY * 1.2 + (y - f.positionY) * 0.007,
          })),
        }));
      },

      removeParticle: particleId => {
        set(state => ({
          feedingParticles: state.feedingParticles.filter(p => p.id !== particleId),
        }));
      },

      cleanTank: () => {
        set(state => ({
          tank: {
            ...state.tank,
            waterClarity: clamp(state.tank.waterClarity + 0.1, 0.5, 1),
            waterBalance: clamp(state.tank.waterBalance + 0.05, 0.5, 1),
          },
        }));
      },

      updatePreference: (key, value) => {
        set(state => ({
          preferences: {
            ...state.preferences,
            [key]: value,
          },
        }));
      },

      setActiveMode: mode => {
        if (!mode) {
          set({
            activeMode: null,
            activeModeStartedAt: null,
          });
          return;
        }

        set({
          activeMode: mode,
          activeModeStartedAt: new Date().toISOString(),
        });
      },

      completeCalmMode: () => {
        const state = get();
        if (!state.activeMode || !state.activeModeStartedAt) {
          return;
        }

        const start = new Date(state.activeModeStartedAt);
        const end = new Date();
        const durationSeconds = Math.max(
          1,
          Math.round((end.getTime() - start.getTime()) / 1000),
        );

        const calmSession: CalmSession = {
          id: createId('calm_session'),
          mode: state.activeMode,
          startedAt: start.toISOString(),
          endedAt: end.toISOString(),
          durationSeconds,
        };

        set({
          calmSessions: [calmSession, ...state.calmSessions].slice(0, 300),
          activeMode: null,
          activeModeStartedAt: null,
        });
      },

      startFocus: taskLabel => {
        const state = get();
        const total = state.preferences.focusDuration * 60;
        const companionFishId = resolveCompanionFishId(
          state.fish,
          state.preferences.companionFishId,
        );

        set({
          focusState: {
            phase: 'focus',
            startedAt: Date.now(),
            remainingSeconds: total,
            totalSeconds: total,
            taskLabel: taskLabel.slice(0, 30),
            companionFishId,
            lastTickAt: Date.now(),
          },
        });
      },

      pauseFocus: () => {
        const focusState = get().focusState;
        if (focusState.phase === 'focus' || focusState.phase === 'break') {
          set({focusState: {...focusState, phase: 'paused'}});
        }
      },

      resumeFocus: () => {
        const focusState = get().focusState;
        if (focusState.phase === 'paused') {
          set({
            focusState: {
              ...focusState,
              phase: focusState.remainingSeconds <= 0 ? 'complete' : 'focus',
              lastTickAt: Date.now(),
            },
          });
        }
      },

      stopFocus: () => {
        const prefs = get().preferences;
        set({
          focusState: {
            ...createInitialFocusState(),
            remainingSeconds: prefs.focusDuration * 60,
            totalSeconds: prefs.focusDuration * 60,
          },
        });
      },

      tickFocus: () => {
        const state = get();
        const focusState = state.focusState;
        if (focusState.phase !== 'focus' && focusState.phase !== 'break') {
          return;
        }

        const now = Date.now();
        const elapsed = focusState.lastTickAt
          ? Math.floor((now - focusState.lastTickAt) / 1000)
          : 1;
        if (elapsed <= 0) {
          return;
        }

        const nextRemaining = Math.max(0, focusState.remainingSeconds - elapsed);

        if (nextRemaining > 0) {
          set({
            focusState: {
              ...focusState,
              remainingSeconds: nextRemaining,
              lastTickAt: now,
            },
          });
          return;
        }

        if (focusState.phase === 'focus') {
          const breakTotal = state.preferences.breakDuration * 60;
          const completedSession: FocusSession = {
            id: createId('focus_session'),
            startedAt: new Date(focusState.startedAt ?? now).toISOString(),
            endedAt: new Date(now).toISOString(),
            durationSeconds: focusState.totalSeconds,
            taskLabel: focusState.taskLabel,
            completedFeed: state.preferences.autoFeed,
          };

          set({
            focusSessions: [completedSession, ...state.focusSessions].slice(0, 300),
            focusState: {
              ...focusState,
              phase: 'break',
              totalSeconds: breakTotal,
              remainingSeconds: breakTotal,
              lastTickAt: now,
            },
          });

          if (state.preferences.autoFeed) {
            get().feedFish(0.5, 0.2, 3);
          }
          return;
        }

        set({
          focusState: {
            ...focusState,
            phase: 'complete',
            remainingSeconds: 0,
            lastTickAt: now,
          },
        });
      },

      updateFishPositions: deltaSeconds => {
        const state = get();
        const mode = state.activeMode;
        const motionScale = state.preferences.motionIntensity / 100;
        const focusBias = state.focusState.phase === 'focus' ? 0.75 : 1;
        const modeScale =
          mode === 'silent'
            ? 0.3
            : mode === 'schooling'
              ? 1.1
              : mode === 'nightWatch'
                ? 0.6
                : 1;

        const bounds = {minX: 0.04, maxX: 0.96, minY: 0.1, maxY: 0.92};
        const softBounds = {
          minX: bounds.minX + 0.08,
          maxX: bounds.maxX - 0.08,
          minY: bounds.minY + 0.08,
          maxY: bounds.maxY - 0.08,
        };

        const centerX = 0.5;
        const centerY = 0.5;
        const nowMs = Date.now();
        const now = nowMs / 1000;
        const foodTarget = state.feedingParticles[0] ?? null;

        const fish = state.fish.map((item, index, collection) => {
          const profile = getSpeciesMotionProfile(item.speciesId);
          const calmness = clamp(item.personalityCalm, 0.1, 1);
          const shyness = clamp(item.personalityShy, 0.1, 1);
          let separationX = 0;
          let separationY = 0;
          let alignmentX = 0;
          let alignmentY = 0;
          let cohesionX = 0;
          let cohesionY = 0;
          let neighborCount = 0;

          collection.forEach(other => {
            if (item.id === other.id) {
              return;
            }
            const dx = other.positionX - item.positionX;
            const dy = other.positionY - item.positionY;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < profile.neighborRadius) {
              neighborCount += 1;
              alignmentX += other.velocityX;
              alignmentY += other.velocityY;
              cohesionX += other.positionX;
              cohesionY += other.positionY;
              if (dist < profile.neighborRadius * 0.42) {
                separationX -= dx / (dist + 0.001);
                separationY -= dy / (dist + 0.001);
              }
            }
          });

          const schoolingBoost = mode === 'schooling' ? 1.8 : 1;
          const separationBoost = mode === 'schooling' ? 0.6 : 1.2;

          let targetVX = item.velocityX;
          let targetVY = item.velocityY;

          if (neighborCount > 0) {
            alignmentX /= neighborCount;
            alignmentY /= neighborCount;
            cohesionX = cohesionX / neighborCount - item.positionX;
            cohesionY = cohesionY / neighborCount - item.positionY;

            targetVX += separationX * 0.0016 * separationBoost;
            targetVY += separationY * 0.0016 * separationBoost;
            targetVX += alignmentX * 0.04 * schoolingBoost;
            targetVY += alignmentY * 0.04 * schoolingBoost;
            targetVX += cohesionX * 0.0012 * schoolingBoost;
            targetVY += cohesionY * 0.0012 * schoolingBoost;
          }

          if (foodTarget) {
            targetVX += (foodTarget.x - item.positionX) * 0.0025;
            targetVY += (foodTarget.y - item.positionY) * 0.0025;
          }

          if (
            state.focusState.phase === 'focus' &&
            item.id === state.focusState.companionFishId
          ) {
            targetVX += (centerX - item.positionX) * 0.0019;
            targetVY += (centerY - item.positionY) * 0.0019;
          }

          const wanderHeading =
            now * (0.66 + calmness * 0.58) + index * 1.37 + shyness * 2.6;
          targetVX += Math.cos(wanderHeading) * profile.wanderStrength;
          targetVY +=
            Math.sin(wanderHeading * 1.18 + index * 0.2) *
            profile.wanderStrength *
            0.72;

          const depthTarget = foodTarget
            ? clamp(foodTarget.y + 0.03, bounds.minY + 0.04, bounds.maxY - 0.04)
            : clamp(
                profile.depthTarget + (calmness - 0.5) * 0.08,
                bounds.minY + 0.04,
                bounds.maxY - 0.04,
              );
          targetVY += (depthTarget - item.positionY) * profile.depthPull;

          if (item.positionX < softBounds.minX) {
            targetVX += (softBounds.minX - item.positionX) * 0.009;
          } else if (item.positionX > softBounds.maxX) {
            targetVX -= (item.positionX - softBounds.maxX) * 0.009;
          }
          if (item.positionY < softBounds.minY) {
            targetVY += (softBounds.minY - item.positionY) * 0.009;
          } else if (item.positionY > softBounds.maxY) {
            targetVY -= (item.positionY - softBounds.maxY) * 0.009;
          }

          targetVX += state.currentForce * 0.00068;

          const blend = item.behaviorState === 'FLEEING' ? 0.34 : profile.turnBlend;
          let vx = item.velocityX + (targetVX - item.velocityX) * blend;
          let vy = item.velocityY + (targetVY - item.velocityY) * blend;

          const behaviorSpeedBoost =
            item.behaviorState === 'FLEEING'
              ? 2.2
              : item.behaviorState === 'FEEDING'
                ? 1.28
                : 1;
          const cruiseSpeed = profile.cruiseSpeed * motionScale * focusBias * modeScale;
          const speedLimit =
            profile.maxSpeed *
            behaviorSpeedBoost *
            motionScale *
            focusBias *
            modeScale;

          const speed = Math.sqrt(vx * vx + vy * vy);

          if (speed < cruiseSpeed) {
            vx += Math.cos(wanderHeading) * (cruiseSpeed - speed) * 0.42;
            vy += Math.sin(wanderHeading) * (cruiseSpeed - speed) * 0.32;
          }

          vx *= item.behaviorState === 'FLEEING' ? 0.996 : 0.988;
          vy *= item.behaviorState === 'FLEEING' ? 0.996 : 0.988;

          const postDragSpeed = Math.sqrt(vx * vx + vy * vy);
          if (postDragSpeed > speedLimit) {
            vx = (vx / postDragSpeed) * speedLimit;
            vy = (vy / postDragSpeed) * speedLimit;
          }

          let x = item.positionX + vx * deltaSeconds * 60;
          let y = item.positionY + vy * deltaSeconds * 60;

          if (x < bounds.minX || x > bounds.maxX) {
            vx *= -0.35;
            x = clamp(x, bounds.minX, bounds.maxX);
          }
          if (y < bounds.minY || y > bounds.maxY) {
            vy *= -0.32;
            y = clamp(y, bounds.minY, bounds.maxY);
          }

          return {
            ...item,
            positionX: x,
            positionY: y,
            velocityX: vx,
            velocityY: vy,
            behaviorState:
              state.feedingParticles.length > 0
                ? 'FEEDING'
                : item.behaviorState === 'FLEEING'
                  ? 'FORAGING'
                  : neighborCount >= 2
                    ? 'SCHOOLING'
                  : item.behaviorState,
          };
        });

        const feedingParticles = state.feedingParticles
          .map(particle => ({
            ...particle,
            x: clamp(particle.x + particle.velocityX * deltaSeconds * 60, 0.03, 0.97),
            y: clamp(particle.y + particle.velocityY * deltaSeconds * 60, 0.08, 0.95),
            velocityX: particle.velocityX * 0.992,
            velocityY: clamp(particle.velocityY + 0.00025, 0.0004, 0.01),
          }))
          .filter(particle => nowMs - particle.createdAt < 6000 && particle.y < 0.95);

        set({fish, feedingParticles});
      },

      triggerFleeing: () => {
        set(state => ({
          fish: state.fish.map(item => ({
            ...item,
            behaviorState: 'FLEEING',
            velocityX: (item.positionX - 0.5) * 0.03,
            velocityY: (item.positionY - 0.5) * 0.03,
          })),
        }));
      },

      selectCompanionFish: fishId => {
        set(state => ({
          preferences: {
            ...state.preferences,
            companionFishId: fishId,
          },
          focusState: {
            ...state.focusState,
            companionFishId: fishId,
          },
        }));
      },

      addDecorItem: decorPatch => {
        const entry: Decor = {
          id: createId('decor'),
          createdAt: new Date().toISOString(),
          ...decorPatch,
        };

        const undoItem: BuildUndoItem = {
          id: createId('undo'),
          type: 'add',
          decorId: entry.id,
          previous: null,
          next: entry,
          createdAt: new Date().toISOString(),
        };

        set(state => ({
          decor: [...state.decor, entry],
          buildUndoStack: pushUndoStack(state.buildUndoStack, undoItem),
          recentBuildChanges: pushRecent(state.recentBuildChanges, undoItem),
          placementInProgress: false,
        }));
      },

      updateDecorItem: (decorId, patch) => {
        const state = get();
        const previous = state.decor.find(item => item.id === decorId);
        if (!previous) {
          return;
        }

        const next = applyDecorPatch(previous, patch);
        const undoItem: BuildUndoItem = {
          id: createId('undo'),
          type: 'update',
          decorId,
          previous,
          next,
          createdAt: new Date().toISOString(),
        };

        set({
          decor: state.decor.map(item => (item.id === decorId ? next : item)),
          buildUndoStack: pushUndoStack(state.buildUndoStack, undoItem),
          recentBuildChanges: pushRecent(state.recentBuildChanges, undoItem),
        });
      },

      removeDecorItem: decorId => {
        const state = get();
        const previous = state.decor.find(item => item.id === decorId);
        if (!previous) {
          return;
        }

        const undoItem: BuildUndoItem = {
          id: createId('undo'),
          type: 'remove',
          decorId,
          previous,
          next: null,
          createdAt: new Date().toISOString(),
        };

        set({
          decor: state.decor.filter(item => item.id !== decorId),
          buildUndoStack: pushUndoStack(state.buildUndoStack, undoItem),
          recentBuildChanges: pushRecent(state.recentBuildChanges, undoItem),
        });
      },

      undoLastBuildChange: () => {
        const state = get();
        const [last, ...rest] = state.buildUndoStack;
        if (!last) {
          return;
        }

        const decor = [...state.decor];
        if (last.type === 'add') {
          const idx = decor.findIndex(item => item.id === last.decorId);
          if (idx >= 0) {
            decor.splice(idx, 1);
          }
        } else if (last.type === 'remove') {
          if (last.previous) {
            decor.push(last.previous);
          }
        } else if (last.type === 'update') {
          const idx = decor.findIndex(item => item.id === last.decorId);
          if (idx >= 0 && last.previous) {
            decor[idx] = last.previous;
          }
        }

        set({
          decor,
          buildUndoStack: rest,
          recentBuildChanges: state.recentBuildChanges.filter(item => item.id !== last.id),
        });
      },

      undoBuildChangeById: changeId => {
        const state = get();
        const change = state.recentBuildChanges.find(item => item.id === changeId);
        if (!change) {
          return;
        }

        const stack = state.buildUndoStack.filter(item => item.id !== change.id);
        let decor = [...state.decor];

        if (change.type === 'add') {
          decor = decor.filter(item => item.id !== change.decorId);
        }
        if (change.type === 'remove' && change.previous) {
          decor = [...decor, change.previous];
        }
        if (change.type === 'update' && change.previous) {
          decor = decor.map(item =>
            item.id === change.decorId ? change.previous ?? item : item,
          );
        }

        set({
          decor,
          buildUndoStack: stack,
          recentBuildChanges: state.recentBuildChanges.filter(
            item => item.id !== change.id,
          ),
        });
      },
    }),
    {
      name: 'nalu-store-v1',
      storage: createJSONStorage(() => mmkvStorage),
      partialize: state => ({
        launchCount: state.launchCount,
        actionBarLabelsShown: state.actionBarLabelsShown,
        muted: state.muted,
        nightOverride: state.nightOverride,
        tank: state.tank,
        plants: state.plants,
        decor: state.decor,
        preferences: state.preferences,
        onboarding: state.onboarding,
        focusSessions: state.focusSessions,
        calmSessions: state.calmSessions,
        buildUndoStack: state.buildUndoStack,
        recentBuildChanges: state.recentBuildChanges,
      }),
      onRehydrateStorage: () => () => {
        setTimeout(() => {
          const store = useNaluStore.getState();
          const companionFishId = resolveCompanionFishId(
            store.fish,
            store.preferences.companionFishId,
          );
          if (
            companionFishId &&
            companionFishId !== store.preferences.companionFishId
          ) {
            store.updatePreference('companionFishId', companionFishId);
          }
          store.markHydrated();
        }, 0);
      },
    },
  ),
);
