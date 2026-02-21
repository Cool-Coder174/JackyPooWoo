import React from "react";
import { ScrollView, View, Text } from "react-native";
import { PaperSection, StickerCard, DoodleDivider } from "@jackypoowoo/ui";

export default function ShopScreen() {
  return (
    <ScrollView className="flex-1 bg-cardboard">
      <View className="flex-1 items-center justify-center p-6">
        <PaperSection>
          <View className="items-center gap-6 py-8">
            <DoodleDivider variant="sparkle" />
            <StickerCard rotate={-2} style={{ width: "100%", maxWidth: 360, alignItems: "center" }}>
              <Text className="text-[32px] font-bold text-inkDark text-center mb-3">
                COMING SOON
              </Text>
              <Text className="text-base text-inkDark text-center leading-[22px] mb-4">
                The shop is being stocked. Check back soon! 🛒
              </Text>
              <DoodleDivider variant="wave" />
            </StickerCard>
            <DoodleDivider variant="sparkle" />
          </View>
        </PaperSection>
      </View>
    </ScrollView>
  );
}
