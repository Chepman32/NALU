import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import {NaluIcon} from '../components/common/NaluIcon';
import {SplashScreen} from '../screens/SplashScreen';
import {BuildBrowserScreen} from '../screens/build/BuildBrowserScreen';
import {ActiveModeScreen} from '../screens/modes/ActiveModeScreen';
import {ModesSelectorScreen} from '../screens/modes/ModesSelectorScreen';
import {AboutScreen} from '../screens/profile/AboutScreen';
import {InsightsScreen} from '../screens/profile/InsightsScreen';
import {ProfileHomeScreen} from '../screens/profile/ProfileHomeScreen';
import {SensoryControlsScreen} from '../screens/profile/SensoryControlsScreen';
import {SettingsScreen} from '../screens/profile/SettingsScreen';
import {TankScreen} from '../screens/tank/TankScreen';
import {useNaluStore} from '../store/useNaluStore';
import {color} from '../theme';

import {
  BuildStackParamList,
  ModesStackParamList,
  ProfileStackParamList,
  RootStackParamList,
  TabParamList,
  TankStackParamList,
} from './types';

const RootStack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();
const TankStack = createNativeStackNavigator<TankStackParamList>();
const ModesStack = createNativeStackNavigator<ModesStackParamList>();
const BuildStack = createNativeStackNavigator<BuildStackParamList>();
const ProfileStack = createNativeStackNavigator<ProfileStackParamList>();

const TANK_TAB_ICON = 'waves';

const TabIcon = ({routeName, focused}: {routeName: keyof TabParamList; focused: boolean}) => {
  if (routeName === 'TANK_TAB') {
    return (
      <NaluIcon
        name={TANK_TAB_ICON}
        size={20}
        color={focused ? color.primary : color.onSurfaceSecondary}
      />
    );
  }
  if (routeName === 'MODES_TAB') {
    return (
      <NaluIcon
        name="meditation"
        size={20}
        color={focused ? color.primary : color.onSurfaceSecondary}
      />
    );
  }
  if (routeName === 'BUILD_TAB') {
    return (
      <NaluIcon
        name="hammer-wrench"
        size={20}
        color={focused ? color.primary : color.onSurfaceSecondary}
      />
    );
  }

  return (
    <NaluIcon
      name="account-circle-outline"
      size={20}
      color={focused ? color.primary : color.onSurfaceSecondary}
    />
  );
};

const sharedTabOptions = {
  headerShown: false,
  tabBarShowLabel: true,
  tabBarStyle: {
    backgroundColor: 'rgba(10,14,26,0.95)',
    borderTopColor: 'rgba(232,236,244,0.1)',
  },
  tabBarActiveTintColor: color.primary,
  tabBarInactiveTintColor: color.onSurfaceSecondary,
};

const tankTabIcon = ({focused}: {focused: boolean}) => (
  <TabIcon routeName="TANK_TAB" focused={focused} />
);
const modesTabIcon = ({focused}: {focused: boolean}) => (
  <TabIcon routeName="MODES_TAB" focused={focused} />
);
const buildTabIcon = ({focused}: {focused: boolean}) => (
  <TabIcon routeName="BUILD_TAB" focused={focused} />
);
const profileTabIcon = ({focused}: {focused: boolean}) => (
  <TabIcon routeName="PROFILE_TAB" focused={focused} />
);

const TankStackNavigator = () => (
  <TankStack.Navigator screenOptions={{headerShown: false}}>
    <TankStack.Screen name="TANK" component={TankScreen} />
  </TankStack.Navigator>
);

const ModesStackNavigator = () => (
  <ModesStack.Navigator
    screenOptions={{
      headerShown: false,
      animation: 'slide_from_right',
    }}>
    <ModesStack.Screen name="MODES_SELECTOR" component={ModesSelectorScreen} />
    <ModesStack.Screen
      name="MODES_ACTIVE"
      component={ActiveModeScreen}
      options={{
        presentation: 'transparentModal',
        animation: 'fade',
      }}
    />
  </ModesStack.Navigator>
);

const BuildStackNavigator = () => (
  <BuildStack.Navigator screenOptions={{headerShown: false}}>
    <BuildStack.Screen name="BUILD_BROWSER" component={BuildBrowserScreen} />
  </BuildStack.Navigator>
);

const ProfileStackNavigator = () => (
  <ProfileStack.Navigator
    screenOptions={{
      headerStyle: {backgroundColor: color.background},
      headerTintColor: color.onSurface,
      headerShadowVisible: false,
      contentStyle: {backgroundColor: color.background},
    }}>
    <ProfileStack.Screen
      name="PROFILE_HOME"
      component={ProfileHomeScreen}
      options={{headerShown: false}}
    />
    <ProfileStack.Screen
      name="PROFILE_INSIGHTS"
      component={InsightsScreen}
      options={{title: 'Insights'}}
    />
    <ProfileStack.Screen
      name="PROFILE_SETTINGS"
      component={SettingsScreen}
      options={{title: 'Settings'}}
    />
    <ProfileStack.Screen
      name="SETTINGS_SENSORY"
      component={SensoryControlsScreen}
      options={{title: 'Sensory Controls'}}
    />
    <ProfileStack.Screen
      name="PROFILE_ABOUT"
      component={AboutScreen}
      options={{title: 'About'}}
    />
  </ProfileStack.Navigator>
);

const MainTabs = () => (
  <Tab.Navigator screenOptions={sharedTabOptions}>
    <Tab.Screen
      name="TANK_TAB"
      component={TankStackNavigator}
      options={{tabBarLabel: 'Tank', tabBarIcon: tankTabIcon}}
    />
    <Tab.Screen
      name="MODES_TAB"
      component={ModesStackNavigator}
      options={{tabBarLabel: 'Modes', tabBarIcon: modesTabIcon}}
    />
    <Tab.Screen
      name="BUILD_TAB"
      component={BuildStackNavigator}
      options={{tabBarLabel: 'Build', tabBarIcon: buildTabIcon}}
    />
    <Tab.Screen
      name="PROFILE_TAB"
      component={ProfileStackNavigator}
      options={{tabBarLabel: 'Profile', tabBarIcon: profileTabIcon}}
    />
  </Tab.Navigator>
);

export const RootNavigator = () => {
  const launchCount = useNaluStore(state => state.launchCount);

  return (
    <RootStack.Navigator
      screenOptions={{headerShown: false}}
      initialRouteName={launchCount > 0 ? 'MAIN_TABS' : 'SPLASH'}>
      <RootStack.Screen name="SPLASH" component={SplashScreen} />
      <RootStack.Screen name="MAIN_TABS" component={MainTabs} />
    </RootStack.Navigator>
  );
};
