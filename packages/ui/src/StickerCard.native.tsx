import React, { type ReactNode } from 'react';
import { View, StyleSheet, type ViewStyle } from 'react-native';
import { COLORS } from './tokens';

export interface StickerCardProps {
  children: ReactNode;
  rotate?: number;
  style?: ViewStyle;
}

export function StickerCard({ children, rotate = 0, style }: StickerCardProps) {
  return (
    <View
      style={[
        styles.card,
        { transform: [{ rotate: `${rotate}deg` }] },
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 3,
    borderColor: COLORS.inkDark,
    backgroundColor: COLORS.cardboard.paper,
    borderRadius: 8,
    padding: 16,
    shadowColor: COLORS.inkDark,
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 0.6,
    shadowRadius: 0,
    elevation: 6,
  },
});
