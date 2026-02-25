import {
  CalmSession,
  Decor,
  Fish,
  FocusSession,
  OnboardingState,
  Plant,
  Tank,
  UserPreferences,
} from '../types/domain';
import {createId} from '../utils/ids';

const now = new Date().toISOString();

export const initialTank: Tank = {
  id: 'tank_default',
  name: 'Nalu Home Tank',
  biome: 'amazon',
  style: 'natural',
  background: 'background-amazon-riverbank',
  substrate: 'substrate-leaf-litter',
  lightCycleMode: 'auto',
  lightPhase: 'day',
  waterClarity: 0.88,
  waterBalance: 0.9,
  waterTemperature: 24.5,
  createdAt: now,
};

export const initialFish: Fish[] = [
  {
    id: createId('fish'),
    speciesId: 'fish-neon-tetra',
    name: 'Koa',
    personalityShy: 0.24,
    personalityCalm: 0.82,
    positionX: 0.3,
    positionY: 0.45,
    velocityX: 0.0028,
    velocityY: 0.0009,
    behaviorState: 'FORAGING',
    addedAt: now,
  },
  {
    id: createId('fish'),
    speciesId: 'fish-neon-tetra',
    name: 'Lani',
    personalityShy: 0.18,
    personalityCalm: 0.77,
    positionX: 0.42,
    positionY: 0.38,
    velocityX: 0.0022,
    velocityY: 0.0013,
    behaviorState: 'SCHOOLING',
    addedAt: now,
  },
  {
    id: createId('fish'),
    speciesId: 'fish-corydoras-catfish',
    name: 'Mako',
    personalityShy: 0.41,
    personalityCalm: 0.63,
    positionX: 0.55,
    positionY: 0.73,
    velocityX: 0.0014,
    velocityY: -0.0004,
    behaviorState: 'FORAGING',
    addedAt: now,
  },
  {
    id: createId('fish'),
    speciesId: 'fish-amano-shrimp',
    name: 'Piko',
    personalityShy: 0.64,
    personalityCalm: 0.71,
    positionX: 0.66,
    positionY: 0.68,
    velocityX: -0.0011,
    velocityY: 0.0003,
    behaviorState: 'EXPLORING',
    addedAt: now,
  },
];

export const initialPlants: Plant[] = [
  {
    id: createId('plant'),
    type: 'plant-vallisneria',
    positionX: 0.18,
    positionY: 0.78,
    scale: 1.05,
    growthStage: 1,
    lastTrimmedAt: now,
  },
  {
    id: createId('plant'),
    type: 'plant-amazon-sword',
    positionX: 0.75,
    positionY: 0.79,
    scale: 1.2,
    growthStage: 1,
    lastTrimmedAt: now,
  },
  {
    id: createId('plant'),
    type: 'plant-java-moss',
    positionX: 0.48,
    positionY: 0.82,
    scale: 1,
    growthStage: 0.8,
    lastTrimmedAt: now,
  },
];

export const initialDecor: Decor[] = [
  {
    id: createId('decor'),
    type: 'hardscape-amazon-driftwood',
    positionX: 0.35,
    positionY: 0.83,
    scale: 1,
    rotation: -6,
    createdAt: now,
  },
  {
    id: createId('decor'),
    type: 'hardscape-river-pebbles',
    positionX: 0.68,
    positionY: 0.84,
    scale: 0.95,
    rotation: 3,
    createdAt: now,
  },
];

export const initialPreferences: UserPreferences = {
  motionIntensity: 100,
  soundFilterVol: 55,
  soundWaterVol: 65,
  soundNatureVol: 40,
  soundPinkVol: 0,
  colorSaturation: 100,
  noSurprises: false,
  hapticIntensity: 'light',
  focusDuration: 25,
  breakDuration: 5,
  companionFishId: '',
  autoFeed: true,
  largeUiMode: false,
  notificationsAquariumBreak: false,
  notificationsFocusNudge: false,
  reduceMotionOverride: false,
};

export const initialFocusSessions: FocusSession[] = [];

export const initialCalmSessions: CalmSession[] = [];

export const initialOnboarding: OnboardingState = {
  enabled: true,
  visibleCardIndex: 0,
  cardStartAt: Date.now(),
  dismissedAt: null,
  firstDismissDeltaMs: null,
};
