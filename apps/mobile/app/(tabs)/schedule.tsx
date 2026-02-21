import React from "react";
import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  Linking,
} from "react-native";
import { getSiteContent } from "@jackypoowoo/content";
import { PaperSection, StickerCard } from "@jackypoowoo/ui";

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export default function ScheduleScreen() {
  const { schedule } = getSiteContent();
  const hasStructured = (schedule.structured?.length ?? 0) > 0;
  const hasRawText = !!schedule.rawText;

  return (
    <ScrollView
      className="flex-1 bg-cardboard"
      contentContainerClassName="p-4 pb-8"
    >
      <PaperSection>
        <Text className="text-[22px] font-bold text-inkDark mb-4">
          Stream Schedule 📅
        </Text>

        {hasStructured ? (
          <View className="flex-row flex-wrap gap-2">
            {DAYS.map((day) => {
              const entry = schedule.structured!.find(
                (e) => e.day.toLowerCase() === day.toLowerCase()
              );
              return (
                <StickerCard key={day} rotate={0} style={{ width: "47%" }}>
                  <Text className="text-sm font-bold text-inkDark mb-1">
                    {day}
                  </Text>
                  {entry ? (
                    <Text className="text-[13px] text-inkDark leading-[18px]">
                      {entry.start} – {entry.end}
                      {"\n"}
                      {entry.timezone}
                    </Text>
                  ) : (
                    <Text className="text-[13px] text-sage italic">Off</Text>
                  )}
                </StickerCard>
              );
            })}
          </View>
        ) : hasRawText ? (
          <>
            <StickerCard rotate={-1}>
              <Text className="text-[15px] text-inkDark leading-[21px]">
                {schedule.rawText}
              </Text>
            </StickerCard>
            <Text className="text-xs text-sage mt-3 text-center">
              Edit packages/content/site.config.json to set a structured
              schedule.
            </Text>
          </>
        ) : (
          <StickerCard rotate={0}>
            <Text className="text-[15px] text-inkDark leading-[21px]">
              Schedule varies — follow on Twitch or Discord for updates!
            </Text>
            <TouchableOpacity
              onPress={() =>
                Linking.openURL("https://www.twitch.tv/jackypoowoo")
              }
            >
              <Text className="text-[15px] text-clay underline mt-2">
                Twitch ↗
              </Text>
            </TouchableOpacity>
          </StickerCard>
        )}
      </PaperSection>
    </ScrollView>
  );
}
