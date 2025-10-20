import {
    DocumentList,
    ImageGallery,
    InfoRow,
    InspectionList,
    StatusBadge,
    YardOperations
} from '@/components/ItemDetailComponents';
import { getInventoryItemById } from '@/constants/InventoryData';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export default function ActiveItemDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState('overview');

  const item = getInventoryItemById(parseInt(id as string));
  
  if (!item || item.status !== 'Active') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Active item not found</Text>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backButtonText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-LK', {
      style: 'currency',
      currency: 'LKR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const handleMonitorAuction = () => {
    Alert.alert('Auction Monitor', 'Auction is being monitored. You will be notified of any issues.');
  };

  const handleScheduleInspection = () => {
    Alert.alert('Schedule Inspection', 'Would you like to schedule a new inspection for this item?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Schedule', onPress: () => console.log('Inspection scheduled') }
    ]);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <View style={styles.tabContent}>
            <Text style={styles.sectionTitle}>Auction Overview</Text>
            
            <View style={styles.bidStatusContainer}>
              <View style={styles.bidHeader}>
                <Text style={styles.bidLabel}>Current Highest Bid</Text>
                <Text style={styles.currentBid}>{formatCurrency(item.currentHighestBid!)}</Text>
                <Text style={styles.startingBid}>Starting: {formatCurrency(item.startingBid!)}</Text>
              </View>
              
              <View style={styles.bidStats}>
                <View style={styles.statItem}>
                  <Ionicons name="people" size={16} color="#fff" />
                  <Text style={styles.statText}>{item.totalBids} bids</Text>
                </View>
                <View style={styles.statItem}>
                  <Ionicons name="shield-checkmark" size={16} color="#fff" />
                  <Text style={styles.statText}>Reserve: {formatCurrency(item.reservePrice!)}</Text>
                </View>
              </View>
            </View>

            <Text style={styles.description}>{item.detailedDescription}</Text>
            
            <View style={styles.infoGrid}>
              <InfoRow icon="document-text" label="Case Number" value={item.caseNumber} />
              <InfoRow icon="location" label="Location" value={item.location} />
              <InfoRow icon="calendar" label="Auction Started" value={`${item.auctionStartDate} at ${item.auctionStartTime}`} />
              <InfoRow icon="time" label="Ends" value={`${item.endingDate} at ${item.endingTime}`} />
              <InfoRow icon="star" label="Condition" value={item.condition} />
            </View>
          </View>
        );
      
      case 'yard':
        return (
          <View style={styles.tabContent}>
            <YardOperations yardOps={item.yardOperations} formatCurrency={formatCurrency} />
          </View>
        );
      
      case 'inspections':
        return (
          <View style={styles.tabContent}>
            <InspectionList inspections={item.inspections} />
          </View>
        );
      
      case 'documents':
        return (
          <View style={styles.tabContent}>
            <DocumentList documents={item.documents} />
          </View>
        );
      
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1e3a5f" />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Active Item</Text>
        <TouchableOpacity onPress={handleMonitorAuction} style={styles.actionButton}>
          <Ionicons name="eye" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <ImageGallery 
          images={item.images} 
          selectedImage={selectedImage} 
          onImageSelect={setSelectedImage} 
        />

        <View style={styles.itemInfo}>
          <View style={styles.titleContainer}>
            <Text style={styles.itemTitle}>{item.itemName}</Text>
            <StatusBadge status={item.status} />
          </View>
          
          <Text style={styles.caseNumber}>Case Number: {item.caseNumber}</Text>
          
          <View style={styles.managementActions}>
            <TouchableOpacity style={styles.managementButton} onPress={handleScheduleInspection}>
              <Ionicons name="calendar" size={20} color="#fff" />
              <Text style={styles.managementButtonText} numberOfLines={2}>Schedule Inspection</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.managementButton} onPress={handleMonitorAuction}>
              <Ionicons name="stats-chart" size={20} color="#fff" />
              <Text style={styles.managementButtonText} numberOfLines={2}>Monitor Auction</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.tabContainer}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabScrollView}>
              {['overview', 'yard', 'inspections', 'documents'].map((tab) => (
                <TouchableOpacity
                  key={tab}
                  style={[styles.tab, activeTab === tab && styles.activeTab]}
                  onPress={() => setActiveTab(tab)}
                >
                  <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {renderTabContent()}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#1e3a5f',
    paddingHorizontal: 16,
    paddingVertical: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  actionButton: {
    padding: 8,
  },
  scrollView: {
    flex: 1,
  },
  itemInfo: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 12,
  },
  titleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  itemTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1f2937',
    flex: 1,
  },
  caseNumber: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 16,
  },
  managementActions: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  managementButton: {
    backgroundColor: '#1e3a5f',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    flex: 1,
    minHeight: 48,
    justifyContent: 'center',
  },
  managementButtonText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
    marginLeft: 8,
    flexShrink: 1,
    textAlign: 'center',
  },
  bidStatusContainer: {
    backgroundColor: '#10B981',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  bidHeader: {
    alignItems: 'center',
    marginBottom: 12,
  },
  bidLabel: {
    color: '#fff',
    fontSize: 14,
    opacity: 0.9,
  },
  currentBid: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '700',
    marginVertical: 4,
  },
  startingBid: {
    color: '#fff',
    fontSize: 12,
    opacity: 0.8,
  },
  bidStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statText: {
    color: '#fff',
    fontSize: 14,
    marginLeft: 4,
    fontWeight: '500',
  },
  description: {
    fontSize: 14,
    color: '#4b5563',
    lineHeight: 20,
    marginBottom: 20,
  },
  infoGrid: {
    marginTop: 16,
  },
  tabContainer: {
    marginBottom: 16,
  },
  tabScrollView: {
    marginHorizontal: -16,
  },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginRight: 8,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: '#1e3a5f',
  },
  tabText: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '500',
  },
  activeTabText: {
    color: '#1e3a5f',
    fontWeight: '600',
  },
  tabContent: {
    paddingTop: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 16,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 18,
    color: '#dc2626',
    marginBottom: 20,
    textAlign: 'center',
  },
  backButtonText: {
    color: '#1e3a5f',
    fontSize: 16,
    fontWeight: '600',
  },
});
