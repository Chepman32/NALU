import {useNaluStore} from '../store/useNaluStore';

/**
 * Widget bridge abstraction. JS implementation stores export-ready snapshot metadata.
 * Native WidgetKit extension can consume these files from shared container.
 */
export const widgetBridge = {
  async exportSnapshotMetadata() {
    const state = useNaluStore.getState();
    return {
      tankId: state.tank.id,
      lightPhase: state.tank.lightPhase,
      fishCount: state.fish.length,
      calmMinutesToday: Math.round(
        state.calmSessions
          .filter(session => {
            const date = new Date(session.startedAt);
            const now = new Date();
            return (
              date.getFullYear() === now.getFullYear() &&
              date.getMonth() === now.getMonth() &&
              date.getDate() === now.getDate()
            );
          })
          .reduce((total, session) => total + session.durationSeconds, 0) / 60,
      ),
      updatedAt: new Date().toISOString(),
    };
  },
};
