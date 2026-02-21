import React from 'react';
import { Image, View, StyleSheet, type ImageSourcePropType, type ImageStyle } from 'react-native';
import { COLORS } from './tokens';

export interface CollageHeroProps {
  source?: ImageSourcePropType;
  style?: ImageStyle;
}

export function CollageHero({ source, style }: CollageHeroProps) {
  if (!source) {
    return <View style={styles.placeholder} />;
  }

  return (
    <Image
      source={source}
      resizeMode="contain"
      style={[styles.image, style]}
    />
  );
}

const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: 240,
  },
  placeholder: {
    width: '100%',
    height: 240,
    backgroundColor: COLORS.cardboard.paper,
    borderRadius: 12,
  },
});
