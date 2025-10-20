import Calendar from '@/components/Calendar';
import InspectionCard from '@/components/Cards/InspectionCard';
import CategoryList from '@/components/Categorylist';
import HeaderBar from '@/components/headerBar';
import SearchBar from '@/components/Searchbar';
import { ThemedView } from '@/components/ThemedView';
import { Colors } from '@/constants/Colors';
import { inventoryItems } from '@/constants/InventoryData';
import { getUnreadNotifications } from '@/constants/NotificationData';
import { useTheme } from '@/contexts/themContext';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function InspectionsScreen() {
  const [calendarOpen, setCalendarOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const { theme } = useTheme();
  const themedColor = Colors[theme];
  const animatedHeight = useRef(new Animated.Value(0)).current;

  // Get all inspections from inventory items
  const getAllInspections = () => {
    const allInspections: any[] = [];
    inventoryItems.forEach(item => {
      if (item.inspections && item.inspections.length > 0) {
        item.inspections.forEach(inspection => {
          try {
            // Simple date parsing
            const dateStr = inspection.date; // "2025-08-30"
            const timeStr = inspection.time; // "10:00 AM"
            
            // Create date using a more reliable method
            const [year, month, day] = dateStr.split('-').map(Number);
            
            // Parse time
            const [timePart, period] = timeStr.split(' ');
            const [hours, minutes] = timePart.split(':').map(Number);
            
            let hour24 = hours;
            if (period === 'PM' && hours !== 12) {
              hour24 = hours + 12;
            } else if (period === 'AM' && hours === 12) {
              hour24 = 0;
            }
            
            // Create date object
            const inspectionDate = new Date(year, month - 1, day, hour24, minutes);
            const endTime = new Date(inspectionDate.getTime() + 60 * 60 * 1000);
            
            // Only add if date is valid
            if (!isNaN(inspectionDate.getTime())) {
              allInspections.push({
                name: inspection.inspectorName,
                nic: inspection.inspectorContact,
                date: inspectionDate,
                to: endTime,
                items: [item.itemName],
                purpose: inspection.purpose,
                status: inspection.status,
                itemId: item.id
              });
            } else {
              console.error('Invalid date created for:', inspection);
            }
          } catch (error) {
            console.error('Error parsing inspection:', error, inspection);
          }
        });
      }
    });
    return allInspections;
  };

  const inspections = getAllInspections();
  
  // Filter inspections based on search and status
  const filteredInspections = useMemo(() => {
    let filtered = inspections.filter(inspection => {
      // Search filter
      const matchesSearch = searchQuery === '' || 
        inspection.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        inspection.nic.toLowerCase().includes(searchQuery.toLowerCase()) ||
        inspection.purpose.toLowerCase().includes(searchQuery.toLowerCase()) ||
        inspection.items.some((item: string) => item.toLowerCase().includes(searchQuery.toLowerCase()));

      // Status filter
      const matchesStatus = statusFilter === 'All' || inspection.status === statusFilter;

      return matchesSearch && matchesStatus;
    });

    // Sort by date (upcoming first)
    return filtered.sort((a, b) => a.date.getTime() - b.date.getTime());
  }, [inspections, searchQuery, statusFilter]);

  // Get unique statuses for filter
  const statusOptions = useMemo(() => {
    const statuses = new Set(inspections.map(i => i.status));
    return [
      { text: 'All', iconName: undefined as undefined, count: inspections.length },
      ...Array.from(statuses).map(status => ({
        text: status,
        iconName: undefined as undefined,
        count: inspections.filter(i => i.status === status).length
      }))
    ];
  }, [inspections]);

  const handleSearch = (text: string) => {
    setSearchQuery(text);
  };

  const handleStatusFilter = (status: string) => {
    setStatusFilter(status);
  };

  useEffect(() => {
    Animated.timing(animatedHeight, {
      toValue: calendarOpen ? 400 : 0, 
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [calendarOpen, animatedHeight]);

  return (
    <ThemedView style={[styles.container]}>
      <HeaderBar 
        logo={require('@/assets/images/man2.jpg')} 
        notificationCount={getUnreadNotifications().length} 
        onProfilePress={() => router.push('/settings')} 
      />
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* <View style={{display:'flex'}}>
          <View style={styles.topBar}>
            <View style={{ flex: 1 }}> 
              <SearchBar 
                placeholder='Search for Inspection Appointments...' 
                onSearch={handleSearch}
                value={searchQuery}
              />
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

          {/* Status Filter */}
          {/* <View style={styles.filterSection}>
            <Text style={[styles.filterLabel, { color: Colors[theme].text }]}>Filter by Status:</Text>
            <CategoryList 
              data={statusOptions} 
              onCategorySelect={handleStatusFilter} 
              selectedCategory={statusFilter}
            />
          </View> */}

          {/* Results Summary */}
          {/* <View style={styles.resultsSummary}>
            <Text style={[styles.resultsText, { color: Colors[theme].textSecondary }]}>
              {filteredInspections.length} of {inspections.length} inspections
            </Text>
            {(searchQuery || statusFilter !== 'All') && (
              <TouchableOpacity onPress={() => { setSearchQuery(''); setStatusFilter('All'); }}>
                <Text style={[styles.clearFiltersText, { color: Colors[theme].primary }]}>Clear</Text>
              </TouchableOpacity>
            )}
          </View>
        
        <View>
          {filteredInspections.length > 0 ? (
            filteredInspections.map((inspec: any, index: number) => (
              <InspectionCard
                key={index}
                name={inspec.name}
                nic={inspec.nic}
                date={inspec.date}
                to={inspec.to}
                items={inspec.items}
              />
            ))
          ) : (
            <View style={styles.emptyState}>
              <Ionicons name="calendar-outline" size={48} color={Colors[theme].textSecondary} />
              <Text style={[styles.emptyStateText, { color: Colors[theme].textSecondary }]}>
                No inspections found matching your criteria
              </Text>
              <TouchableOpacity onPress={() => { setSearchQuery(''); setStatusFilter('All'); }}>
                <Text style={[styles.resetButtonText, { color: Colors[theme].primary }]}>Reset Filters</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>  */}
        <View style={styles.comingSoonContainer}>
          <Text style={[styles.comingSoonText, { color: Colors[theme].textSecondary }]}>
            🚀 This feature will be released soon
          </Text>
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
  },
  filterSection: {
    marginVertical: 10,
  },
  filterLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 15,
    marginBottom: 5,
  },
  resultsSummary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginBottom: 10,
  },
  resultsText: {
    fontSize: 14,
    fontWeight: '500',
  },
  clearFiltersText: {
    fontSize: 14,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyStateText: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 16,
    marginBottom: 20,
  },
  resetButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  comingSoonContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  comingSoonText: {
    fontSize: 16,
    fontStyle: 'italic',
    opacity: 0.7,
  },
});
