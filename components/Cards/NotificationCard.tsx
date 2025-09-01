import { Colors } from '@/constants/Colors';
import { type Notification } from '@/constants/NotificationData';
import { useTheme } from '@/contexts/themContext';
import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface NotificationCardProps {
  notification: Notification;
  onPress: (notification: Notification) => void;
  isCompact?: boolean;
}

export default function NotificationCard({ notification, onPress, isCompact = false }: NotificationCardProps) {
  const { theme } = useTheme();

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

  if (isCompact) {
    return (
      <TouchableOpacity
        style={[
          styles.compactCard,
          {
            backgroundColor: Colors[theme].cardBackground,
            borderColor: Colors[theme].border,
            opacity: notification.isRead ? 0.7 : 1,
          }
        ]}
        onPress={() => onPress(notification)}
      >
        <View style={styles.compactHeader}>
          <MaterialIcons
            name={getTypeIcon(notification.type)}
            size={20}
            color={getPriorityColor(notification.priority)}
          />
          <View style={styles.compactContent}>
            <Text 
              style={[styles.compactTitle, { color: Colors[theme].text }]}
              numberOfLines={1}
            >
              {notification.title}
            </Text>
            <Text 
              style={[styles.compactMessage, { color: Colors[theme].textSecondary }]}
              numberOfLines={2}
            >
              {notification.message}
            </Text>
          </View>
          <View style={styles.compactMeta}>
            <Text style={[styles.compactTime, { color: Colors[theme].textTertiary }]}>
              {formatTime(notification.timestamp)}
            </Text>
            {!notification.isRead && (
              <View style={[styles.compactUnreadIndicator, { backgroundColor: Colors[theme].primary }]} />
            )}
          </View>
        </View>
        
        {notification.actionRequired && (
          <View style={[styles.compactAction, { backgroundColor: Colors[theme].warningLight }]}>
            <MaterialIcons name="schedule" size={14} color={Colors[theme].warning} />
            <Text style={[styles.compactActionText, { color: Colors[theme].warning }]}>
              {notification.actionType} required
            </Text>
          </View>
        )}
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      style={[
        styles.fullCard,
        {
          backgroundColor: Colors[theme].cardBackground,
          borderColor: Colors[theme].border,
          opacity: notification.isRead ? 0.7 : 1,
        }
      ]}
      onPress={() => onPress(notification)}
    >
      <View style={styles.header}>
        <View style={styles.iconAndType}>
          <MaterialIcons
            name={getTypeIcon(notification.type)}
            size={24}
            color={getPriorityColor(notification.priority)}
          />
          <View style={styles.typeContainer}>
            <Text style={[styles.notificationType, { color: Colors[theme].textSecondary }]}>
              {notification.type.replace('_', ' ').toUpperCase()}
            </Text>
            {!notification.isRead && (
              <View style={[styles.unreadIndicator, { backgroundColor: Colors[theme].primary }]} />
            )}
          </View>
        </View>
        <Text style={[styles.timestamp, { color: Colors[theme].textTertiary }]}>
          {formatTime(notification.timestamp)}
        </Text>
      </View>

      <Text style={[styles.title, { color: Colors[theme].text }]}>
        {notification.title}
      </Text>
      
      <Text style={[styles.message, { color: Colors[theme].textSecondary }]}>
        {notification.message}
      </Text>

      {notification.winner && (
        <View style={[styles.winnerInfo, { backgroundColor: Colors[theme].surface }]}>
          <Text style={[styles.winnerLabel, { color: Colors[theme].textSecondary }]}>Winner:</Text>
          <Text style={[styles.winnerName, { color: Colors[theme].text }]}>{notification.winner.name}</Text>
          <Text style={[styles.winnerBid, { color: Colors[theme].success }]}>
            ${notification.winner.bidAmount.toLocaleString()}
          </Text>
        </View>
      )}

      {notification.actionRequired && (
        <View style={[styles.actionContainer, { backgroundColor: Colors[theme].warningLight }]}>
          <MaterialIcons name="schedule" size={16} color={Colors[theme].warning} />
          <Text style={[styles.actionText, { color: Colors[theme].warning }]}>
            Action Required: {notification.actionType}
            {notification.actionDeadline && ` by ${new Date(notification.actionDeadline).toLocaleDateString()}`}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  // Compact card styles
  compactCard: {
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 8,
  },
  compactHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  compactContent: {
    flex: 1,
    marginLeft: 10,
  },
  compactTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 2,
  },
  compactMessage: {
    fontSize: 12,
    lineHeight: 16,
  },
  compactMeta: {
    alignItems: 'flex-end',
    marginLeft: 10,
  },
  compactTime: {
    fontSize: 10,
    marginBottom: 2,
  },
  compactUnreadIndicator: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  compactAction: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 6,
    borderRadius: 4,
    marginTop: 8,
  },
  compactActionText: {
    fontSize: 10,
    fontWeight: '500',
    marginLeft: 4,
  },

  // Full card styles
  fullCard: {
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
  header: {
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
  timestamp: {
    fontSize: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 5,
  },
  message: {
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
});
