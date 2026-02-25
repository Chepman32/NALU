import {Platform} from 'react-native';

import {useNaluStore} from '../store/useNaluStore';

export interface NotificationRequestResult {
  granted: boolean;
  reason?: string;
}

/**
 * Local-only notification service placeholder.
 * Native bridge wiring is intentionally isolated here so app logic is platform-agnostic.
 */
export const notificationService = {
  async requestPermissions(): Promise<NotificationRequestResult> {
    if (Platform.OS !== 'ios') {
      return {granted: true, reason: 'Android permissions handled by manifest'};
    }

    // Bridge-friendly fallback. Replace with UNUserNotificationCenter integration.
    return {granted: true};
  },

  async scheduleAquariumBreakReminder() {
    const enabled = useNaluStore.getState().preferences.notificationsAquariumBreak;
    if (!enabled) {
      return;
    }
    // Intentionally no-op in JS-only layer. Native scheduler can be attached here.
  },

  async scheduleFocusNudgeReminder() {
    const state = useNaluStore.getState();
    const enabled = state.preferences.notificationsFocusNudge;
    if (!enabled || state.focusSessions.length < 3) {
      return;
    }
    // Intentionally no-op in JS-only layer. Native scheduler can be attached here.
  },

  async stopCategory() {
    // no-op placeholder for native cancellation implementation.
  },
};
