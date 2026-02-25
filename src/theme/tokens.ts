import {TextStyle, ViewStyle} from 'react-native';

export const color = {
  primary: '#2E86C1',
  primaryVariant: '#1A5276',
  onPrimary: '#FFFFFF',
  success: '#2ECC71',
  warning: '#F39C12',
  error: '#E74C3C',
  info: '#3498DB',
  background: '#0A0E1A',
  surface: '#131929',
  surfaceElevated: '#1C2538',
  overlay: 'rgba(10,14,26,0.85)',
  onSurface: '#E8ECF4',
  onSurfaceSecondary: '#8A94AE',
  divider: 'rgba(232,236,244,0.12)',
  blurSurface: 'rgba(19,25,41,0.75)',
  tankNight: '#0D1F35',
  tankDay: '#FFF3DC',
};

export const biomePalette = {
  amazon: {
    waterTint: 'rgba(180, 120, 40, 0.15)',
    caustic: '#D4A24A',
    dayAmbient: '#FFF3DC',
    nightAmbient: '#1A1000',
  },
  iwagumi: {
    waterTint: 'rgba(200, 220, 240, 0.08)',
    caustic: '#B0D4F0',
    dayAmbient: '#FFFFFF',
    nightAmbient: '#0D1F35',
  },
  shrimpGarden: {
    waterTint: 'rgba(120, 180, 80, 0.10)',
    caustic: '#A8D080',
    dayAmbient: '#EFFFDC',
    nightAmbient: '#0A1A00',
  },
  goldfishPond: {
    waterTint: 'rgba(255, 200, 100, 0.12)',
    caustic: '#FFD890',
    dayAmbient: '#FFF8DC',
    nightAmbient: '#1A1400',
  },
  mountainStream: {
    waterTint: 'rgba(100, 160, 200, 0.15)',
    caustic: '#90C8E8',
    dayAmbient: '#DCECF8',
    nightAmbient: '#071428',
  },
  blackwater: {
    waterTint: 'rgba(160, 100, 30, 0.25)',
    caustic: '#C8943C',
    dayAmbient: '#F8E8C0',
    nightAmbient: '#180C00',
  },
} as const;

export const modeAccent = {
  bubbles: '#6BC8FF',
  schooling: '#48A8E8',
  plantSway: '#5DBB89',
  nightWatch: '#7DA4FF',
  silent: '#A0AABF',
  grounding: '#77D7D1',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

export const animation = {
  springDefault: {damping: 15, stiffness: 150, mass: 1},
  springSnappy: {damping: 12, stiffness: 200, mass: 1},
  springGentle: {damping: 20, stiffness: 180, mass: 1},
  timingVeryFast: {duration: 100},
  timingFast: {duration: 200},
  timingNormal: {duration: 300},
  timingSlow: {duration: 500},
} as const;

export const shadow = {
  sm: {
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.12,
    shadowRadius: 3,
    elevation: 1,
  } satisfies ViewStyle,
  md: {
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.16,
    shadowRadius: 12,
    elevation: 4,
  } satisfies ViewStyle,
  lg: {
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 8},
    shadowOpacity: 0.2,
    shadowRadius: 24,
    elevation: 8,
  } satisfies ViewStyle,
} as const;

export const typography = {
  display: {
    fontSize: 34,
    fontWeight: '700',
    lineHeight: 41,
    letterSpacing: -0.4,
  },
  title1: {
    fontSize: 28,
    fontWeight: '700',
    lineHeight: 34,
    letterSpacing: -0.3,
  },
  title2: {
    fontSize: 22,
    fontWeight: '600',
    lineHeight: 28,
    letterSpacing: -0.2,
  },
  title3: {
    fontSize: 20,
    fontWeight: '600',
    lineHeight: 25,
    letterSpacing: -0.2,
  },
  headline: {
    fontSize: 17,
    fontWeight: '600',
    lineHeight: 22,
    letterSpacing: -0.1,
  },
  body: {
    fontSize: 17,
    fontWeight: '400',
    lineHeight: 22,
    letterSpacing: 0,
  },
  callout: {
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 21,
    letterSpacing: 0,
  },
  caption1: {
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 16,
    letterSpacing: 0,
  },
  caption2: {
    fontSize: 11,
    fontWeight: '400',
    lineHeight: 13,
    letterSpacing: 0.2,
    fontFamily: 'Menlo',
  },
} as const satisfies Record<string, TextStyle>;

export const tankLayerOrder = {
  background: 1,
  substrate: 2,
  backPlants: 3,
  hardscape: 4,
  midPlants: 5,
  fish: 6,
  frontPlants: 7,
  surface: 8,
  reflection: 9,
  caustics: 10,
  ui: 11,
} as const;
