export type BiomeId =
  | 'amazon'
  | 'iwagumi'
  | 'shrimpGarden'
  | 'goldfishPond'
  | 'mountainStream'
  | 'blackwater';

export type FishBehaviorState =
  | 'IDLE'
  | 'FORAGING'
  | 'SCHOOLING'
  | 'FLEEING'
  | 'FEEDING'
  | 'RESTING'
  | 'EXPLORING';

export type CalmModeId =
  | 'bubbles'
  | 'schooling'
  | 'plantSway'
  | 'nightWatch'
  | 'silent'
  | 'grounding';

export type BuildCategory =
  | 'fish'
  | 'plants'
  | 'hardscape'
  | 'substrate'
  | 'background'
  | 'decor';

export interface Tank {
  id: string;
  name: string;
  biome: BiomeId;
  style: string;
  background: string;
  substrate: string;
  lightCycleMode: 'auto' | 'manual';
  lightPhase: 'dawn' | 'day' | 'dusk' | 'night';
  waterClarity: number;
  waterBalance: number;
  waterTemperature: number;
  createdAt: string;
}

export interface Species {
  id: string;
  commonName: string;
  scientificName: string;
  category: string;
  schoolingMinCount: number;
  baseSpeed: number;
  thumbnailURL: string;
  behaviorConfig: Record<string, number | string>;
}

export interface Fish {
  id: string;
  speciesId: string;
  name: string;
  personalityShy: number;
  personalityCalm: number;
  positionX: number;
  positionY: number;
  velocityX: number;
  velocityY: number;
  behaviorState: FishBehaviorState;
  addedAt: string;
}

export interface Plant {
  id: string;
  type: string;
  positionX: number;
  positionY: number;
  scale: number;
  growthStage: number;
  lastTrimmedAt: string;
}

export interface Decor {
  id: string;
  type: string;
  positionX: number;
  positionY: number;
  scale: number;
  rotation: number;
  createdAt: string;
}

export interface FocusSession {
  id: string;
  startedAt: string;
  endedAt: string | null;
  durationSeconds: number;
  taskLabel: string;
  completedFeed: boolean;
}

export interface CalmSession {
  id: string;
  mode: CalmModeId;
  startedAt: string;
  endedAt: string;
  durationSeconds: number;
}

export interface UserPreferences {
  motionIntensity: number;
  soundFilterVol: number;
  soundWaterVol: number;
  soundNatureVol: number;
  soundPinkVol: number;
  colorSaturation: number;
  noSurprises: boolean;
  hapticIntensity: 'off' | 'light' | 'medium' | 'strong';
  focusDuration: number;
  breakDuration: number;
  companionFishId: string;
  autoFeed: boolean;
  largeUiMode: boolean;
  notificationsAquariumBreak: boolean;
  notificationsFocusNudge: boolean;
  reduceMotionOverride: boolean;
}

export interface BuildUndoItem {
  id: string;
  type: 'add' | 'update' | 'remove';
  decorId: string;
  previous: Decor | null;
  next: Decor | null;
  createdAt: string;
}

export interface BuildCatalogItem {
  id: string;
  category: BuildCategory;
  name: string;
  description: string;
  imageUrl: string;
  icon: string;
  simple: boolean;
  minScale: number;
  maxScale: number;
}

export interface FeedingParticle {
  id: string;
  x: number;
  y: number;
  velocityX: number;
  velocityY: number;
  createdAt: number;
}

export type FocusPhase = 'inactive' | 'focus' | 'break' | 'complete' | 'paused';

export interface FocusState {
  phase: FocusPhase;
  startedAt: number | null;
  remainingSeconds: number;
  totalSeconds: number;
  taskLabel: string;
  companionFishId: string | null;
  lastTickAt: number | null;
}

export interface OnboardingState {
  enabled: boolean;
  visibleCardIndex: number;
  cardStartAt: number;
  dismissedAt: number | null;
  firstDismissDeltaMs: number | null;
}
