import { ThemedView } from '@/components/ThemedView';
import { Colors } from '@/constants/Colors';
import { inventoryItems } from '@/constants/InventoryData';
import { createBidEndNotification, notifications } from '@/constants/NotificationData';
import { useTheme } from '@/contexts/themContext';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    FlatList,
    Modal,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

export default function NotificationManagerScreen() {
  const { theme } = useTheme();
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [winnerName, setWinnerName] = useState('');
  const [winnerEmail, setWinnerEmail] = useState('');
  const [bidAmount, setBidAmount] = useState('');

  // Get items that are active or ending soon
  const activeItems = inventoryItems.filter(item => 
    item.status === 'Active' && item.endingDate
  );

  const handleEndBidding = (item: any) => {
    setSelectedItem(item);
    setModalVisible(true);
  };

  const handleSubmitWinner = () => {
    if (!winnerName.trim() || !winnerEmail.trim() || !bidAmount.trim()) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    const bidAmountNum = parseFloat(bidAmount.replace(/[,$]/g, ''));
    if (isNaN(bidAmountNum) || bidAmountNum <= 0) {
      Alert.alert('Error', 'Please enter a valid bid amount');
      return;
    }

    // Create notification for bid end
    const notification = createBidEndNotification(
      selectedItem.id,
      selectedItem.itemName,
      winnerName.trim(),
      bidAmountNum,
      winnerEmail.trim()
    );

    // Add to notifications array (in real app, this would be an API call)
    notifications.unshift(notification);

    // Update item status to completed
    const itemIndex = inventoryItems.findIndex(item => item.id === selectedItem.id);
    if (itemIndex !== -1) {
      inventoryItems[itemIndex].status = 'Completed';
      inventoryItems[itemIndex].winner = {
        name: winnerName.trim(),
        bidAmount: bidAmountNum,
        contactInfo: winnerEmail.trim(),
        paymentStatus: 'Pending',
        collectionStatus: 'Pending'
      };
      inventoryItems[itemIndex].currentHighestBid = bidAmountNum;
    }

    Alert.alert(
      'Success', 
      `Bidding ended for ${selectedItem.itemName}. Winner: ${winnerName} with $${bidAmountNum.toLocaleString()}. Notification sent to all users.`,
      [{ text: 'OK', onPress: () => {
        setModalVisible(false);
        setWinnerName('');
        setWinnerEmail('');
        setBidAmount('');
        setSelectedItem(null);
      }}]
    );
  };

  const sendPaymentReminder = (item: any) => {
    Alert.alert(
      'Send Payment Reminder',
      `Send payment reminder to ${item.winner?.name} for ${item.itemName}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Send', 
          onPress: () => {
            // Create payment reminder notification
            const newId = Math.max(...notifications.map(n => n.id)) + 1;
            notifications.unshift({
              id: newId,
              type: 'payment_reminder',
              title: `Payment Reminder: ${item.itemName}`,
              message: `Payment deadline approaching for ${item.itemName}. Winner ${item.winner?.name} must complete payment by ${new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString()}.`,
              timestamp: new Date().toISOString(),
              isRead: false,
              priority: 'medium',
              itemId: item.id,
              itemName: item.itemName,
              winner: item.winner,
              actionRequired: true,
              actionType: 'payment',
              actionDeadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
            });
            Alert.alert('Success', 'Payment reminder sent!');
          }
        }
      ]
    );
  };

  const sendCollectionNotice = (item: any) => {
    Alert.alert(
      'Send Collection Notice',
      `Send collection notice to ${item.winner?.name} for ${item.itemName}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Send', 
          onPress: () => {
            // Create collection reminder notification
            const newId = Math.max(...notifications.map(n => n.id)) + 1;
            notifications.unshift({
              id: newId,
              type: 'collection_reminder',
              title: `Ready for Collection: ${item.itemName}`,
              message: `${item.itemName} is ready for collection. Winner ${item.winner?.name} can collect the item from the yard.`,
              timestamp: new Date().toISOString(),
              isRead: false,
              priority: 'medium',
              itemId: item.id,
              itemName: item.itemName,
              winner: item.winner,
              actionRequired: true,
              actionType: 'collection',
              actionDeadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString()
            });
            Alert.alert('Success', 'Collection notice sent!');
          }
        }
      ]
    );
  };

  const renderActiveItem = ({ item }: { item: any }) => (
    <View style={[styles.itemCard, { backgroundColor: Colors[theme].cardBackground, borderColor: Colors[theme].border }]}>
      <View style={styles.itemHeader}>
        <Text style={[styles.itemName, { color: Colors[theme].text }]}>{item.itemName}</Text>
        <View style={[styles.statusBadge, { backgroundColor: Colors[theme].warning }]}>
          <Text style={styles.statusText}>{item.status}</Text>
        </View>
      </View>
      
      <Text style={[styles.itemDetails, { color: Colors[theme].textSecondary }]}>
        Case: {item.caseNumber} • Category: {item.category}
      </Text>
      
      {item.endingDate && (
        <Text style={[styles.endingDate, { color: Colors[theme].textSecondary }]}>
          Ending: {new Date(item.endingDate).toLocaleDateString()} at {item.endingTime || 'N/A'}
        </Text>
      )}
      
      {item.currentHighestBid && (
        <Text style={[styles.currentBid, { color: Colors[theme].success }]}>
          Current Highest Bid: ${item.currentHighestBid.toLocaleString()}
        </Text>
      )}
      
      <View style={styles.actionButtons}>
        <TouchableOpacity
          style={[styles.endBidButton, { backgroundColor: Colors[theme].error }]}
          onPress={() => handleEndBidding(item)}
        >
          <MaterialIcons name="gavel" size={16} color="#fff" />
          <Text style={styles.endBidButtonText}>End Bidding</Text>
        </TouchableOpacity>
        
        {item.winner && (
          <>
            <TouchableOpacity
              style={[styles.reminderButton, { backgroundColor: Colors[theme].warning }]}
              onPress={() => sendPaymentReminder(item)}
            >
              <MaterialIcons name="payment" size={16} color="#fff" />
              <Text style={styles.reminderButtonText}>Payment Reminder</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.collectionButton, { backgroundColor: Colors[theme].primary }]}
              onPress={() => sendCollectionNotice(item)}
            >
              <MaterialIcons name="local-shipping" size={16} color="#fff" />
              <Text style={styles.collectionButtonText}>Collection Notice</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </View>
  );

  return (
    <ThemedView style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: Colors[theme].headerBackground }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Colors[theme].headerText} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: Colors[theme].headerText }]}>Notification Manager</Text>
        <TouchableOpacity onPress={() => router.push('/notifications')} style={styles.viewAllButton}>
          <Text style={[styles.viewAllText, { color: Colors[theme].headerText }]}>View All</Text>
        </TouchableOpacity>
      </View>

      {/* Active Items List */}
      <View style={styles.content}>
        <Text style={[styles.sectionTitle, { color: Colors[theme].text }]}>
          Active Auctions ({activeItems.length})
        </Text>
        <Text style={[styles.sectionSubtitle, { color: Colors[theme].textSecondary }]}>
          Manage bidding status and send notifications to winners
        </Text>
        
        <FlatList
          data={activeItems}
          renderItem={renderActiveItem}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.itemsList}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <MaterialIcons name="gavel" size={64} color={Colors[theme].textTertiary} />
              <Text style={[styles.emptyStateText, { color: Colors[theme].textSecondary }]}>
                No active auctions found
              </Text>
            </View>
          }
        />
      </View>

      {/* End Bidding Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: Colors[theme].background }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: Colors[theme].text }]}>End Bidding</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={24} color={Colors[theme].text} />
              </TouchableOpacity>
            </View>

            {selectedItem && (
              <Text style={[styles.modalSubtitle, { color: Colors[theme].textSecondary }]}>
                {selectedItem.itemName}
              </Text>
            )}

            <View style={styles.formContainer}>
              <Text style={[styles.inputLabel, { color: Colors[theme].text }]}>Winner Name</Text>
              <TextInput
                style={[styles.textInput, { backgroundColor: Colors[theme].surface, color: Colors[theme].text, borderColor: Colors[theme].border }]}
                value={winnerName}
                onChangeText={setWinnerName}
                placeholder="Enter winner's full name"
                placeholderTextColor={Colors[theme].textTertiary}
              />

              <Text style={[styles.inputLabel, { color: Colors[theme].text }]}>Winner Email</Text>
              <TextInput
                style={[styles.textInput, { backgroundColor: Colors[theme].surface, color: Colors[theme].text, borderColor: Colors[theme].border }]}
                value={winnerEmail}
                onChangeText={setWinnerEmail}
                placeholder="Enter winner's email address"
                placeholderTextColor={Colors[theme].textTertiary}
                keyboardType="email-address"
                autoCapitalize="none"
              />

              <Text style={[styles.inputLabel, { color: Colors[theme].text }]}>Winning Bid Amount</Text>
              <TextInput
                style={[styles.textInput, { backgroundColor: Colors[theme].surface, color: Colors[theme].text, borderColor: Colors[theme].border }]}
                value={bidAmount}
                onChangeText={setBidAmount}
                placeholder="Enter winning bid amount"
                placeholderTextColor={Colors[theme].textTertiary}
                keyboardType="numeric"
              />
            </View>

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.cancelButton, { borderColor: Colors[theme].border }]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={[styles.cancelButtonText, { color: Colors[theme].text }]}>Cancel</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[styles.submitButton, { backgroundColor: Colors[theme].primary }]}
                onPress={handleSubmitWinner}
              >
                <Text style={styles.submitButtonText}>Announce Winner</Text>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 15,
    paddingTop: Platform.OS === 'ios' ? 50 : 15,
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  viewAllButton: {
    padding: 5,
  },
  viewAllText: {
    fontSize: 14,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    paddingHorizontal: 15,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 5,
  },
  sectionSubtitle: {
    fontSize: 16,
    marginBottom: 20,
  },
  itemsList: {
    paddingBottom: 100,
  },
  itemCard: {
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  itemName: {
    fontSize: 18,
    fontWeight: '600',
    flex: 1,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  itemDetails: {
    fontSize: 14,
    marginBottom: 5,
  },
  endingDate: {
    fontSize: 14,
    marginBottom: 5,
  },
  currentBid: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 15,
  },
  actionButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  endBidButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },
  endBidButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  reminderButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },
  reminderButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  collectionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },
  collectionButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 50,
  },
  emptyStateText: {
    fontSize: 16,
    marginTop: 10,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '90%',
    maxWidth: 400,
    padding: 20,
    borderRadius: 12,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  modalSubtitle: {
    fontSize: 16,
    marginBottom: 20,
  },
  formContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    marginTop: 10,
  },
  textInput: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  submitButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
