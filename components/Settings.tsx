import { Colors } from "@/constants/Colors";
import { useTheme } from "@/contexts/themContext";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Alert, Image, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Settings() {
  const { theme, setPreference } = useTheme();
  const router = useRouter();
  const { logout } = useAuth();
  
  console.log('Settings component rendering, theme:', theme);
  
  const [managerData] = useState({
    name: "Sarah Johnson",
    role: "Inventory Manager",
    department: "Asset Management",
    employeeId: "IM-2024-001",
    email: "sarah.johnson@ebidding.com",
    phone: "+1 (555) 123-4567",
    location: "Warehouse District A",
    joinDate: "January 15, 2023",
    profileImage: require('@/assets/images/man2.jpg'),
    stats: {
      totalItems: 1247,
      activeAuctions: 23,
      completedSales: 189,
      monthlyRevenue: 156780
    }
  });

  const managerActions = [
    {
      id: 'notifications',
      title: 'Notifications Center',
      subtitle: 'View and manage all notifications',
      icon: 'notifications',
      color: Colors[theme].warning,
      onPress: () => router.push('/notifications')
    },
    {
      id: 'notificationManager',
      title: 'Auction Manager',
      subtitle: 'End auctions and announce winners',
      icon: 'gavel',
      color: Colors[theme].error,
      onPress: () => router.push('/notificationManager')
    }
  ];

  const themeOptions = [
    { key: 'system', label: 'System Default', icon: 'smartphone' },
    { key: 'light', label: 'Light Mode', icon: 'light-mode' },
    { key: 'dark', label: 'Dark Mode', icon: 'dark-mode' }
  ];

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          style: 'destructive',
          onPress: () => {
            logout();
            router.replace('/login');
          }
        }
      ]
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: Colors[theme].background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: Colors[theme].headerBackground }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Colors[theme].headerText} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: Colors[theme].headerText }]}>Manager Profile</Text>
        <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
          <MaterialIcons name="logout" size={24} color={Colors[theme].headerText} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <View style={[styles.profileCard, { backgroundColor: Colors[theme].cardBackground, borderColor: Colors[theme].border }]}>
          <View style={styles.profileHeader}>
            <Image source={managerData.profileImage} style={styles.profileImage} />
            <View style={styles.profileInfo}>
              <Text style={[styles.profileName, { color: Colors[theme].text }]}>{managerData.name}</Text>
              <Text style={[styles.profileRole, { color: Colors[theme].primary }]}>{managerData.role}</Text>
              <Text style={[styles.profileDepartment, { color: Colors[theme].textSecondary }]}>{managerData.department}</Text>
              <View style={styles.profileDetails}>
                <Text style={[styles.profileDetail, { color: Colors[theme].textTertiary }]}>ID: {managerData.employeeId}</Text>
                <Text style={[styles.profileDetail, { color: Colors[theme].textTertiary }]}>Since: {managerData.joinDate}</Text>
              </View>
            </View>
          </View>
          
          {/* Stats Grid */}
          <View style={styles.statsGrid}>
            <View style={[styles.statCard, { backgroundColor: Colors[theme].surface }]}>
              <Text style={[styles.statNumber, { color: Colors[theme].primary }]}>{managerData.stats.totalItems}</Text>
              <Text style={[styles.statLabel, { color: Colors[theme].textSecondary }]}>Total Items</Text>
            </View>
            <View style={[styles.statCard, { backgroundColor: Colors[theme].surface }]}>
              <Text style={[styles.statNumber, { color: Colors[theme].warning }]}>{managerData.stats.activeAuctions}</Text>
              <Text style={[styles.statLabel, { color: Colors[theme].textSecondary }]}>Active Auctions</Text>
            </View>
            <View style={[styles.statCard, { backgroundColor: Colors[theme].surface }]}>
              <Text style={[styles.statNumber, { color: Colors[theme].success }]}>{managerData.stats.completedSales}</Text>
              <Text style={[styles.statLabel, { color: Colors[theme].textSecondary }]}>Completed Sales</Text>
            </View>
            <View style={[styles.statCard, { backgroundColor: Colors[theme].surface }]}>
              <Text style={[styles.statNumber, { color: Colors[theme].primary }]}>${(managerData.stats.monthlyRevenue / 1000).toFixed(0)}K</Text>
              <Text style={[styles.statLabel, { color: Colors[theme].textSecondary }]}>Monthly Revenue</Text>
            </View>
          </View>
        </View>

        {/* Manager Actions */}
        <View style={[styles.section, { backgroundColor: Colors[theme].cardBackground, borderColor: Colors[theme].border }]}>
          <Text style={[styles.sectionTitle, { color: Colors[theme].text }]}>Manager Tools</Text>
          {managerActions.map((action) => (
            <TouchableOpacity
              key={action.id}
              style={[styles.settingItem, { borderBottomColor: Colors[theme].border }]}
              onPress={action.onPress}
            >
              <View style={styles.settingContent}>
                <View style={[styles.iconContainer, { backgroundColor: action.color + '20' }]}>
                  <MaterialIcons
                    name={action.icon as any}
                    size={24}
                    color={action.color}
                  />
                </View>
                <View style={styles.settingText}>
                  <Text style={[styles.settingTitle, { color: Colors[theme].text }]}>
                    {action.title}
                  </Text>
                  <Text style={[styles.settingSubtitle, { color: Colors[theme].textSecondary }]}>
                    {action.subtitle}
                  </Text>
                </View>
              </View>
              <Ionicons
                name="chevron-forward"
                size={20}
                color={Colors[theme].textTertiary}
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* Appearance Settings */}
        <View style={[styles.section, { backgroundColor: Colors[theme].cardBackground, borderColor: Colors[theme].border }]}>
          <Text style={[styles.sectionTitle, { color: Colors[theme].text }]}>Appearance</Text>
          {themeOptions.map((option) => (
            <TouchableOpacity
              key={option.key}
              style={[styles.settingItem, { borderBottomColor: Colors[theme].border }]}
              onPress={() => setPreference(option.key as any)}
            >
              <View style={styles.settingContent}>
                <MaterialIcons
                  name={option.icon as any}
                  size={24}
                  color={Colors[theme].textSecondary}
                  style={styles.settingIcon}
                />
                <Text style={[styles.settingTitle, { color: Colors[theme].text }]}>
                  {option.label}
                </Text>
              </View>
              {theme === option.key && (
                <Ionicons
                  name="checkmark"
                  size={20}
                  color={Colors[theme].primary}
                />
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Contact Information */}
        <View style={[styles.section, { backgroundColor: Colors[theme].cardBackground, borderColor: Colors[theme].border }]}>
          <Text style={[styles.sectionTitle, { color: Colors[theme].text }]}>Contact Information</Text>
          <View style={[styles.contactItem, { borderBottomColor: Colors[theme].border }]}>
            <MaterialIcons name="email" size={20} color={Colors[theme].textSecondary} />
            <Text style={[styles.contactText, { color: Colors[theme].text }]}>{managerData.email}</Text>
          </View>
          <View style={[styles.contactItem, { borderBottomColor: Colors[theme].border }]}>
            <MaterialIcons name="phone" size={20} color={Colors[theme].textSecondary} />
            <Text style={[styles.contactText, { color: Colors[theme].text }]}>{managerData.phone}</Text>
          </View>
          <View style={[styles.contactItem, { borderBottomWidth: 0 }]}>
            <MaterialIcons name="location-on" size={20} color={Colors[theme].textSecondary} />
            <Text style={[styles.contactText, { color: Colors[theme].text }]}>{managerData.location}</Text>
          </View>
        </View>

        {/* App Information */}
        <View style={[styles.section, { backgroundColor: Colors[theme].cardBackground, borderColor: Colors[theme].border }]}>
          <Text style={[styles.sectionTitle, { color: Colors[theme].text }]}>Application</Text>
          <View style={[styles.settingItem, { borderBottomWidth: 0 }]}>
            <View style={styles.settingContent}>
              <MaterialIcons
                name="info"
                size={24}
                color={Colors[theme].primary}
                style={styles.settingIcon}
              />
              <View style={styles.settingText}>
                <Text style={[styles.settingTitle, { color: Colors[theme].text }]}>
                  E-Bidding Inventory Manager
                </Text>
                <Text style={[styles.settingSubtitle, { color: Colors[theme].textSecondary }]}>
                  Version 1.0.0 • Build 2025.08.29
                </Text>
              </View>
            </View>
          </View>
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
    paddingHorizontal: 15,
    paddingVertical: 15,
    paddingTop: Platform.OS === 'ios' ? 50 : 15,
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  logoutButton: {
    padding: 5,
  },
  content: {
    flex: 1,
    paddingHorizontal: 15,
    paddingTop: 20,
  },
  profileCard: {
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 6,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 15,
    borderWidth: 3,
    borderColor: '#fff',
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  profileRole: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 2,
  },
  profileDepartment: {
    fontSize: 16,
    marginBottom: 8,
  },
  profileDetails: {
    flexDirection: 'row',
    gap: 15,
  },
  profileDetail: {
    fontSize: 12,
    fontWeight: '500',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
  },
  section: {
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 20,
    overflow: 'hidden',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    padding: 15,
    paddingBottom: 10,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 15,
    borderBottomWidth: 1,
  },
  settingContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  settingIcon: {
    marginRight: 12,
  },
  settingText: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 14,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  contactText: {
    fontSize: 16,
    marginLeft: 12,
    flex: 1,
  },
  bottomPadding: {
    height: 100,
  },
});