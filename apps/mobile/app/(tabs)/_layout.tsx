import React from "react";
import { Tabs } from "expo-router";
import { StickerButton, COLORS } from "@jackypoowoo/ui";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: COLORS.ink,
        tabBarInactiveTintColor: COLORS.sage,
        tabBarStyle: {
          backgroundColor: COLORS.grass.dark,
          borderTopColor: COLORS.inkDark,
          borderTopWidth: 2,
          height: 80,
          paddingBottom: 8,
          paddingTop: 4,
        },
      }}
    >
      <Tabs.Screen
        name="about"
        options={{
          title: "About",
          tabBarIcon: ({ focused }) => (
            <StickerButton label="about" onPress={() => {}} active={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="support"
        options={{
          title: "Support",
          tabBarIcon: ({ focused }) => (
            <StickerButton label="support" onPress={() => {}} active={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="schedule"
        options={{
          title: "Schedule",
          tabBarIcon: ({ focused }) => (
            <StickerButton label="schedule" onPress={() => {}} active={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="shoutout"
        options={{
          title: "Shoutout",
          tabBarIcon: ({ focused }) => (
            <StickerButton label="shoutout" onPress={() => {}} active={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="shop"
        options={{
          title: "Shop",
          tabBarIcon: ({ focused }) => (
            <StickerButton label="shop" onPress={() => {}} active={focused} />
          ),
        }}
      />
    </Tabs>
  );
}
