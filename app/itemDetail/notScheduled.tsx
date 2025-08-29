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

export default function NotScheduledItemDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState('overview');

  const item = getInventoryItemById(parseInt(id as string));
  
  if (!item || item.status !== 'Not Scheduled') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Not scheduled item not found</Text>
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

  const handleScheduleAssessment = () => {
    Alert.alert('Schedule Assessment', 'Would you like to schedule an initial assessment for this item?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Schedule', onPress: () => console.log('Assessment scheduled') }
    ]);
  };

  const handleMoveToYard = () => {
    Alert.alert(
      'Move to Yard',
      'Move this item to the storage yard for preparation?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Move', onPress: () => console.log('Item moved to yard') }
      ]
    );
  };

  const handleMoveToPending = () => {
    Alert.alert(
      'Move to Pending',
      'Move this item to pending status for review and scheduling?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Move', onPress: () => console.log('Item moved to pending') }
      ]
    );
  };

  const handleRejectItem = () => {
    Alert.alert(
      'Reject Item',
      'Are you sure you want to reject this item? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Reject', style: 'destructive', onPress: () => console.log('Item rejected') }
      ]
    );
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <View style={styles.tabContent}>
            <Text style={styles.sectionTitle}>Initial Assessment</Text>
            
            <View style={styles.notScheduledStatusContainer}>
              <View style={styles.notScheduledHeader}>
                <Ionicons name="hourglass" size={24} color="#fff" />
                <Text style={styles.notScheduledLabel}>Awaiting Initial Assessment</Text>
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

            <View style={styles.assessmentActions}>
              <TouchableOpacity style={styles.moveButton} onPress={handleMoveToPending}>
                <Ionicons name="arrow-forward-circle" size={20} color="#fff" />
                <Text style={styles.actionButtonText}>Move to Pending</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.yardButton} onPress={handleMoveToYard}>
                <Ionicons name="home" size={20} color="#fff" />
                <Text style={styles.actionButtonText}>Move to Yard</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.rejectButton} onPress={handleRejectItem}>
              <Ionicons name="close-circle" size={20} color="#fff" />
              <Text style={styles.actionButtonText}>Reject Item</Text>
            </TouchableOpacity>
          </View>
        );
      
      case 'yard':
        return (
          <View style={styles.tabContent}>
            <YardOperations yardOps={item.yardOperations} formatCurrency={formatCurrency} />
            
            <View style={styles.yardActions}>
              <TouchableOpacity style={styles.assignButton} onPress={handleMoveToYard}>
                <Ionicons name="location" size={20} color="#fff" />
                <Text style={styles.actionButtonText}>Assign Storage Location</Text>
              </TouchableOpacity>
            </View>
          </View>
        );
      
      case 'inspections':
        return (
          <View style={styles.tabContent}>
            <InspectionList inspections={item.inspections} />
            
            <TouchableOpacity style={styles.scheduleButton} onPress={handleScheduleAssessment}>
              <Ionicons name="add-circle" size={20} color="#fff" />
              <Text style={styles.actionButtonText}>Schedule Initial Assessment</Text>
            </TouchableOpacity>
          </View>
        );
      
      case 'documents':
        return (
          <View style={styles.tabContent}>
            <DocumentList documents={item.documents} />
            
            <View style={styles.documentStatus}>
              <Text style={styles.statusTitle}>Documentation Status</Text>
              <Text style={styles.statusMessage}>
                Initial documentation received. Additional documents may be required for auction listing.
              </Text>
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
        <Text style={styles.headerTitle}>Not Scheduled Item</Text>
        <TouchableOpacity onPress={handleScheduleAssessment} style={styles.actionButton}>
          <Ionicons name="clipboard" size={24} color="#fff" />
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
  notScheduledStatusContainer: {
    backgroundColor: '#F59E0B',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  notScheduledHeader: {
    alignItems: 'center',
  },
  notScheduledLabel: {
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
  assessmentActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
    marginBottom: 12,
  },
  moveButton: {
    backgroundColor: '#3B82F6',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    flex: 1,
  },
  yardButton: {
    backgroundColor: '#10B981',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    flex: 1,
  },
  rejectButton: {
    backgroundColor: '#EF4444',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginTop: 8,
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
  assignButton: {
    backgroundColor: '#6366f1',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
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
  yardActions: {
    marginTop: 16,
  },
  documentStatus: {
    backgroundColor: '#f8fafc',
    padding: 16,
    borderRadius: 8,
    marginTop: 16,
  },
  statusTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 8,
  },
  statusMessage: {
    fontSize: 14,
    color: '#4b5563',
    lineHeight: 20,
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
