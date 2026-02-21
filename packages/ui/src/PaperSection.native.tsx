import React, { type ReactNode } from 'react';
import { View, StyleSheet, type ViewStyle } from 'react-native';
import { COLORS } from './tokens';

export interface PaperSectionProps {
  children: ReactNode;
  style?: ViewStyle;
}

export function PaperSection({ children, style }: PaperSectionProps) {
  return <View style={[styles.section, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  section: {
    backgroundColor: COLORS.cardboard.paper,
    padding: 16,
  },
});
