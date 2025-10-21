import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Dimensions,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import axios from 'axios';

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

interface ItemImage {
  id: number;
  url: string;
  cover: boolean;
  itemId: number;
}

interface ItemDetails {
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

const API_BASE_URL = 'http://192.168.8.100:8082'; //change this endpoint accordingly - item service
const { width } = Dimensions.get('window');

export default function YardItemDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [itemData, setItemData] = useState<ItemDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    fetchItemDetails();
  }, [id]);

  const fetchItemDetails = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await axios.get(`${API_BASE_URL}/is/v1/getItem/${id}`, {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      setItemData(response.data);
    } catch (err: any) {
      console.error('Error fetching item details:', err);
      if (err.response?.status === 404) {
        setError('Item not found.');
      } else {
        setError(err.message || 'Failed to fetch item details. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return `LKR ${amount.toLocaleString('en-LK')}`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return '#10b981';
      case 'Pending':
        return '#F59E0B';
      case 'Completed':
        return '#3b82f6';
      case 'Not Scheduled':
        return '#6b7280';
      default:
        return '#6b7280';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Active':
        return 'radio-button-on';
      case 'Pending':
        return 'time';
      case 'Completed':
        return 'checkmark-circle';
      case 'Not Scheduled':
        return 'calendar';
      default:
        return 'help-circle';
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#1e3a5f" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Item Details</Text>
          <View style={styles.placeholder} />
        </View>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#1e3a5f" />
          <Text style={styles.loadingText}>Loading item details...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error || !itemData) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#1e3a5f" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Item Details</Text>
          <View style={styles.placeholder} />
        </View>
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle" size={64} color="#dc2626" />
          <Text style={styles.errorTitle}>Error</Text>
          <Text style={styles.errorText}>{error || 'Failed to load data'}</Text>
          <View style={styles.buttonRow}>
            <TouchableOpacity onPress={fetchItemDetails} style={styles.retryButton}>
              <Ionicons name="refresh" size={20} color="#fff" />
              <Text style={styles.buttonText}>Retry</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.back()} style={styles.backButtonLarge}>
              <Ionicons name="arrow-back" size={20} color="#fff" />
              <Text style={styles.buttonText}>Go Back</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#1e3a5f" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Item Details</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Image Gallery */}
        <View style={styles.imageSection}>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(event) => {
              const index = Math.floor(event.nativeEvent.contentOffset.x / width);
              setActiveImageIndex(index);
            }}
          >
            {itemData.images.map((image, index) => (
              <View key={image.id} style={styles.imageContainer}>
                <Image
                  source={{ uri: `${API_BASE_URL}/images/${image.url}` }}
                  style={styles.itemImage}
                  resizeMode="cover"
                />
              </View>
            ))}
          </ScrollView>

          {/* Image Pagination Dots */}
          {itemData.images.length > 1 && (
            <View style={styles.paginationContainer}>
              {itemData.images.map((_, index) => (
                <View
                  key={index}
                  style={[
                    styles.paginationDot,
                    index === activeImageIndex && styles.paginationDotActive,
                  ]}
                />
              ))}
            </View>
          )}

          {/* Status Badge */}
          <View style={[styles.statusBadge, { backgroundColor: getStatusColor(itemData.status) }]}>
            <Ionicons name={getStatusIcon(itemData.status)} size={16} color="#fff" />
            <Text style={styles.statusText}>{itemData.status}</Text>
          </View>
        </View>

        {/* Title and Case Number */}
        <View style={styles.titleSection}>
          <Text style={styles.title}>{itemData.title}</Text>
          <View style={styles.caseNumberRow}>
            <Ionicons name="document-text" size={18} color="#6b7280" />
            <Text style={styles.caseNumber}>{itemData.caseNumber}</Text>
          </View>
        </View>

        {/* Quick Info Cards */}
        <View style={styles.quickInfoSection}>
          <View style={styles.quickInfoCard}>
            <Ionicons name="pricetag" size={24} color="#1e3a5f" />
            <Text style={styles.quickInfoLabel}>Category</Text>
            <Text style={styles.quickInfoValue}>{itemData.category}</Text>
          </View>
          <View style={styles.quickInfoCard}>
            <Ionicons name="shield-checkmark" size={24} color="#10b981" />
            <Text style={styles.quickInfoLabel}>Condition</Text>
            <Text style={styles.quickInfoValue}>{itemData.condition}</Text>
          </View>
        </View>

        {/* Bidding Information */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="cash" size={24} color="#1e3a5f" />
            <Text style={styles.sectionTitle}>Bidding Information</Text>
          </View>

          <View style={styles.biddingCard}>
            <View style={styles.biddingRow}>
              <View style={styles.biddingItem}>
                <Text style={styles.biddingLabel}>Starting Bid</Text>
                <Text style={styles.biddingValue}>{formatCurrency(itemData.startingBid)}</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.biddingItem}>
                <Text style={styles.biddingLabel}>Increment</Text>
                <Text style={styles.biddingValue}>{formatCurrency(itemData.increment)}</Text>
              </View>
            </View>
            <View style={styles.valuationRow}>
              <Text style={styles.valuationLabel}>Estimated Valuation</Text>
              <Text style={styles.valuationValue}>{formatCurrency(itemData.valuation)}</Text>
            </View>
          </View>
        </View>

        {/* Description */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="information-circle" size={24} color="#1e3a5f" />
            <Text style={styles.sectionTitle}>Description</Text>
          </View>
          <View style={styles.descriptionCard}>
            <Text style={styles.descriptionText}>{itemData.description}</Text>
          </View>
        </View>

        {/* Specifications */}
        {itemData.specs.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="list" size={24} color="#1e3a5f" />
              <Text style={styles.sectionTitle}>Specifications</Text>
            </View>

            <View style={styles.specsCard}>
              {itemData.specs.map((spec) => (
                <View key={spec.id} style={styles.specRow}>
                  <Text style={styles.specKey}>
                    {spec.key.replace(/([A-Z])/g, ' $1').replace(/^./, (str) => str.toUpperCase())}:
                  </Text>
                  <Text style={styles.specValue}>{spec.value}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Location */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="location" size={24} color="#1e3a5f" />
            <Text style={styles.sectionTitle}>Location</Text>
          </View>

          <View style={styles.locationCard}>
            <View style={styles.locationHeader}>
              <Ionicons name="business" size={20} color="#1e3a5f" />
              <Text style={styles.locationName}>{itemData.location.name}</Text>
            </View>
            <Text style={styles.locationAddress}>{itemData.location.address}</Text>
            <View style={styles.coordinatesRow}>
              <Ionicons name="navigate" size={14} color="#9ca3af" />
              <Text style={styles.coordinates}>
                {itemData.location.latitude.toFixed(6)}, {itemData.location.longitude.toFixed(6)}
              </Text>
            </View>
          </View>
        </View>

        {/* Auction Timeline */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="time" size={24} color="#1e3a5f" />
            <Text style={styles.sectionTitle}>Auction Timeline</Text>
          </View>

          <View style={styles.timelineCard}>
            <View style={styles.timelineItem}>
              <View style={styles.timelineIconContainer}>
                <Ionicons name="play-circle" size={24} color="#10b981" />
              </View>
              <View style={styles.timelineContent}>
                <Text style={styles.timelineLabel}>Auction Start</Text>
                <Text style={styles.timelineValue}>{formatDate(itemData.auction.startingTime)}</Text>
              </View>
            </View>

            <View style={styles.timelineLine} />

            <View style={styles.timelineItem}>
              <View style={styles.timelineIconContainer}>
                <Ionicons name="stop-circle" size={24} color="#dc2626" />
              </View>
              <View style={styles.timelineContent}>
                <Text style={styles.timelineLabel}>Auction End</Text>
                <Text style={styles.timelineValue}>{formatDate(itemData.auction.endingTime)}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* View Winner Details Button - Only for Completed Items */}
        {itemData.status === 'Completed' && (
          <View style={styles.section}>
            <TouchableOpacity
              style={styles.winnerButton}
              onPress={() => router.push(`/itemDetail/${itemData.id}`)}
              activeOpacity={0.8}
            >
              <Ionicons name="trophy" size={20} color="#fff" />
              <Text style={styles.winnerButtonText}>View Winner Details</Text>
              <Ionicons name="arrow-forward" size={20} color="#fff" />
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#6b7280',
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
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  retryButton: {
    backgroundColor: '#10b981',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    gap: 8,
  },
  backButtonLarge: {
    backgroundColor: '#1e3a5f',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    gap: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1e3a5f',
  },
  placeholder: {
    width: 40,
  },
  imageSection: {
    position: 'relative',
    width: '100%',
    height: 300,
    backgroundColor: '#e5e7eb',
  },
  imageContainer: {
    width: width,
    height: 300,
  },
  itemImage: {
    width: '100%',
    height: '100%',
  },
  paginationContainer: {
    position: 'absolute',
    bottom: 16,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
  },
  paginationDotActive: {
    backgroundColor: '#fff',
    width: 24,
  },
  statusBadge: {
    position: 'absolute',
    top: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    gap: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  statusText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
  titleSection: {
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 8,
  },
  caseNumberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  caseNumber: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '500',
  },
  quickInfoSection: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  quickInfoCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  quickInfoLabel: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 8,
    marginBottom: 4,
  },
  quickInfoValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1f2937',
  },
  section: {
    padding: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1f2937',
  },
  biddingCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  biddingRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  biddingItem: {
    flex: 1,
    alignItems: 'center',
  },
  divider: {
    width: 1,
    backgroundColor: '#e5e7eb',
    marginHorizontal: 16,
  },
  biddingLabel: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 6,
  },
  biddingValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1e3a5f',
  },
  valuationRow: {
    backgroundColor: '#f0f9ff',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  valuationLabel: {
    fontSize: 12,
    color: '#3b82f6',
    marginBottom: 4,
  },
  valuationValue: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1e40af',
  },
  descriptionCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  descriptionText: {
    fontSize: 14,
    color: '#4b5563',
    lineHeight: 22,
  },
  specsCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  specRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  specKey: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '500',
  },
  specValue: {
    fontSize: 14,
    color: '#1f2937',
    fontWeight: '600',
  },
  locationCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  locationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  locationName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1f2937',
  },
  locationAddress: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 12,
    lineHeight: 20,
  },
  coordinatesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6',
    gap: 6,
  },
  coordinates: {
    fontSize: 12,
    color: '#9ca3af',
  },
  timelineCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  timelineItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  timelineIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#f9fafb',
    justifyContent: 'center',
    alignItems: 'center',
  },
  timelineContent: {
    flex: 1,
  },
  timelineLabel: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 4,
  },
  timelineValue: {
    fontSize: 14,
    color: '#1f2937',
    fontWeight: '600',
  },
  timelineLine: {
    width: 2,
    height: 24,
    backgroundColor: '#e5e7eb',
    marginLeft: 23,
    marginVertical: 8,
  },
  winnerButton: {
    backgroundColor: '#1e3a5f',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    gap: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  winnerButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  bottomSpacing: {
    height: 32,
  },
});