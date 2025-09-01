import { ThemedView } from '@/components/ThemedView';
import { Colors } from '@/constants/Colors';
import { markAllNotificationsAsRead, markNotificationAsRead, notifications, type Notification } from '@/constants/NotificationData';
import { useTheme } from '@/contexts/themContext';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    FlatList,
    Platform,
    RefreshControl,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

export default function NotificationsScreen() {
  const { theme } = useTheme();
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState<'all' | 'unread' | 'high' | 'bid_ended'>('all');

  const getFilteredNotifications = (): Notification[] => {
    switch (filter) {
      case 'unread':
        return notifications.filter(n => !n.isRead);
      case 'high':
        return notifications.filter(n => n.priority === 'high' || n.priority === 'urgent');
      case 'bid_ended':
        return notifications.filter(n => n.type === 'bid_ended');
      default:
        return notifications;
    }
  };

  const handleNotificationPress = (notification: Notification) => {
    markNotificationAsRead(notification.id);
    
    // Navigate based on notification type
    if (notification.itemId) {
      router.push(`/itemDetail/${notification.itemId}`);
    }
  };

  const handleMarkAllAsRead = () => {
    markAllNotificationsAsRead();
    // Force re-render or use state management
  };

  const onRefresh = () => {
    setRefreshing(true);
    // Simulate refresh
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  const getPriorityIcon = (priority: Notification['priority']) => {
    switch (priority) {
      case 'urgent':
        return 'warning';
      case 'high':
        return 'priority-high';
      case 'medium':
        return 'info';
      default:
        return 'notifications';
    }
  };

  const getPriorityColor = (priority: Notification['priority']) => {
    switch (priority) {
      case 'urgent':
        return Colors[theme].error;
      case 'high':
        return Colors[theme].warning;
      case 'medium':
        return Colors[theme].primary;
      default:
        return Colors[theme].textSecondary;
    }
  };

  const getTypeIcon = (type: Notification['type']) => {
    switch (type) {
      case 'bid_ended':
        return 'gavel';
      case 'payment_reminder':
        return 'payment';
      case 'collection_reminder':
        return 'local-shipping';
      case 'inspection_scheduled':
        return 'search';
      default:
        return 'info';
    }
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);

    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h ago`;
    } else if (diffInHours < 48) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString();
    }
  };

  const renderNotification = ({ item }: { item: Notification }) => (
    <TouchableOpacity
      style={[
        styles.notificationCard,
        {
          backgroundColor: Colors[theme].cardBackground,
          borderColor: Colors[theme].border,
          opacity: item.isRead ? 0.7 : 1,
        }
      ]}
      onPress={() => handleNotificationPress(item)}
    >
      <View style={styles.notificationHeader}>
        <View style={styles.iconAndType}>
          <MaterialIcons
            name={getTypeIcon(item.type)}
            size={24}
            color={getPriorityColor(item.priority)}
          />
          <View style={styles.typeContainer}>
            <Text style={[styles.notificationType, { color: Colors[theme].textSecondary }]}>
              {item.type.replace('_', ' ').toUpperCase()}
            </Text>
            {!item.isRead && (
              <View style={[styles.unreadIndicator, { backgroundColor: Colors[theme].primary }]} />
            )}
          </View>
        </View>
        <View style={styles.priorityAndTime}>
          <MaterialIcons
            name={getPriorityIcon(item.priority)}
            size={16}
            color={getPriorityColor(item.priority)}
          />
          <Text style={[styles.timestamp, { color: Colors[theme].textTertiary }]}>
            {formatTime(item.timestamp)}
          </Text>
        </View>
      </View>

      <Text style={[styles.notificationTitle, { color: Colors[theme].text }]}>
        {item.title}
      </Text>
      
      <Text style={[styles.notificationMessage, { color: Colors[theme].textSecondary }]}>
        {item.message}
      </Text>

      {item.winner && (
        <View style={[styles.winnerInfo, { backgroundColor: Colors[theme].surface }]}>
          <Text style={[styles.winnerLabel, { color: Colors[theme].textSecondary }]}>Winner:</Text>
          <Text style={[styles.winnerName, { color: Colors[theme].text }]}>{item.winner.name}</Text>
          <Text style={[styles.winnerBid, { color: Colors[theme].success }]}>
            ${item.winner.bidAmount.toLocaleString()}
          </Text>
        </View>
      )}

      {item.actionRequired && (
        <View style={[styles.actionContainer, { backgroundColor: Colors[theme].warningLight }]}>
          <MaterialIcons name="schedule" size={16} color={Colors[theme].warning} />
          <Text style={[styles.actionText, { color: Colors[theme].warning }]}>
            Action Required: {item.actionType}
            {item.actionDeadline && ` by ${new Date(item.actionDeadline).toLocaleDateString()}`}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );

  return (
    <ThemedView style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: Colors[theme].headerBackground }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Colors[theme].headerText} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: Colors[theme].headerText }]}>Notifications</Text>
        <TouchableOpacity onPress={handleMarkAllAsRead} style={styles.markAllButton}>
          <Text style={[styles.markAllText, { color: Colors[theme].headerText }]}>Mark All Read</Text>
        </TouchableOpacity>
      </View>

      {/* Filter Tabs */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterContainer}>
        {[
          { key: 'all', label: 'All', count: notifications.length },
          { key: 'unread', label: 'Unread', count: notifications.filter(n => !n.isRead).length },
          { key: 'high', label: 'High Priority', count: notifications.filter(n => n.priority === 'high' || n.priority === 'urgent').length },
          { key: 'bid_ended', label: 'Bid Ended', count: notifications.filter(n => n.type === 'bid_ended').length }
        ].map((filterOption) => (
          <TouchableOpacity
            key={filterOption.key}
            style={[
              styles.filterTab,
              {
                backgroundColor: filter === filterOption.key ? Colors[theme].primary : 'transparent',
                borderColor: Colors[theme].border
              }
            ]}
            onPress={() => setFilter(filterOption.key as any)}
          >
            <Text
              style={[
                styles.filterTabText,
                {
                  color: filter === filterOption.key ? '#fff' : Colors[theme].text
                }
              ]}
            >
              {filterOption.label}
            </Text>
            {filterOption.count > 0 && (
              <View style={[styles.filterBadge, { backgroundColor: filter === filterOption.key ? '#fff' : Colors[theme].primary }]}>
                <Text style={[styles.filterBadgeText, { color: filter === filterOption.key ? Colors[theme].primary : '#fff' }]}>
                  {filterOption.count}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Notifications List */}
      <FlatList
        data={getFilteredNotifications()}
        renderItem={renderNotification}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.notificationsList}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={Colors[theme].primary}
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <MaterialIcons name="notifications-none" size={64} color={Colors[theme].textTertiary} />
            <Text style={[styles.emptyStateText, { color: Colors[theme].textSecondary }]}>
              No notifications found
            </Text>
          </View>
        }
      />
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
  markAllButton: {
    padding: 5,
  },
  markAllText: {
    fontSize: 14,
    fontWeight: '600',
  },
  filterContainer: {
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  filterTab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: 10,
  },
  filterTabText: {
    fontSize: 14,
    fontWeight: '500',
  },
  filterBadge: {
    marginLeft: 5,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
    minWidth: 20,
    alignItems: 'center',
  },
  filterBadgeText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  notificationsList: {
    paddingHorizontal: 15,
    paddingBottom: 100,
  },
  notificationCard: {
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  notificationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  iconAndType: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  typeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 8,
  },
  notificationType: {
    fontSize: 12,
    fontWeight: '600',
    marginRight: 5,
  },
  unreadIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  priorityAndTime: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timestamp: {
    fontSize: 12,
    marginLeft: 4,
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 5,
  },
  notificationMessage: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 10,
  },
  winnerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  winnerLabel: {
    fontSize: 12,
    fontWeight: '500',
    marginRight: 5,
  },
  winnerName: {
    fontSize: 14,
    fontWeight: '600',
    marginRight: 10,
  },
  winnerBid: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  actionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    borderRadius: 6,
  },
  actionText: {
    fontSize: 12,
    fontWeight: '500',
    marginLeft: 5,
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
});
