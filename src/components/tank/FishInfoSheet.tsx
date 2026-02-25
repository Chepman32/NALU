import React from 'react';
import {Modal, Pressable, StyleSheet, View} from 'react-native';
import Animated, {FadeIn, FadeOutDown} from 'react-native-reanimated';

import {Fish} from '../../types/domain';
import {color, radius, spacing} from '../../theme';
import {NaluText} from '../common/NaluText';

interface FishInfoSheetProps {
  fish: Fish | null;
  onClose: () => void;
}

export const FishInfoSheet = ({fish, onClose}: FishInfoSheetProps) => {
  const visible = Boolean(fish);

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={onClose}>
      <Pressable style={styles.scrim} onPress={onClose}>
        <Animated.View entering={FadeIn} exiting={FadeOutDown} style={styles.sheet}>
          {fish ? (
            <>
              <View style={styles.handle} />
              <NaluText variant="title3">{fish.name}</NaluText>
              <NaluText
                variant="caption1"
                style={styles.meta}
                colorOverride={color.onSurfaceSecondary}>
                {fish.speciesId.replace(/-/g, ' ')}
              </NaluText>
              <View style={styles.row}>
                <NaluText variant="caption1" colorOverride={color.onSurfaceSecondary}>
                  Behavior
                </NaluText>
                <NaluText variant="body">{fish.behaviorState}</NaluText>
              </View>
              <View style={styles.row}>
                <NaluText variant="caption1" colorOverride={color.onSurfaceSecondary}>
                  Shy
                </NaluText>
                <NaluText variant="body">{Math.round(fish.personalityShy * 100)}%</NaluText>
              </View>
              <View style={styles.row}>
                <NaluText variant="caption1" colorOverride={color.onSurfaceSecondary}>
                  Calm
                </NaluText>
                <NaluText variant="body">{Math.round(fish.personalityCalm * 100)}%</NaluText>
              </View>
            </>
          ) : null}
        </Animated.View>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  scrim: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: color.overlay,
  },
  sheet: {
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
    paddingTop: spacing.md,
    backgroundColor: color.surfaceElevated,
  },
  handle: {
    width: 44,
    height: 4,
    borderRadius: radius.full,
    alignSelf: 'center',
    backgroundColor: 'rgba(232,236,244,0.25)',
    marginBottom: spacing.md,
  },
  meta: {
    textTransform: 'capitalize',
    marginTop: spacing.xs,
    marginBottom: spacing.md,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: color.divider,
  },
});
