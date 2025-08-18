import { Tabs } from 'expo-router';
import React from 'react';
import { Platform, View } from 'react-native';

import { HapticTab } from '@/components/HapticTab';
import TabBarBackground from '@/components/ui/TabBarBackground';
import { Colors } from '@/constants/Colors';
import { useTheme } from '@/contexts/themContext';
import { FontAwesome6 } from '@expo/vector-icons';

export default function TabLayout() {
  const {theme} = useTheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[theme].tint,
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarBackground: TabBarBackground,
        tabBarStyle: {

          ...Platform.select({
            ios: {
              shadowOpacity: 0.1,
              shadowRadius: 6,
              shadowOffset: { width: 0, height: 2 },
              position: 'absolute',

            },
            android: {
              elevation: 20,
              borderTopWidth: 0.3,
            },
          }),
          paddingBottom: 0,
          paddingTop: 5,
          zIndex:10,
          height: 60,
          // borderRadius: 10,
          backgroundColor: Colors[theme].buttonBackground
        }
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Items',
          tabBarIcon: ({ color }) => <FontAwesome6 size={28} name="boxes-stacked" color={color} />,
      }}
      />
      <Tabs.Screen
        name="qrScan"
        options={{
          tabBarLabel: () => null,
          tabBarIcon: ({ color }) => (
            <View 
              style={{alignItems:'center', justifyContent:'center'}}
              >
              <View 
                style={{
                  top: -10,
                  justifyContent: 'center',
                  alignItems: 'center',
                  backgroundColor: color,
                  width: 70,
                  height: 70,
                  borderRadius: 35,
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 5 },
                  shadowOpacity: 0.3,
                  shadowRadius: 5,
                }}
                >
                <FontAwesome6 size={28} name="qrcode" color={Colors[theme].buttonBackground} />
              </View>
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="inspections"
        options={{
          title: 'Inspections',
          tabBarIcon: ({ color }) => <FontAwesome6 size={28} name="user" solid color={color} />,
      }}
      />
    </Tabs>
  );
}
