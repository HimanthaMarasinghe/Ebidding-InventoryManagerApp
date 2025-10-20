import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';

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

interface UserDetails {
  id: number;
  username: string;
  email: string;
  primaryPhone: string;
  secondaryPhone: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  role: string;
  userImageUrl: string;
  nicImageUrl: string;
}

interface WinnerData {
  winnerUserName: string;
  itemId: number;
  amount: number;
  winnerPlace: number;
  itemDetails: ItemDetails;
  userDetails: UserDetails;
  claimed: boolean;
}

const API_BASE_URL = 'http://192.168.8.100:8081'; //change this endpoint accordingly item service

export default function WinnerDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [winnerData, setWinnerData] = useState<WinnerData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [releasing, setReleasing] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      const token = await SecureStore.getItemAsync('jwtToken');
      if (!token) {
        setError('Authentication token not found. Please login again.');
        setLoading(false);
        router.replace('/login');
        return;
      }

      fetchWinnerData();
    };

    fetchData();
  }, [id]);

  const fetchWinnerData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Get JWT token from AsyncStorage
      const token = await SecureStore.getItemAsync('jwtToken');
      
      if (!token) {
        setError('Authentication token not found. Please login again.');
        setLoading(false);
        return;
      }

      const response = await axios.get(`${API_BASE_URL}/getwinner/${id}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      
      setWinnerData(response.data);
    } catch (err: any) {
      console.error('Error fetching winner data:', err);
      if (err.response?.status === 401) {
        setError('Session expired. Please login again.');
      } else if (err.response?.status === 404) {
        setError('Winner data not found for this item.');
      } else {
        setError(err.message || 'Failed to fetch winner data. Please try again.');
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

  const handleReleaseItem = async () => {
    try {
      setReleasing(true);

      // Get JWT token from AsyncStorage
      const token = await SecureStore.getItemAsync('jwtToken');
      
      if (!token) {
        Alert.alert('Error', 'Authentication token not found. Please login again.');
        return;
      }

      const response = await axios.put(
        `${API_BASE_URL}/ReleaseItem/${id}`,
        {},
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      if (response.data.success) {
        Alert.alert(
          'Success',
          response.data.message || 'Item released successfully',
          [
            {
              text: 'OK',
              onPress: () => router.push('/'),
            },
          ]
        );
      } else {
        Alert.alert('Failed', response.data.message || 'Failed to release item');
      }
    } catch (err: any) {
      console.error('Error releasing item:', err);
      if (err.response?.status === 401) {
        Alert.alert('Error', 'Session expired. Please login again.');
      } else {
        Alert.alert(
          'Error',
          err.response?.data?.message || err.message || 'Failed to release item. Please try again.'
        );
      }
    } finally {
      setReleasing(false);
    }
  };


  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#1e3a5f" />
          <Text style={styles.loadingText}>Loading winner details...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error || !winnerData) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle" size={64} color="#dc2626" />
          <Text style={styles.errorTitle}>Error</Text>
          <Text style={styles.errorText}>{error || 'Failed to load data'}</Text>
          <View style={styles.buttonRow}>
            <TouchableOpacity onPress={fetchWinnerData} style={styles.retryButton}>
              <Ionicons name="refresh" size={20} color="#fff" />
              <Text style={styles.buttonText}>Retry</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
              <Ionicons name="arrow-back" size={20} color="#fff" />
              <Text style={styles.buttonText}>Go Back</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  const { itemDetails, userDetails, amount, winnerPlace, claimed } = winnerData;
  const coverImage = itemDetails.images.find(img => img.cover) || itemDetails.images[0];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.replace('/')} style={styles.backIconButton}>
            <Ionicons name="arrow-back" size={24} color="#1e3a5f" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Winner Details</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Item Image */}
        {coverImage && (
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: `${API_BASE_URL}/images/${coverImage.url}` }}
              style={styles.itemImage}
              resizeMode="cover"
            />
            {claimed && (
              <View style={styles.claimedBadge}>
                <Ionicons name="checkmark-circle" size={20} color="#fff" />
                <Text style={styles.claimedText}>CLAIMED</Text>
              </View>
            )}
          </View>
        )}

        {/* Winner Information */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="trophy" size={24} color="#F59E0B" />
            <Text style={styles.sectionTitle}>Winner Information</Text>
          </View>
          
          <View style={styles.winnerCard}>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Winner Name:</Text>
              <Text style={styles.value}>{userDetails.firstName} {userDetails.lastName}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Username:</Text>
              <Text style={styles.value}>{userDetails.username}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Email:</Text>
              <Text style={styles.valueEmail}>{userDetails.email}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Phone:</Text>
              <Text style={styles.value}>{userDetails.primaryPhone}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Winning Position:</Text>
              <View style={styles.positionBadge}>
                <Text style={styles.positionText}>#{winnerPlace}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Winning Bid */}
        <View style={styles.section}>
          <View style={styles.bidCard}>
            <Text style={styles.bidLabel}>Winning Bid Amount</Text>
            <Text style={styles.bidAmount}>{formatCurrency(amount)}</Text>
            <View style={styles.bidDetails}>
              <View style={styles.bidDetailItem}>
                <Text style={styles.bidDetailLabel}>Starting Bid</Text>
                <Text style={styles.bidDetailValue}>{formatCurrency(itemDetails.startingBid)}</Text>
              </View>
              <View style={styles.bidDetailItem}>
                <Text style={styles.bidDetailLabel}>Valuation</Text>
                <Text style={styles.bidDetailValue}>{formatCurrency(itemDetails.valuation)}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Item Details */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="information-circle" size={24} color="#1e3a5f" />
            <Text style={styles.sectionTitle}>Item Details</Text>
          </View>
          
          <View style={styles.detailsCard}>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Case Number:</Text>
              <Text style={styles.value}>{itemDetails.caseNumber}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Title:</Text>
              <Text style={styles.value}>{itemDetails.title}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Category:</Text>
              <Text style={styles.value}>{itemDetails.category}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Condition:</Text>
              <Text style={styles.value}>{itemDetails.condition}</Text>
            </View>
            <View style={styles.descriptionRow}>
              <Text style={styles.label}>Description:</Text>
              <Text style={styles.description}>{itemDetails.description}</Text>
            </View>
          </View>
        </View>

        {/* Specifications */}
        {itemDetails.specs.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="list" size={24} color="#1e3a5f" />
              <Text style={styles.sectionTitle}>Specifications</Text>
            </View>
            
            <View style={styles.specsCard}>
              {itemDetails.specs.map((spec) => (
                <View key={spec.id} style={styles.specRow}>
                  <Text style={styles.specKey}>{spec.key}:</Text>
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
            <Text style={styles.locationName}>{itemDetails.location.name}</Text>
            <Text style={styles.locationAddress}>{itemDetails.location.address}</Text>
            <View style={styles.coordinatesRow}>
              <Text style={styles.coordinates}>
                Lat: {itemDetails.location.latitude} | Lng: {itemDetails.location.longitude}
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
              <Ionicons name="play-circle" size={20} color="#10b981" />
              <View style={styles.timelineContent}>
                <Text style={styles.timelineLabel}>Started</Text>
                <Text style={styles.timelineValue}>{formatDate(itemDetails.auction.startingTime)}</Text>
              </View>
            </View>
            <View style={styles.timelineItem}>
              <Ionicons name="stop-circle" size={20} color="#dc2626" />
              <View style={styles.timelineContent}>
                <Text style={styles.timelineLabel}>Ended</Text>
                <Text style={styles.timelineValue}>{formatDate(itemDetails.auction.endingTime)}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Release Item Button */}
        <View style={styles.section}>
          <TouchableOpacity
            style={[
              styles.releaseButton,
              (claimed || releasing) && styles.releaseButtonDisabled
            ]}
            onPress={handleReleaseItem}
            disabled={claimed || releasing}
          >
            {releasing ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <>
                <Ionicons 
                  name={claimed ? "checkmark-circle" : "cube-outline"} 
                  size={20} 
                  color="#fff" 
                />
                <Text style={styles.releaseButtonText}>
                  {claimed ? 'Item Already Released' : 'Release Item'}
                </Text>
              </>
            )}
          </TouchableOpacity>
        </View>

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
  },
  backButton: {
    backgroundColor: '#1e3a5f',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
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
  backIconButton: {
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
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: 300,
    backgroundColor: '#e5e7eb',
  },
  itemImage: {
    width: '100%',
    height: '100%',
  },
  claimedBadge: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: '#10b981',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    gap: 6,
  },
  claimedText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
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
  winnerCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  label: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '500',
  },
  value: {
    fontSize: 14,
    color: '#1f2937',
    fontWeight: '600',
  },
  valueEmail: {
    fontSize: 13,
    color: '#1f2937',
    fontWeight: '600',
  },
  positionBadge: {
    backgroundColor: '#F59E0B',
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  positionText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
  bidCard: {
    backgroundColor: '#1e3a5f',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  bidLabel: {
    fontSize: 16,
    color: '#cbd5e1',
    fontWeight: '500',
    marginBottom: 8,
  },
  bidAmount: {
    fontSize: 32,
    color: '#fff',
    fontWeight: '700',
    marginBottom: 16,
  },
  bidDetails: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.2)',
    paddingTop: 16,
  },
  bidDetailItem: {
    alignItems: 'center',
  },
  bidDetailLabel: {
    fontSize: 12,
    color: '#cbd5e1',
    marginBottom: 4,
  },
  bidDetailValue: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600',
  },
  detailsCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  descriptionRow: {
    paddingVertical: 10,
  },
  description: {
    fontSize: 14,
    color: '#1f2937',
    lineHeight: 20,
    marginTop: 6,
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
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  specKey: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '500',
    textTransform: 'capitalize',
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
  locationName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 6,
  },
  locationAddress: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 10,
  },
  coordinatesRow: {
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6',
  },
  coordinates: {
    fontSize: 12,
    color: '#9ca3af',
  },
  timelineCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  timelineItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 12,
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
  releaseButton: {
    backgroundColor: '#1e3a5f',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    gap: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  releaseButtonDisabled: {
    backgroundColor: '#9ca3af',
    opacity: 0.6,
  },
  releaseButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  bottomSpacing: {
    height: 32,
  },
});