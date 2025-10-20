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

export default function PendingItemDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState('overview');

  const item = getInventoryItemById(parseInt(id as string));
  
  if (!item || item.status !== 'Pending') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Pending item not found</Text>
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

  const handleScheduleInspection = () => {
    Alert.alert('Schedule Inspection', 'Would you like to schedule a new inspection for this pending item?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Schedule', onPress: () => console.log('Inspection scheduled') }
    ]);
  };

  const handleApproveForAuction = () => {
    Alert.alert(
      'Approve for Auction',
      'Are you sure this item is ready to be moved to active auction status?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Approve', onPress: () => console.log('Item approved for auction') }
      ]
    );
  };

  const handleRequestDocuments = () => {
    Alert.alert(
      'Request Additional Documents',
      'Send a request for additional documentation needed for this item?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Send Request', onPress: () => console.log('Document request sent') }
      ]
    );
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <View style={styles.tabContent}>
            <Text style={styles.sectionTitle}>Pending Review</Text>
            
            <View style={styles.pendingStatusContainer}>
              <View style={styles.pendingHeader}>
                <Ionicons name="time" size={24} color="#fff" />
                <Text style={styles.pendingLabel}>Awaiting Review</Text>
                <Text style={styles.estimatedValue}>Estimated Value: {formatCurrency(item.estimatedValue)}</Text>
              </View>
            </View>

            <Text style={styles.description}>{item.detailedDescription}</Text>
            
            <View style={styles.infoGrid}>
              <InfoRow icon="document-text" label="Case Number" value={item.caseNumber} />
              <InfoRow icon="location" label="Location" value={item.location} />
              <InfoRow icon="calendar" label="Date Added" value={item.dateAdded} />
              <InfoRow icon="person" label="Seller" value={item.seller.name} />
              <InfoRow icon="star" label="Condition" value={item.condition} />
              <InfoRow icon="shield-checkmark" label="Seller Verified" value={item.seller.verified ? 'Yes' : 'No'} />
            </View>

            <View style={styles.pendingActions}>
              <TouchableOpacity style={styles.approveButton} onPress={handleApproveForAuction}>
                <Ionicons name="checkmark-circle" size={20} color="#fff" />
                <Text style={styles.actionButtonText}>Approve for Auction</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.requestButton} onPress={handleRequestDocuments}>
                <Ionicons name="document-attach" size={20} color="#fff" />
                <Text style={styles.actionButtonText}>Request Documents</Text>
              </TouchableOpacity>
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
            
            <TouchableOpacity style={styles.scheduleButton} onPress={handleScheduleInspection}>
              <Ionicons name="add-circle" size={20} color="#fff" />
              <Text style={styles.actionButtonText}>Schedule New Inspection</Text>
            </TouchableOpacity>
          </View>
        );
      
      case 'documents':
        return (
          <View style={styles.tabContent}>
            <DocumentList documents={item.documents} />
            
            <View style={styles.documentActions}>
              <TouchableOpacity style={styles.requestButton} onPress={handleRequestDocuments}>
                <Ionicons name="add" size={20} color="#fff" />
                <Text style={styles.actionButtonText}>Request Additional Docs</Text>
              </TouchableOpacity>
            </View>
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
        <Text style={styles.headerTitle}>Pending Item</Text>
        <TouchableOpacity onPress={handleScheduleInspection} style={styles.actionButton}>
          <Ionicons name="calendar" size={24} color="#fff" />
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
  pendingStatusContainer: {
    backgroundColor: '#3B82F6',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  pendingHeader: {
    alignItems: 'center',
  },
  pendingLabel: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginVertical: 8,
  },
  estimatedValue: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    opacity: 0.9,
  },
  description: {
    fontSize: 14,
    color: '#4b5563',
    lineHeight: 20,
    marginBottom: 20,
  },
  infoGrid: {
    marginTop: 16,
    marginBottom: 20,
  },
  pendingActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  approveButton: {
    backgroundColor: '#10B981',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    flex: 1,
  },
  requestButton: {
    backgroundColor: '#F59E0B',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    flex: 1,
  },
  scheduleButton: {
    backgroundColor: '#1e3a5f',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginTop: 16,
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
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
  documentActions: {
    marginTop: 16,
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
