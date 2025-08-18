import Calendar from '@/components/Calendar';
import InspectionCard from '@/components/Cards/InspectionCard';
import HeaderBar from '@/components/headerBar';
import SearchBar from '@/components/Searchbar';
import { ThemedView } from '@/components/ThemedView';
import { Colors } from '@/constants/Colors';
import { testInspections } from '@/constants/TestData';
import { useTheme } from '@/contexts/themContext';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Animated, Platform, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const [calendarOpen, setCalendarOpen] = useState<boolean>(false);
  const { theme } = useTheme();
  const themedColor = Colors[theme];
  const animatedHeight = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animatedHeight, {
      toValue: calendarOpen ? 400 : 0, 
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [calendarOpen]);

  {/* <HeaderBar logo={require('@/assets/images/man2.jpg')} onProfilePress={() => setProfileClicked(true)} notificationCount={unreadCount} /> */}
  return (
    <ThemedView style={[styles.container]}>
      <HeaderBar logo={require('@/assets/images/man2.jpg')} notificationCount={5} onProfilePress={() => router.push('/settings')} />
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={{display:'flex'}}>
          <View style={styles.topBar}>
            <View style={{ flex: 1 }}> 
              <SearchBar placeholder='Search for Inspection Appointments...' />
            </View>
            <TouchableOpacity onPress={() => setCalendarOpen(!calendarOpen)}>
              <View style={styles.calendarBtn}>
                <Ionicons name='calendar' size={20} color={themedColor.tint} style={{marginRight: 5}} />
                <Ionicons name={calendarOpen ? 'chevron-up' : 'chevron-down'} size={20} color={themedColor.tint} />
              </View>
            </TouchableOpacity>
          </View>
          <Animated.View style={{ overflow: "hidden", height: animatedHeight }}>
            <Calendar />
          </Animated.View>
        </View>
        <View>
          {testInspections.map((inspec, index) => (
            <InspectionCard
              key={index}
              name={inspec.name}
              nic={inspec.nic}
              date={inspec.date}
              to={inspec.to}
              items={inspec.items}
            />
          ))}
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
      container: {
        flex: 1,
      },
      text: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
      },
      scrollContainer: {
        flexGrow: 1,
        paddingHorizontal: 0,
        ...Platform.select({
          ios: {
            paddingBottom: 120,
          },
          android: {
            // paddingBottom: 100,
          },
        }),
      },
      topBar:{
        display:'flex', 
        flexDirection:'row', 
        justifyContent:'space-between', 
        alignItems:'center'
      },
      calendarBtn:{ 
        display:'flex', 
        justifyContent: 'center', 
        marginRight: 15, 
        paddingTop: 5 
      },
      title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginLeft: 15,
        marginTop: 10,
        marginBottom: 10,
      },
      contentWrapper: {
        flex: 1,
      }
    });
