import React from 'react';
import {StyleSheet, Switch, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useShallow} from 'zustand/react/shallow';

import {ListRow} from '../../components/common/ListRow';
import {NaluText} from '../../components/common/NaluText';
import {notificationService} from '../../services/notificationService';
import {useNaluStore} from '../../store/useNaluStore';
import {color, spacing} from '../../theme';
import {ProfileStackParamList} from '../../navigation/types';

type Props = NativeStackScreenProps<ProfileStackParamList, 'PROFILE_SETTINGS'>;

export const SettingsScreen = ({navigation}: Props) => {
  const {preferences, updatePreference} = useNaluStore(
    useShallow(state => ({
      preferences: state.preferences,
      updatePreference: state.updatePreference,
    })),
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <NaluText variant="title1">Settings</NaluText>
      </View>

      <NaluText variant="caption2" style={styles.sectionTitle} colorOverride={color.onSurfaceSecondary}>
        SENSORY CONTROLS
      </NaluText>
      <ListRow
        title="Sensory Controls"
        subtitle="Motion, audio, saturation, haptics"
        icon="tune"
        onPress={() => navigation.navigate('SETTINGS_SENSORY')}
      />

      <NaluText variant="caption2" style={styles.sectionTitle} colorOverride={color.onSurfaceSecondary}>
        DISPLAY
      </NaluText>
      <ListRow
        title="Large UI Mode"
        right={
          <Switch
            value={preferences.largeUiMode}
            onValueChange={value => updatePreference('largeUiMode', value)}
            thumbColor={preferences.largeUiMode ? color.primary : '#fff'}
          />
        }
      />

      <NaluText variant="caption2" style={styles.sectionTitle} colorOverride={color.onSurfaceSecondary}>
        NOTIFICATIONS
      </NaluText>
      <ListRow
        title="Aquarium Break"
        right={
          <Switch
            value={preferences.notificationsAquariumBreak}
            onValueChange={async value => {
              updatePreference('notificationsAquariumBreak', value);
              if (value) {
                await notificationService.requestPermissions();
                await notificationService.scheduleAquariumBreakReminder();
              }
            }}
            thumbColor={preferences.notificationsAquariumBreak ? color.primary : '#fff'}
          />
        }
      />
      <ListRow
        title="Focus Nudge"
        right={
          <Switch
            value={preferences.notificationsFocusNudge}
            onValueChange={async value => {
              updatePreference('notificationsFocusNudge', value);
              if (value) {
                await notificationService.requestPermissions();
                await notificationService.scheduleFocusNudgeReminder();
              }
            }}
            thumbColor={preferences.notificationsFocusNudge ? color.primary : '#fff'}
          />
        }
      />

      <NaluText variant="caption2" style={styles.sectionTitle} colorOverride={color.onSurfaceSecondary}>
        FOCUS TIMER
      </NaluText>
      <ListRow
        title="Focus duration"
        subtitle={`${preferences.focusDuration} minutes`}
        onPress={() =>
          updatePreference(
            'focusDuration',
            preferences.focusDuration >= 60 ? 5 : preferences.focusDuration + 5,
          )
        }
      />
      <ListRow
        title="Break duration"
        subtitle={`${preferences.breakDuration} minutes`}
        onPress={() =>
          updatePreference(
            'breakDuration',
            preferences.breakDuration >= 15 ? 5 : preferences.breakDuration + 5,
          )
        }
      />
      <ListRow
        title="Auto-feed on complete"
        right={
          <Switch
            value={preferences.autoFeed}
            onValueChange={value => updatePreference('autoFeed', value)}
            thumbColor={preferences.autoFeed ? color.primary : '#fff'}
          />
        }
      />

      <NaluText variant="caption2" style={styles.sectionTitle} colorOverride={color.onSurfaceSecondary}>
        ABOUT
      </NaluText>
      <ListRow
        title="About Nalu"
        subtitle="Version, guidance, and rediscovery"
        icon="information-outline"
        onPress={() => navigation.navigate('PROFILE_ABOUT')}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.background,
  },
  header: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  sectionTitle: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: spacing.xs,
  },
});
