import React from 'react';
import {StyleProp, StyleSheet, View, ViewStyle} from 'react-native';

import {color, radius} from '../../theme';

interface GlassPanelProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

export const GlassPanel = ({children, style}: GlassPanelProps) => (
  <View style={[styles.panel, style]}>{children}</View>
);

const styles = StyleSheet.create({
  panel: {
    backgroundColor: color.blurSurface,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: 'rgba(232,236,244,0.08)',
  },
});
