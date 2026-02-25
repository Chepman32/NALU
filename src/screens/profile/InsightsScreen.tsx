import React, {useMemo} from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {useShallow} from 'zustand/react/shallow';

import {WeeklyBarChart} from '../../components/insights/WeeklyBarChart';
import {NaluText} from '../../components/common/NaluText';
import {useNaluStore} from '../../store/useNaluStore';
import {color, radius, spacing} from '../../theme';
import {dayShort, formatMinutes} from '../../utils/format';
import {ProfileStackParamList} from '../../navigation/types';

type Props = NativeStackScreenProps<ProfileStackParamList, 'PROFILE_INSIGHTS'>;

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export const InsightsScreen = ({}: Props) => {
  const {calmSessions, focusSessions} = useNaluStore(
    useShallow(state => ({
      calmSessions: state.calmSessions,
      focusSessions: state.focusSessions,
    })),
  );

  const today = new Date();
  const monday = useMemo(() => {
    const start = new Date();
    start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
    start.setHours(0, 0, 0, 0);
    return start;
  }, []);

  const weeklyMinutes = useMemo(() => {
    return DAYS.map((_, dayIndex) => {
      const dayStart = new Date(monday);
      dayStart.setDate(monday.getDate() + dayIndex);

      const dayEnd = new Date(dayStart);
      dayEnd.setDate(dayStart.getDate() + 1);

      const seconds = calmSessions
        .filter(session => {
          const started = new Date(session.startedAt).getTime();
          return started >= dayStart.getTime() && started < dayEnd.getTime();
        })
        .reduce((sum, session) => sum + session.durationSeconds, 0);

      return formatMinutes(seconds);
    });
  }, [calmSessions, monday]);

  const favoriteMode = useMemo(() => {
    if (calmSessions.length === 0) {
      return 'None yet';
    }

    const counts = calmSessions.reduce<Record<string, number>>((acc, session) => {
      acc[session.mode] = (acc[session.mode] ?? 0) + 1;
      return acc;
    }, {});

    return Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
  }, [calmSessions]);

  const longestFocus = useMemo(() => {
    const max = focusSessions.reduce((best, session) => {
      return Math.max(best, session.durationSeconds);
    }, 0);
    return Math.round(max / 60);
  }, [focusSessions]);

  const fishMet = useNaluStore(state => new Set(state.fish.map(item => item.speciesId)).size);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <NaluText variant="title1">Insights</NaluText>

      {calmSessions.length === 0 ? (
        <View style={styles.emptyState}>
          <NaluText variant="title3">Your calm log starts here</NaluText>
          <NaluText variant="caption1" colorOverride={color.onSurfaceSecondary}>
            Start a mode session and this space will fill gently over time.
          </NaluText>
        </View>
      ) : (
        <>
          <WeeklyBarChart
            values={weeklyMinutes}
            labels={DAYS}
            currentDayIndex={(today.getDay() + 6) % 7}
          />
          <NaluText variant="caption1" colorOverride={color.onSurfaceSecondary}>
            Here is your week
          </NaluText>

          <View style={styles.metricsGrid}>
            <View style={styles.metricCard}>
              <NaluText variant="caption1" colorOverride={color.onSurfaceSecondary}>
                Favorite mode
              </NaluText>
              <NaluText variant="title3">{favoriteMode}</NaluText>
            </View>
            <View style={styles.metricCard}>
              <NaluText variant="caption1" colorOverride={color.onSurfaceSecondary}>
                Fish you have met
              </NaluText>
              <NaluText variant="title3">{fishMet}</NaluText>
            </View>
          </View>

          <View style={styles.metricCard}>
            <NaluText variant="caption1" colorOverride={color.onSurfaceSecondary}>
              Longest focus session
            </NaluText>
            <NaluText variant="title3">{longestFocus} minutes</NaluText>
            <NaluText variant="caption1" colorOverride={color.onSurfaceSecondary}>
              Nice deep dive
            </NaluText>
          </View>

          <View style={styles.logSection}>
            <NaluText variant="headline">Your calm log</NaluText>
            {calmSessions.slice(0, 12).map(session => (
              <View key={session.id} style={styles.logRow}>
                <View style={styles.logAccent} />
                <View style={styles.logTextWrap}>
                  <NaluText variant="caption1">{session.mode}</NaluText>
                  <NaluText variant="caption2" colorOverride={color.onSurfaceSecondary}>
                    {Math.round(session.durationSeconds / 60)} min • {dayShort(session.startedAt)}
                  </NaluText>
                </View>
              </View>
            ))}
          </View>
        </>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.background,
  },
  content: {
    padding: spacing.md,
    gap: spacing.md,
    paddingBottom: spacing.xxxl,
  },
  emptyState: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(232,236,244,0.12)',
    backgroundColor: color.surface,
    padding: spacing.lg,
    minHeight: 180,
    justifyContent: 'center',
    gap: spacing.sm,
  },
  metricsGrid: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  metricCard: {
    flex: 1,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(232,236,244,0.1)',
    backgroundColor: color.surface,
    padding: spacing.md,
    gap: spacing.xs,
  },
  logSection: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(232,236,244,0.1)',
    backgroundColor: color.surface,
    padding: spacing.md,
    gap: spacing.sm,
  },
  logRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    alignItems: 'center',
  },
  logAccent: {
    width: 4,
    height: 28,
    borderRadius: radius.full,
    backgroundColor: color.primary,
  },
  logTextWrap: {
    flex: 1,
  },
});
