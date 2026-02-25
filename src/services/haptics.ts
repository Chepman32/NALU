import ReactNativeHapticFeedback, {
  HapticFeedbackTypes,
} from 'react-native-haptic-feedback';

import {useNaluStore} from '../store/useNaluStore';

const options = {
  enableVibrateFallback: true,
  ignoreAndroidSystemSettings: false,
};

export type HapticType = keyof typeof HapticFeedbackTypes | HapticFeedbackTypes;

const mapIntensityToType = (
  intensity: 'off' | 'light' | 'medium' | 'strong',
): HapticType | null => {
  switch (intensity) {
    case 'off':
      return null;
    case 'light':
      return HapticFeedbackTypes.impactLight;
    case 'medium':
      return HapticFeedbackTypes.impactMedium;
    case 'strong':
      return HapticFeedbackTypes.impactHeavy;
    default:
      return HapticFeedbackTypes.impactLight;
  }
};

export const triggerHaptic = (type?: HapticType) => {
  const intensity = useNaluStore.getState().preferences.hapticIntensity;
  const resolved = type ?? mapIntensityToType(intensity);
  if (!resolved) {
    return;
  }
  ReactNativeHapticFeedback.trigger(resolved, options);
};
