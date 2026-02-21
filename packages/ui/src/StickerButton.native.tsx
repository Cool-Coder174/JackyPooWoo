import React from 'react';
import {
  TouchableOpacity,
  Image,
  View,
  Text,
  StyleSheet,
  type ImageSourcePropType,
} from 'react-native';
import { COLORS } from './tokens';

export interface StickerButtonProps {
  asset?: ImageSourcePropType;
  label: string;
  onPress: () => void;
  active?: boolean;
}

export function StickerButton({ asset, label, onPress, active }: StickerButtonProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      accessibilityLabel={label}
      accessibilityRole="button"
      style={[styles.wrapper, active ? styles.active : styles.inactive]}
    >
      {asset ? (
        <Image source={asset} style={styles.image} resizeMode="contain" />
      ) : (
        <View style={[styles.placeholder, active ? styles.activeBorder : styles.inactiveBorder]}>
          <Text style={styles.label}>{label}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  active: {
    opacity: 1,
  },
  inactive: {
    opacity: 0.85,
  },
  image: {
    width: 64,
    height: 64,
  },
  placeholder: {
    width: 64,
    height: 64,
    borderRadius: 12,
    backgroundColor: COLORS.grass.DEFAULT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeBorder: {
    borderWidth: 3,
    borderColor: COLORS.inkDark,
  },
  inactiveBorder: {
    borderWidth: 2,
    borderColor: COLORS.inkDark,
  },
  label: {
    color: COLORS.ink,
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'center',
  },
});
