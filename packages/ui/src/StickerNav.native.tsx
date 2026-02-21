import React from 'react';
import { View, StyleSheet } from 'react-native';
import { COLORS, NAV_PAGES } from './tokens';
import { StickerButton } from './StickerButton';

export interface StickerNavProps {
  active: string;
  onNavigate: (page: string) => void;
  bottomInset?: number;
}

export function StickerNav({ active, onNavigate, bottomInset = 0 }: StickerNavProps) {
  return (
    <View style={[styles.bar, { paddingBottom: bottomInset + 8 }]}>
      {NAV_PAGES.map((page) => (
        <View key={page} style={styles.item}>
          <StickerButton
            label={page}
            onPress={() => onNavigate(page)}
            active={active === page}
          />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: COLORS.grass.dark,
    borderTopWidth: 2,
    borderTopColor: COLORS.inkDark,
    paddingTop: 8,
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  item: {
    flex: 1,
    alignItems: 'center',
  },
});
