import {CalmModeId} from '../types/domain';

export type TankStackParamList = {
  TANK: undefined;
};

export type ModesStackParamList = {
  MODES_SELECTOR: undefined;
  MODES_ACTIVE: {modeId: CalmModeId};
};

export type BuildStackParamList = {
  BUILD_BROWSER: undefined;
};

export type ProfileStackParamList = {
  PROFILE_HOME: undefined;
  PROFILE_INSIGHTS: undefined;
  PROFILE_SETTINGS: undefined;
  SETTINGS_SENSORY: undefined;
  PROFILE_ABOUT: undefined;
};

export type TabParamList = {
  TANK_TAB: undefined;
  MODES_TAB: undefined;
  BUILD_TAB: undefined;
  PROFILE_TAB: undefined;
};

export type RootStackParamList = {
  SPLASH: undefined;
  MAIN_TABS: undefined;
};
