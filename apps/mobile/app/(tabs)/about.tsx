import React from "react";
import { ScrollView, View, Text, TouchableOpacity, Linking } from "react-native";
import { getSiteContent } from "@jackypoowoo/content";
import {
  CollageHero,
  PaperSection,
  StickerCard,
  DoodleDivider,
} from "@jackypoowoo/ui";

export default function AboutScreen() {
  const { channel, panels, socials } = getSiteContent();

  return (
    <ScrollView
      className="flex-1 bg-cardboard"
      contentContainerClassName="p-4 pb-8"
    >
      <CollageHero />

      <PaperSection>
        <Text className="text-2xl font-bold text-inkDark mb-2">
          {channel.displayName}
        </Text>
        <Text className="text-base text-inkDark leading-[22px]">
          {channel.bio}
        </Text>
      </PaperSection>

      <DoodleDivider variant="sparkle" />

      <View className="gap-4">
        {panels.length > 0 ? (
          panels.map((panel, i) => (
            <StickerCard key={panel.title} rotate={i % 2 === 0 ? 2 : -2}>
              <Text className="text-lg font-bold text-inkDark mb-1">
                {panel.title}
              </Text>
              <Text className="text-[15px] text-inkDark leading-[21px] mb-2">
                {panel.body}
              </Text>
              {panel.links.map((link) => (
                <TouchableOpacity
                  key={link.url}
                  onPress={() => Linking.openURL(link.url)}
                >
                  <Text className="text-[15px] text-clay underline mt-1">
                    {link.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </StickerCard>
          ))
        ) : (
          <StickerCard rotate={1}>
            <Text className="text-[15px] text-inkDark leading-[21px] mb-2">
              More info coming soon!
            </Text>
          </StickerCard>
        )}
      </View>

      <DoodleDivider variant="wave" />

      <View className="flex-row flex-wrap gap-2 justify-center">
        {socials.length > 0 ? (
          socials.map((social) => (
            <TouchableOpacity
              key={social.url}
              onPress={() => Linking.openURL(social.url)}
            >
              <Text className="bg-cardboard-paper border-2 border-inkDark rounded-[20px] px-4 py-2 text-sm font-bold text-inkDark overflow-hidden">
                {social.platform}
              </Text>
            </TouchableOpacity>
          ))
        ) : (
          <TouchableOpacity
            onPress={() =>
              Linking.openURL("https://www.twitch.tv/jackypoowoo")
            }
          >
            <Text className="bg-cardboard-paper border-2 border-inkDark rounded-[20px] px-4 py-2 text-sm font-bold text-inkDark overflow-hidden">
              Twitch
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>
  );
}
