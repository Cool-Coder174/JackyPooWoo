import React from "react";
import { FlatList, View, Text, TouchableOpacity, Linking } from "react-native";
import { getSiteContent } from "@jackypoowoo/content";
import { PaperSection, StickerCard, DoodleDivider } from "@jackypoowoo/ui";

const ROTATIONS = [-2, 1.5, -1, 2.5, -1.5];

export default function ShoutoutScreen() {
  const { shoutouts } = getSiteContent();

  return (
    <FlatList
      data={shoutouts}
      keyExtractor={(item) => item.url}
      className="flex-1 bg-cardboard"
      contentContainerClassName="p-4 pb-8 gap-4"
      ListHeaderComponent={
        <View>
          <PaperSection>
            <Text className="text-[22px] font-bold text-inkDark">
              Shoutouts 🌟
            </Text>
          </PaperSection>
          <DoodleDivider variant="sparkle" />
        </View>
      }
      ListEmptyComponent={
        <StickerCard rotate={0}>
          <Text className="text-[15px] text-inkDark text-center">
            No shoutouts yet — check back soon!
          </Text>
        </StickerCard>
      }
      renderItem={({ item, index }) => (
        <StickerCard rotate={ROTATIONS[index % ROTATIONS.length]}>
          <Text className="text-lg font-bold text-inkDark mb-1">
            {item.name}
          </Text>
          {item.note ? (
            <Text className="text-[15px] text-inkDark leading-[21px] mb-2">
              {item.note}
            </Text>
          ) : null}
          <TouchableOpacity onPress={() => Linking.openURL(item.url)}>
            <Text className="text-[15px] text-clay underline mt-1">
              Check them out →
            </Text>
          </TouchableOpacity>
        </StickerCard>
      )}
    />
  );
}
