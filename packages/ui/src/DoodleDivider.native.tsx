import React from 'react';
import { View, StyleSheet } from 'react-native';
import { COLORS } from './tokens';

export interface DoodleDividerProps {
  variant?: 'arrow' | 'sparkle' | 'wave';
  color?: string;
}

export function DoodleDivider({ color = COLORS.sage }: DoodleDividerProps) {
  return <View style={[styles.divider, { borderTopColor: color }]} />;
}

const styles = StyleSheet.create({
  divider: {
    width: '100%',
    borderTopWidth: 2,
    borderStyle: 'dashed',
    marginVertical: 12,
  },
});
