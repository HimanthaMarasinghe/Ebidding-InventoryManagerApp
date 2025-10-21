import ItemCard from '@/components/Cards/ItemCard';
import CategoryList from '@/components/Categorylist';
import HeaderBar from '@/components/headerBar';
import SearchBar from '@/components/Searchbar';
import { ThemedView } from '@/components/ThemedView';
import { Colors } from '@/constants/Colors';
import { getUnreadNotifications } from '@/constants/NotificationData';
import { useTheme } from '@/contexts/themContext';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Modal, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import axios from 'axios';

interface ItemImage {
  id: number;
  url: string;
  cover: boolean;
  itemId: number;
}

interface Location {
  id: number;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
}

interface Spec {
  id: number;
  key: string;
  value: string;
  itemId: number;
}

interface Auction {
  id: number;
  startingTime: string;
  endingTime: string;
}

interface InventoryItem {
  id: number;
  caseNumber: string;
  title: string;
  category: string;
  startingBid: number;
  increment: number;
  valuation: number;
  status: string;
  condition: string;
  description: string;
  location: Location;
  specs: Spec[];
  auction: Auction;
  images: ItemImage[];
  docs: any[];
}

const API_BASE_URL = 'http://192.168.8.100:8082'; //change this endpoint accordingly item service

export default function HomeScreen() {
  const { theme } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [modalVisible, setModalVisible] = useState(false);
  const [inventoryItems, setInventoryItems] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
    
  useEffect(() => {
    const checkToken = async () => {
      try {
        const token = await SecureStore.getItemAsync('jwtToken');

        if (!token) {
          console.log("No token found, redirecting to login");
          router.replace('/login');
        } else {
          console.log("Token exists:", token);
          // Fetch inventory items after token check
          fetchInventoryItems();
        }
      } catch (error) {
        console.error("Error reading token from SecureStore:", error);
      }
    };

    checkToken();
  }, []);

  const fetchInventoryItems = async () => {
    try {
      setLoading(true);
      setError(null);

      // Get username from AsyncStorage
      const username = await AsyncStorage.getItem('username');
      
      if (!username) {
        setError('Username not found. Please login again.');
        setLoading(false);
        return;
      }

      const response = await axios.get(
        `${API_BASE_URL}/is/v1/getMyYardItems/${username}`,
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      // Assuming the response returns an array of items
      if (Array.isArray(response.data)) {
        setInventoryItems(response.data);
      } else if (response.data.items && Array.isArray(response.data.items)) {
        setInventoryItems(response.data.items);
      } else if (response.data.data && Array.isArray(response.data.data)) {
        setInventoryItems(response.data.data);
      } else {
        setInventoryItems([]);
      }
    } catch (err: any) {
      console.error('Error fetching inventory items:', err);
      setError(err.message || 'Failed to fetch inventory items. Please try again.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = () => {
    setRefreshing(true);
    fetchInventoryItems();
  };

  // Dynamic categories with counts
  const categories = useMemo(() => {
    const categoryMap = new Map<string, number>();
    inventoryItems.forEach(item => {
      categoryMap.set(item.category, (categoryMap.get(item.category) || 0) + 1);
    });
    
    const cats = [
      { text: "All", iconName: undefined as undefined, count: inventoryItems.length },
      ...Array.from(categoryMap.entries()).map(([category, count]) => ({
        text: category,
        iconName: category === 'Vehicle' ? 'car-sport-sharp' as const : 
                 category === 'Jewelry' ? 'diamond-outline' as const : 
                 'cube' as const,
        count
      }))
    ];
    return cats;
  }, [inventoryItems]);

  // Dynamic statuses with counts
  const statuses = useMemo(() => {
    const statusMap = new Map<string, number>();
    inventoryItems.forEach(item => {
      statusMap.set(item.status, (statusMap.get(item.status) || 0) + 1);
    });
    
    const stats = [
      { text: "All", iconName: undefined as undefined, count: inventoryItems.length },
      ...Array.from(statusMap.entries()).map(([status, count]) => ({
        text: status,
        iconName: undefined as undefined,
        count
      }))
    ];
    return stats;
  }, [inventoryItems]);

  // Simple filter logic - only search, category, and status
  const filteredItems = useMemo(() => {
    let filtered = inventoryItems.filter(item => {
      // Search filter
      const matchesSearch = searchQuery === '' || 
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.caseNumber.toLowerCase().includes(searchQuery.toLowerCase());

      // Category filter
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;

      // Status filter
      const matchesStatus = selectedStatus === 'All' || item.status === selectedStatus;

      return matchesSearch && matchesCategory && matchesStatus;
    });

    // Simple alphabetical sorting
    filtered.sort((a, b) => a.title.localeCompare(b.title));

    return filtered;
  }, [searchQuery, selectedCategory, selectedStatus, inventoryItems]);

  const handleSearch = (text: string) => {
    setSearchQuery(text);
  };

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
  };

  const handleStatusSelect = (status: string) => {
    setSelectedStatus(status);
  };

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedStatus('All');
  };

  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (searchQuery) count++;
    if (selectedCategory !== 'All') count++;
    if (selectedStatus !== 'All') count++;
    return count;
  }, [searchQuery, selectedCategory, selectedStatus]);

  // Get cover image or first image
  const getItemImage = (item: InventoryItem) => {
    const coverImage = item.images.find(img => img.cover);
    return coverImage ? coverImage.url : (item.images[0]?.url || '');
  };

  if (loading && !refreshing) {
    return (
      <ThemedView style={[styles.container]}>
        <HeaderBar 
          logo={require('@/assets/images/man2.jpg')} 
          notificationCount={getUnreadNotifications().length} 
          onProfilePress={() => router.push('/settings')} 
        />
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Colors[theme].primary} />
          <Text style={[styles.loadingText, { color: Colors[theme].textSecondary }]}>
            Loading inventory items...
          </Text>
        </View>
      </ThemedView>
    );
  }

  if (error && !refreshing) {
    return (
      <ThemedView style={[styles.container]}>
        <HeaderBar 
          logo={require('@/assets/images/man2.jpg')} 
          notificationCount={getUnreadNotifications().length} 
          onProfilePress={() => router.push('/settings')} 
        />
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle" size={64} color="#dc2626" />
          <Text style={styles.errorTitle}>Error</Text>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity onPress={fetchInventoryItems} style={styles.retryButton}>
            <Ionicons name="refresh" size={20} color="#fff" />
            <Text style={styles.retryButtonText}>Retry</Text>
          </TouchableOpacity>
        </View>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={[styles.container]}>
      <HeaderBar 
        logo={require('@/assets/images/man2.jpg')} 
        notificationCount={getUnreadNotifications().length} 
        onProfilePress={() => router.push('/settings')} 
      />
      
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.searchAndFilterContainer}>
          {/* Search Bar */}
          <SearchBar onSearch={handleSearch} value={searchQuery} placeholder="Search items, case numbers..." />
          
          {/* Filter Controls */}
          <View style={styles.filterControls}>
            <TouchableOpacity 
              style={[styles.filterButton, { backgroundColor: Colors[theme].primary }]}
              onPress={() => setModalVisible(true)}
            >
              <Ionicons name="options" size={20} color="#fff" />
              <Text style={[styles.filterButtonText, { color: '#fff' }]}>Filter</Text>
              {activeFiltersCount > 0 && (
                <View style={styles.filterBadge}>
                  <Text style={styles.filterBadgeText}>{activeFiltersCount}</Text>
                </View>
              )}
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.refreshButton, { borderColor: Colors[theme].primary }]}
              onPress={handleRefresh}
              disabled={refreshing}
            >
              {refreshing ? (
                <ActivityIndicator size="small" color={Colors[theme].primary} />
              ) : (
                <Ionicons name="refresh" size={20} color={Colors[theme].primary} />
              )}
            </TouchableOpacity>
          </View>

          {/* Results Summary */}
          <View style={styles.resultsSummary}>
            <Text style={[styles.resultsText, { color: Colors[theme].textSecondary }]}>
              {filteredItems.length} of {inventoryItems.length} items
            </Text>
            {activeFiltersCount > 0 && (
              <TouchableOpacity onPress={clearAllFilters}>
                <Text style={[styles.clearFiltersText, { color: Colors[theme].primary }]}>Clear All</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Items List */}
        <View style={styles.itemsList}>
          {filteredItems.length > 0 ? (
            filteredItems.map((item) => (
              <ItemCard 
                key={item.id}
                id={item.id}
                itemName={item.title}
                description={item.description}
                image={getItemImage(item)}
                status={item.status}
                category={item.category}
              />
            ))
          ) : (
            <View style={styles.emptyState}>
              <Ionicons name="search" size={48} color={Colors[theme].textSecondary} />
              <Text style={[styles.emptyStateText, { color: Colors[theme].textSecondary }]}>
                {inventoryItems.length === 0 
                  ? 'No items in your yard yet'
                  : 'No items found matching your criteria'
                }
              </Text>
              {activeFiltersCount > 0 && (
                <TouchableOpacity onPress={clearAllFilters} style={styles.resetButton}>
                  <Text style={[styles.resetButtonText, { color: Colors[theme].primary }]}>Reset Filters</Text>
                </TouchableOpacity>
              )}
            </View>
          )}
        </View>
      </ScrollView>

      {/* Advanced Filters Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: Colors[theme].background }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: Colors[theme].text }]}>Filters</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={24} color={Colors[theme].text} />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalBody}>
              {/* Category Filter */}
              <View style={styles.filterSection}>
                <Text style={[styles.sectionTitle, { color: Colors[theme].text }]}>Category</Text>
                <CategoryList 
                  data={categories} 
                  onCategorySelect={handleCategorySelect} 
                  selectedCategory={selectedCategory} 
                />
              </View>

              {/* Status Filter */}
              <View style={styles.filterSection}>
                <Text style={[styles.sectionTitle, { color: Colors[theme].text }]}>Status</Text>
                <CategoryList 
                  data={statuses} 
                  onCategorySelect={handleStatusSelect} 
                  selectedCategory={selectedStatus} 
                />
              </View>
            </ScrollView>

            <View style={styles.modalFooter}>
              <TouchableOpacity 
                style={[styles.modalButton, styles.clearButton]} 
                onPress={clearAllFilters}
              >
                <Text style={styles.clearButtonText}>Clear All</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.modalButton, styles.applyButton, { backgroundColor: Colors[theme].primary }]} 
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.applyButtonText}>Apply</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1f2937',
    marginTop: 16,
    marginBottom: 8,
  },
  errorText: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 32,
    textAlign: 'center',
    lineHeight: 24,
  },
  retryButton: {
    backgroundColor: '#1e3a5f',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    gap: 8,
  },
  retryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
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
  searchAndFilterContainer: {
    backgroundColor: 'transparent',
  },
  filterControls: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginBottom: 10,
    gap: 10,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    flex: 1,
    gap: 6,
  },
  filterButtonText: {
    fontSize: 14,
    fontWeight: '500',
  },
  filterBadge: {
    backgroundColor: '#FF4444',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 'auto',
  },
  filterBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  refreshButton: {
    padding: 8,
    borderRadius: 8,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: 40,
    height: 40,
  },
  sortButton: {
    padding: 8,
    borderRadius: 8,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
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
  itemsList: {
    paddingHorizontal: 0,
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
  resetButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  resetButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  modalBody: {
    padding: 20,
  },
  filterSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  optionItem: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginBottom: 8,
  },
  optionText: {
    fontSize: 14,
    fontWeight: '500',
  },
  modalFooter: {
    flexDirection: 'row',
    padding: 20,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  clearButton: {
    backgroundColor: '#F5F5F5',
  },
  clearButtonText: {
    color: '#666',
    fontWeight: '600',
  },
  applyButton: {
    backgroundColor: '#1E3A5F',
  },
  applyButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  fab: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
});