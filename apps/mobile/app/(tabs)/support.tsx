import React from "react";
import { FlatList, View, Text, TouchableOpacity, Linking } from "react-native";
import { getSiteContent } from "@jackypoowoo/content";
import { PaperSection, StickerCard, DoodleDivider } from "@jackypoowoo/ui";

const PLACEHOLDER_LINKS = [
  {
    label: "Subscribe on Twitch",
    url: "https://www.twitch.tv/jackypoowoo/subscribe",
  },
  { label: "Donate (Streamlabs)", url: "https://streamlabs.com" },
  { label: "Merch → Shop (Coming Soon)", url: "" },
];

export default function SupportScreen() {
  const { supportLinks } = getSiteContent();
  const data = supportLinks.length > 0 ? supportLinks : PLACEHOLDER_LINKS;

  return (
    <FlatList
      data={data}
      keyExtractor={(item, index) => item.url || String(index)}
      className="flex-1 bg-cardboard"
      contentContainerClassName="p-4 pb-8"
      ListHeaderComponent={
        <PaperSection>
          <Text className="text-[22px] font-bold text-inkDark">
            Support the Stream 💚
          </Text>
        </PaperSection>
      }
      ItemSeparatorComponent={() => (
        <View className="my-2">
          <DoodleDivider variant="arrow" />
        </View>
      )}
      renderItem={({ item, index }) => (
        <StickerCard rotate={index % 2 === 0 ? 1.5 : -1.5}>
          <TouchableOpacity
            disabled={!item.url}
            onPress={() => Linking.openURL(item.url)}
          >
            <Text
              className={`text-base font-semibold text-inkDark ${!item.url ? "opacity-50" : ""}`}
            >
              {item.label}
            </Text>
          </TouchableOpacity>
        </StickerCard>
      )}
    />
  );
}
