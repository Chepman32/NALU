import React from 'react';
import {StyleProp, StyleSheet, Text, TextStyle} from 'react-native';

import {color, typography} from '../../theme';

type Variant = keyof typeof typography;

interface NaluTextProps {
  variant?: Variant;
  style?: StyleProp<TextStyle>;
  children: React.ReactNode;
  colorOverride?: string;
  numberOfLines?: number;
}

export const NaluText = ({
  variant = 'body',
  style,
  children,
  colorOverride,
  numberOfLines,
}: NaluTextProps) => (
  <Text
    numberOfLines={numberOfLines}
    allowFontScaling={variant !== 'caption2'}
    style={[
      styles.base,
      typography[variant],
      colorOverride ? {color: colorOverride} : null,
      style,
    ]}>
    {children}
  </Text>
);

const styles = StyleSheet.create({
  base: {
    color: color.onSurface,
    includeFontPadding: false,
  },
});
