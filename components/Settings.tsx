import { useTheme } from "@/contexts/themContext";
import React from "react";
import { Button, View } from "react-native";

export default function Settings() {
  const { preference, setPreference } = useTheme();

  return (
    <View>
      <Button title="System Default" onPress={() => setPreference("system")} />
      <Button title="Light" onPress={() => setPreference("light")} />
      <Button title="Dark" onPress={() => setPreference("dark")} />
    </View>
  );
}