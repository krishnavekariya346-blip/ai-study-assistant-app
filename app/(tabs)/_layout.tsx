import { Tabs } from 'expo-router';
import React from 'react';

import { HapticTab } from '@/components/haptic-tab';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { MaterialIcons } from '@expo/vector-icons';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        tabBarInactiveTintColor: '#94A3B8',
        headerShown: false,
        tabBarButton: HapticTab,

        tabBarStyle: {
          position: 'absolute',
          left: 16,
          right: 16,
          bottom: 16,
          height: 78,
          paddingTop: 10,
          borderRadius: 24,
          backgroundColor: '#FFFFFF',
          borderTopWidth: 0,

          shadowColor: '#0F172A',
          shadowOpacity: 0.08,
          shadowRadius: 18,
          shadowOffset: { width: 0, height: 8 },
        },

        tabBarItemStyle: {
          justifyContent: 'center',
          alignItems: 'center',
          paddingVertical: 4,
        },

        tabBarLabelStyle: {
          fontWeight: '700',
          fontSize: 12,
          marginTop: 2,
        },
      }}
    >
      {/* Tab 1: Home (Summarizer) */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Summarize',
          tabBarIcon: ({ color, focused }) => (
            <MaterialIcons
              name="auto-awesome"
              size={focused ? 28 : 26}
              color={color}
            />
          ),
        }}
      />

      {/* Tab 2: History (Library) */}
      <Tabs.Screen
        name="history"
        options={{
          title: 'Library',
          tabBarIcon: ({ color, focused }) => (
            <MaterialIcons
              name="collections-bookmark"
              size={focused ? 28 : 26}
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
}