import React, {useMemo} from 'react';
import {FlatList, Pressable, StyleSheet, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import Animated, {FadeInDown} from 'react-native-reanimated';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useShallow} from 'zustand/react/shallow';

import {ModeCard} from '../../components/modes/ModeCard';
import {NaluText} from '../../components/common/NaluText';
import {MODE_DEFINITIONS} from '../../constants/modes';
import {useNaluStore} from '../../store/useNaluStore';
import {color, radius, spacing} from '../../theme';
import {ModesStackParamList} from '../../navigation/types';

type Props = NativeStackScreenProps<ModesStackParamList, 'MODES_SELECTOR'>;

export const ModesSelectorScreen = ({navigation}: Props) => {
  const {calmSessions, setActiveMode} = useNaluStore(
    useShallow(state => ({
      calmSessions: state.calmSessions,
      setActiveMode: state.setActiveMode,
    })),
  );

  const quickCalmMode = useMemo(
    () => calmSessions[0]?.mode ?? 'grounding',
    [calmSessions],
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <NaluText variant="title1">Modes</NaluText>
        <NaluText variant="caption1" colorOverride={color.onSurfaceSecondary}>
          Choose a calm mode
        </NaluText>
      </View>

      <Pressable
        style={styles.quickCalm}
        onPress={() => {
          setActiveMode(quickCalmMode);
          navigation.navigate('MODES_ACTIVE', {modeId: quickCalmMode});
        }}>
        <View>
          <NaluText variant="headline">Quick calm</NaluText>
          <NaluText variant="caption1" colorOverride={color.onSurfaceSecondary}>
            Jump into your last-used mode
          </NaluText>
        </View>
        <NaluText variant="caption1" colorOverride={color.primary}>
          Start
        </NaluText>
      </Pressable>

      <FlatList
        data={MODE_DEFINITIONS}
        keyExtractor={item => item.id}
        numColumns={2}
        columnWrapperStyle={styles.column}
        contentContainerStyle={styles.listContent}
        renderItem={({item, index}) => (
          <Animated.View entering={FadeInDown.delay(index * 60)} style={styles.cardWrap}>
            <ModeCard
              mode={item}
              onPress={() => {
                setActiveMode(item.id);
                navigation.navigate('MODES_ACTIVE', {modeId: item.id});
              }}
            />
          </Animated.View>
        )}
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
  quickCalm: {
    marginHorizontal: spacing.md,
    marginBottom: spacing.md,
    minHeight: 56,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(46,134,193,0.5)',
    backgroundColor: 'rgba(46,134,193,0.12)',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  listContent: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xxl,
  },
  column: {
    gap: spacing.md,
  },
  cardWrap: {
    flex: 1,
    marginBottom: spacing.md,
  },
});
