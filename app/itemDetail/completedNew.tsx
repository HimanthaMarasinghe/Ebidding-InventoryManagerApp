import {
    DocumentList,
    FinancialSummary,
    ImageGallery,
    InfoRow,
    PaymentReleaseActions,
    StatusBadge
} from '@/components/ItemDetailComponents';
import { getInventoryItemById } from '@/constants/InventoryData';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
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

export default function CompletedItemDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState('summary');

  const item = getInventoryItemById(parseInt(id as string));
  
  if (!item || item.status !== 'Completed') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Completed item not found</Text>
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

  const handleMarkPaid = () => {
    Alert.alert(
      'Mark Payment Received',
      'Confirm that payment has been received from the winner?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Confirm', onPress: () => console.log('Payment marked as received') }
      ]
    );
  };

  const handleMarkCollected = () => {
    Alert.alert(
      'Mark as Collected',
      'Confirm that the item has been collected by the winner?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Confirm', onPress: () => console.log('Item marked as collected') }
      ]
    );
  };

  const handleGenerateReport = () => {
    Alert.alert(
      'Generate Financial Report',
      'A detailed financial report will be generated for this transaction.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Generate', onPress: () => console.log('Report generated') }
      ]
    );
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'summary':
        return (
          <View style={styles.tabContent}>
            <Text style={styles.sectionTitle}>Sale Summary</Text>
            
            <View style={styles.saleStatusContainer}>
              <View style={styles.saleHeader}>
                <Text style={styles.saleLabel}>Final Sale Price</Text>
                <Text style={styles.finalPrice}>{formatCurrency(item.currentHighestBid!)}</Text>
                <Text style={styles.winnerInfo}>Winner: {item.winner?.name}</Text>
              </View>
            </View>

            <Text style={styles.description}>{item.detailedDescription}</Text>
            
            <View style={styles.infoGrid}>
              <InfoRow icon="document-text" label="Case Number" value={item.caseNumber} />
              <InfoRow icon="location" label="Location" value={item.location} />
              <InfoRow icon="calendar" label="Sale Date" value={item.endingDate!} />
              <InfoRow icon="person" label="Winner" value={item.winner?.name || 'N/A'} />
              <InfoRow icon="card" label="Payment Status" value={item.winner?.paymentStatus || 'N/A'} />
              <InfoRow icon="checkmark-circle" label="Collection Status" value={item.winner?.collectionStatus || 'N/A'} />
            </View>
          </View>
        );
      
      case 'financial':
        return (
          <View style={styles.tabContent}>
            {item.financialSummary ? (
              <FinancialSummary summary={item.financialSummary} formatCurrency={formatCurrency} />
            ) : (
              <Text style={styles.noDataText}>Financial summary not available</Text>
            )}
          </View>
        );
      
      case 'release':
        return (
          <View style={styles.tabContent}>
            <PaymentReleaseActions 
              onMarkPaid={handleMarkPaid}
              onMarkCollected={handleMarkCollected}
              onGenerateReport={handleGenerateReport}
              paymentStatus={item.winner?.paymentStatus}
              collectionStatus={item.winner?.collectionStatus}
            />
            
            {item.releaseAuthorization && (
              <View style={styles.authorizationContainer}>
                <Text style={styles.sectionTitle}>Release Authorization</Text>
                <InfoRow icon="person" label="Authorized By" value={item.releaseAuthorization.authorizedBy} />
                <InfoRow icon="calendar" label="Authorization Date" value={item.releaseAuthorization.authorizationDate} />
                {item.releaseAuthorization.releaseDate && (
                  <InfoRow icon="calendar" label="Release Date" value={item.releaseAuthorization.releaseDate} />
                )}
                {item.releaseAuthorization.releasedBy && (
                  <InfoRow icon="person" label="Released By" value={item.releaseAuthorization.releasedBy} />
                )}
                {item.releaseAuthorization.releaseNotes && (
                  <View style={styles.notesContainer}>
                    <Text style={styles.notesTitle}>Release Notes</Text>
                    <Text style={styles.notesText}>{item.releaseAuthorization.releaseNotes}</Text>
                  </View>
                )}
              </View>
            )}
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
        <Text style={styles.headerTitle}>Completed Item</Text>
        <TouchableOpacity onPress={handleGenerateReport} style={styles.actionButton}>
          <Ionicons name="document-text" size={24} color="#fff" />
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
              {['summary', 'financial', 'release', 'documents'].map((tab) => (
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
  saleStatusContainer: {
    backgroundColor: '#6B7280',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  saleHeader: {
    alignItems: 'center',
  },
  saleLabel: {
    color: '#fff',
    fontSize: 14,
    opacity: 0.9,
  },
  finalPrice: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '700',
    marginVertical: 4,
  },
  winnerInfo: {
    color: '#fff',
    fontSize: 14,
    opacity: 0.8,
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
  noDataText: {
    fontSize: 14,
    color: '#6b7280',
    fontStyle: 'italic',
    textAlign: 'center',
    paddingVertical: 20,
  },
  authorizationContainer: {
    marginTop: 20,
    padding: 16,
    backgroundColor: '#f8fafc',
    borderRadius: 8,
  },
  notesContainer: {
    marginTop: 12,
  },
  notesTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 8,
  },
  notesText: {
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
