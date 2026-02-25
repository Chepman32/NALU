export const formatTimer = (seconds: number) => {
  const clamped = Math.max(0, seconds);
  const mins = Math.floor(clamped / 60)
    .toString()
    .padStart(2, '0');
  const secs = Math.floor(clamped % 60)
    .toString()
    .padStart(2, '0');
  return `${mins}:${secs}`;
};

export const formatMinutes = (seconds: number) => {
  return Math.max(1, Math.round(seconds / 60));
};

export const dayShort = (isoDate: string) =>
  new Date(isoDate).toLocaleDateString(undefined, {weekday: 'short'});
