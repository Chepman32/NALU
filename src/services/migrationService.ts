import {useNaluStore} from '../store/useNaluStore';
import {initialDecor, initialFish, initialPlants, initialTank} from '../store/seed';

export interface MigrationCheck {
  ok: boolean;
  recoverable: boolean;
  message?: string;
}

/**
 * JS-level migration guard. Use this as fallback if native DB migration fails.
 */
export const migrationService = {
  async runSafetyCheck(): Promise<MigrationCheck> {
    try {
      const state = useNaluStore.getState();
      if (!state.tank?.id || !Array.isArray(state.fish)) {
        return {
          ok: false,
          recoverable: true,
          message: 'Data shape invalid. Reset is available.',
        };
      }

      return {ok: true, recoverable: true};
    } catch (error) {
      return {
        ok: false,
        recoverable: true,
        message: error instanceof Error ? error.message : 'Unknown migration error',
      };
    }
  },

  resetToSafeDefaults() {
    useNaluStore.setState(state => ({
      ...state,
      tank: initialTank,
      fish: initialFish,
      plants: initialPlants,
      decor: initialDecor,
      focusSessions: [],
      calmSessions: [],
      buildUndoStack: [],
      recentBuildChanges: [],
    }));
  },
};
