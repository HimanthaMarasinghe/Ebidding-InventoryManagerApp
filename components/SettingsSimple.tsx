import { Colors } from "@/constants/Colors";
import { useTheme } from "@/contexts/themContext";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Alert, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function SettingsSimple() {
  const { theme } = useTheme();
  const router = useRouter();
  
  console.log('SettingsSimple component rendering, theme:', theme);

  return (
    <View style={[styles.container, { backgroundColor: Colors[theme].background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: Colors[theme].headerBackground }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Colors[theme].headerText} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: Colors[theme].headerText }]}>Manager Profile</Text>
        <TouchableOpacity onPress={() => Alert.alert('Logout')} style={styles.logoutButton}>
          <MaterialIcons name="logout" size={24} color={Colors[theme].headerText} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Test Content */}
        <View style={[styles.testCard, { backgroundColor: Colors[theme].cardBackground }]}>
          <Text style={[styles.testText, { color: Colors[theme].text }]}>Settings Screen is Working!</Text>
          <Text style={[styles.testSubtext, { color: Colors[theme].textSecondary }]}>Theme: {theme}</Text>
          
          <TouchableOpacity 
            style={[styles.testButton, { backgroundColor: Colors[theme].primary }]}
            onPress={() => Alert.alert('Test', 'Button works!')}
          >
            <Text style={styles.testButtonText}>Test Button</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.testButton, { backgroundColor: Colors[theme].warning }]}
            onPress={() => router.push('/notifications')}
          >
            <Text style={styles.testButtonText}>Go to Notifications</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.bottomPadding} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingTop: Platform.OS === 'ios' ? 50 : 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  logoutButton: {
    padding: 8,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  testCard: {
    marginTop: 20,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  testText: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  testSubtext: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
  },
  testButton: {
    padding: 15,
    borderRadius: 8,
    marginVertical: 5,
    alignItems: 'center',
  },
  testButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  bottomPadding: {
    height: 20,
  },
});
