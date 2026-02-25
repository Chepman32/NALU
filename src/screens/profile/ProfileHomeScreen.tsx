import React from 'react';
import {StyleSheet, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {SafeAreaView} from 'react-native-safe-area-context';

import {ListRow} from '../../components/common/ListRow';
import {NaluText} from '../../components/common/NaluText';
import {useNaluStore} from '../../store/useNaluStore';
import {color, spacing} from '../../theme';
import {ProfileStackParamList} from '../../navigation/types';

type Props = NativeStackScreenProps<ProfileStackParamList, 'PROFILE_HOME'>;

export const ProfileHomeScreen = ({navigation}: Props) => {
  const fishCount = useNaluStore(state => state.fish.length);
  const calmSessions = useNaluStore(state => state.calmSessions.length);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <NaluText variant="title1">Profile</NaluText>
        <NaluText variant="caption1" colorOverride={color.onSurfaceSecondary}>
          Made with care for restless minds
        </NaluText>
      </View>

      <View style={styles.metricsCard}>
        <View style={styles.metricItem}>
          <NaluText variant="title3">{fishCount}</NaluText>
          <NaluText variant="caption1" colorOverride={color.onSurfaceSecondary}>
            Fish met
          </NaluText>
        </View>
        <View style={styles.metricItem}>
          <NaluText variant="title3">{calmSessions}</NaluText>
          <NaluText variant="caption1" colorOverride={color.onSurfaceSecondary}>
            Calm sessions
          </NaluText>
        </View>
      </View>

      <ListRow
        title="Insights"
        subtitle="Gentle reflection without pressure"
        icon="chart-bar"
        onPress={() => navigation.navigate('PROFILE_INSIGHTS')}
      />
      <ListRow
        title="Settings"
        subtitle="Sensory controls, focus, notifications"
        icon="cog-outline"
        onPress={() => navigation.navigate('PROFILE_SETTINGS')}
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
    paddingVertical: spacing.md,
    gap: spacing.xs,
  },
  metricsCard: {
    marginHorizontal: spacing.md,
    marginBottom: spacing.md,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(232,236,244,0.1)',
    backgroundColor: color.surface,
    padding: spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metricItem: {
    alignItems: 'flex-start',
  },
});
