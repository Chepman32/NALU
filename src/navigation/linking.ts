import {LinkingOptions} from '@react-navigation/native';

import {RootStackParamList} from './types';

export const linking: LinkingOptions<RootStackParamList> = {
  prefixes: ['nalu://'],
  config: {
    screens: {
      SPLASH: 'splash',
      MAIN_TABS: {
        screens: {
          TANK_TAB: {
            screens: {
              TANK: 'tank',
            },
          },
          MODES_TAB: {
            screens: {
              MODES_SELECTOR: 'modes/selector',
              MODES_ACTIVE: 'modes/active/:modeId',
            },
          },
          BUILD_TAB: {
            screens: {
              BUILD_BROWSER: 'build/browser',
            },
          },
          PROFILE_TAB: {
            screens: {
              PROFILE_HOME: 'profile',
              PROFILE_INSIGHTS: 'profile/insights',
              PROFILE_SETTINGS: 'profile/settings',
              SETTINGS_SENSORY: 'profile/settings/sensory',
              PROFILE_ABOUT: 'profile/about',
            },
          },
        },
      },
    },
  },
};
