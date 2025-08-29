import ItemCard from '@/components/Cards/ItemCard';
import CategoryList from '@/components/Categorylist';
import HeaderBar from '@/components/headerBar';
import SearchBar from '@/components/Searchbar';
import { ThemedView } from '@/components/ThemedView';
import { Colors } from '@/constants/Colors';
import { inventoryItems } from '@/constants/InventoryData';
import { useTheme } from '@/contexts/themContext';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Modal, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const { theme } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState<'name' | 'date' | 'value'>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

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
  }, []);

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
  }, []);

  // Filter and search logic
  const filteredItems = useMemo(() => {
    let filtered = inventoryItems.filter(item => {
      // Search filter
      const matchesSearch = searchQuery === '' || 
        item.itemName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.caseNumber.toLowerCase().includes(searchQuery.toLowerCase());

      // Category filter
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;

      // Status filter
      const matchesStatus = selectedStatus === 'All' || item.status === selectedStatus;

      return matchesSearch && matchesCategory && matchesStatus;
    });

    // Sorting
    filtered.sort((a, b) => {
      let aValue: string | number;
      let bValue: string | number;

      switch (sortBy) {
        case 'name':
          aValue = a.itemName;
          bValue = b.itemName;
          break;
        case 'date':
          aValue = new Date(a.dateAdded).getTime();
          bValue = new Date(b.dateAdded).getTime();
          break;
        case 'value':
          aValue = a.estimatedValue;
          bValue = b.estimatedValue;
          break;
        default:
          return 0;
      }

      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return sortOrder === 'asc' ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue);
      } else {
        return sortOrder === 'asc' ? (aValue as number) - (bValue as number) : (bValue as number) - (aValue as number);
      }
    });

    return filtered;
  }, [searchQuery, selectedCategory, selectedStatus, sortBy, sortOrder]);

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
    setSortBy('name');
    setSortOrder('asc');
  };

  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (searchQuery) count++;
    if (selectedCategory !== 'All') count++;
    if (selectedStatus !== 'All') count++;
    if (sortBy !== 'name' || sortOrder !== 'asc') count++;
    return count;
  }, [searchQuery, selectedCategory, selectedStatus, sortBy, sortOrder]);

  return (
    <ThemedView style={[styles.container]}>
      <HeaderBar logo={require('@/assets/images/man2.jpg')} notificationCount={5} onProfilePress={() => router.push('/settings')} />
      
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.searchAndFilterContainer}>
          {/* Search Bar */}
          <SearchBar onSearch={handleSearch} value={searchQuery} placeholder="Search items, case numbers..." />
          
          {/* Filter Controls */}
          <View style={styles.filterControls}>
            <TouchableOpacity 
              style={[styles.filterButton, { backgroundColor: Colors[theme].cardBackground, borderColor: Colors[theme].border }]}
              onPress={() => setShowFilters(true)}
            >
              <Ionicons name="options" size={20} color={Colors[theme].text} />
              <Text style={[styles.filterButtonText, { color: Colors[theme].text }]}>Filters</Text>
              {activeFiltersCount > 0 && (
                <View style={styles.filterBadge}>
                  <Text style={styles.filterBadgeText}>{activeFiltersCount}</Text>
                </View>
              )}
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.sortButton, { backgroundColor: Colors[theme].cardBackground, borderColor: Colors[theme].border }]}
              onPress={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
            >
              <Ionicons 
                name={sortOrder === 'asc' ? 'arrow-up' : 'arrow-down'} 
                size={20} 
                color={Colors[theme].text} 
              />
            </TouchableOpacity>
          </View>

          {/* Quick Filters */}
          <View style={styles.quickFilters}>
            <Text style={[styles.filterLabel, { color: Colors[theme].text }]}>Status:</Text>
            <CategoryList data={statuses} onCategorySelect={handleStatusSelect} selectedCategory={selectedStatus} />
          </View>

          <View style={styles.quickFilters}>
            <Text style={[styles.filterLabel, { color: Colors[theme].text }]}>Category:</Text>
            <CategoryList data={categories} onCategorySelect={handleCategorySelect} selectedCategory={selectedCategory} />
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
                itemName={item.itemName}
                description={item.description}
                image={item.images[0]}
                status={item.status}
                category={item.category}
              />
            ))
          ) : (
            <View style={styles.emptyState}>
              <Ionicons name="search" size={48} color={Colors[theme].textSecondary} />
              <Text style={[styles.emptyStateText, { color: Colors[theme].textSecondary }]}>
                No items found matching your criteria
              </Text>
              <TouchableOpacity onPress={clearAllFilters} style={styles.resetButton}>
                <Text style={[styles.resetButtonText, { color: Colors[theme].primary }]}>Reset Filters</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Advanced Filters Modal */}
      <Modal
        visible={showFilters}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowFilters(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: Colors[theme].background }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: Colors[theme].text }]}>Filter & Sort</Text>
              <TouchableOpacity onPress={() => setShowFilters(false)}>
                <Ionicons name="close" size={24} color={Colors[theme].text} />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalBody}>
              {/* Sort Options */}
              <View style={styles.filterSection}>
                <Text style={[styles.sectionTitle, { color: Colors[theme].text }]}>Sort By</Text>
                {[
                  { key: 'name', label: 'Name' },
                  { key: 'date', label: 'Date Added' },
                  { key: 'value', label: 'Estimated Value' }
                ].map((option) => (
                  <TouchableOpacity
                    key={option.key}
                    style={[
                      styles.optionItem,
                      { backgroundColor: sortBy === option.key ? Colors[theme].primary : 'transparent' }
                    ]}
                    onPress={() => setSortBy(option.key as 'name' | 'date' | 'value')}
                  >
                    <Text style={[
                      styles.optionText,
                      { color: sortBy === option.key ? '#fff' : Colors[theme].text }
                    ]}>
                      {option.label}
                    </Text>
                  </TouchableOpacity>
                ))}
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
                onPress={() => setShowFilters(false)}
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
  sortButton: {
    padding: 8,
    borderRadius: 8,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quickFilters: {
    marginBottom: 10,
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
});
