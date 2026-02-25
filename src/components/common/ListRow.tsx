import React from 'react';
import {Pressable, StyleSheet, View} from 'react-native';

import {color, spacing} from '../../theme';
import {NaluIcon} from './NaluIcon';
import {NaluText} from './NaluText';

interface ListRowProps {
  title: string;
  subtitle?: string;
  onPress?: () => void;
  right?: React.ReactNode;
  icon?: string;
}

export const ListRow = ({title, subtitle, onPress, right, icon}: ListRowProps) => (
  <Pressable
    onPress={onPress}
    style={({pressed}) => [styles.row, pressed ? styles.pressed : null]}
    accessibilityRole={onPress ? 'button' : undefined}>
    <View style={styles.left}>
      {icon ? <NaluIcon name={icon} size={18} color={color.onSurfaceSecondary} /> : null}
      <View style={styles.textWrap}>
        <NaluText variant="body">{title}</NaluText>
        {subtitle ? (
          <NaluText
            variant="caption1"
            style={styles.subtitle}
            colorOverride={color.onSurfaceSecondary}>
            {subtitle}
          </NaluText>
        ) : null}
      </View>
    </View>
    {right ?? (onPress ? <NaluIcon family="feather" name="chevron-right" size={18} color={color.onSurfaceSecondary} /> : null)}
  </Pressable>
);

const styles = StyleSheet.create({
  row: {
    minHeight: 52,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: color.divider,
  },
  pressed: {
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: spacing.sm,
  },
  textWrap: {
    flex: 1,
  },
  subtitle: {
    marginTop: 2,
  },
});
