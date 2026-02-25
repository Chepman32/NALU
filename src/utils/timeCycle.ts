export type LightPhase = 'dawn' | 'day' | 'dusk' | 'night';

export const getLightPhase = (date: Date): LightPhase => {
  const hour = date.getHours() + date.getMinutes() / 60;
  if (hour >= 5.5 && hour < 6.5) {
    return 'dawn';
  }
  if (hour >= 6.5 && hour < 18.5) {
    return 'day';
  }
  if (hour >= 18.5 && hour < 19.5) {
    return 'dusk';
  }
  return 'night';
};

export const phaseIntensity = (phase: LightPhase): number => {
  switch (phase) {
    case 'dawn':
      return 0.6;
    case 'day':
      return 1;
    case 'dusk':
      return 0.7;
    default:
      return 0.4;
  }
};
