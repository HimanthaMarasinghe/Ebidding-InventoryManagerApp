import { getInventoryItemById } from '@/constants/InventoryData';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// Import individual status-specific components
import ActiveItemDetail from './active';
import CompletedItemDetail from './completed';
import NotScheduledItemDetail from './notScheduled';
import PendingItemDetail from './pending';

export default function ItemDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const item = getInventoryItemById(parseInt(id as string));
  
  if (!item) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle" size={64} color="#dc2626" />
          <Text style={styles.errorTitle}>Item Not Found</Text>
          <Text style={styles.errorText}>
            The requested item could not be found in the inventory.
          </Text>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={20} color="#fff" />
            <Text style={styles.backButtonText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // Route to the appropriate detail page based on status
  const renderStatusSpecificComponent = () => {
    switch (item.status) {
      case 'Active':
        return <ActiveItemDetail />;
      case 'Pending':
        return <PendingItemDetail />;
      case 'Completed':
        return <CompletedItemDetail />;
      case 'Not Scheduled':
        return <NotScheduledItemDetail />;
      default:
        return (
          <SafeAreaView style={styles.container}>
            <View style={styles.errorContainer}>
              <Ionicons name="help-circle" size={64} color="#F59E0B" />
              <Text style={styles.errorTitle}>Unknown Status</Text>
              <Text style={styles.errorText}>
                This item has an unknown status: {item.status}
              </Text>
              <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                <Ionicons name="arrow-back" size={20} color="#fff" />
                <Text style={styles.backButtonText}>Go Back</Text>
              </TouchableOpacity>
            </View>
          </SafeAreaView>
        );
    }
  };

  return renderStatusSpecificComponent();
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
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
    textAlign: 'center',
  },
  errorText: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 32,
    textAlign: 'center',
    lineHeight: 24,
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
  backButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});
