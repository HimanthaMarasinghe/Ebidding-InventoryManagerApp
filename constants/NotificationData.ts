export interface Notification {
  id: number;
  type: 'bid_ended' | 'payment_reminder' | 'collection_reminder' | 'inspection_scheduled' | 'general';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  itemId?: number;
  itemName?: string;
  winner?: {
    name: string;
    bidAmount: number;
    contactInfo: string;
  };
  actionRequired?: boolean;
  actionType?: 'payment' | 'collection' | 'inspection' | 'none';
  actionDeadline?: string;
}

export const notifications: Notification[] = [
  {
    id: 1,
    type: 'bid_ended',
    title: 'Bidding Ended: Honda Civic 2015',
    message: 'The bidding has ended for Honda Civic 2015. Winner: John Smith with a bid of $18,500.',
    timestamp: '2025-08-29T10:30:00Z',
    isRead: false,
    priority: 'high',
    itemId: 1,
    itemName: 'Honda Civic 2015',
    winner: {
      name: 'John Smith',
      bidAmount: 18500,
      contactInfo: 'john.smith@email.com'
    },
    actionRequired: true,
    actionType: 'payment',
    actionDeadline: '2025-09-05T23:59:59Z'
  },
  {
    id: 2,
    type: 'bid_ended',
    title: 'Bidding Ended: Diamond Ring',
    message: 'The bidding has ended for Diamond Ring. Winner: Sarah Johnson with a bid of $5,200.',
    timestamp: '2025-08-29T09:15:00Z',
    isRead: false,
    priority: 'high',
    itemId: 2,
    itemName: 'Diamond Ring',
    winner: {
      name: 'Sarah Johnson',
      bidAmount: 5200,
      contactInfo: 'sarah.j@email.com'
    },
    actionRequired: true,
    actionType: 'payment',
    actionDeadline: '2025-09-05T23:59:59Z'
  },
  {
    id: 3,
    type: 'payment_reminder',
    title: 'Payment Reminder: Honda Civic 2015',
    message: 'Payment deadline approaching for Honda Civic 2015. Winner John Smith must complete payment by Sept 5, 2025.',
    timestamp: '2025-08-28T14:00:00Z',
    isRead: true,
    priority: 'medium',
    itemId: 1,
    itemName: 'Honda Civic 2015',
    winner: {
      name: 'John Smith',
      bidAmount: 18500,
      contactInfo: 'john.smith@email.com'
    },
    actionRequired: true,
    actionType: 'payment',
    actionDeadline: '2025-09-05T23:59:59Z'
  },
  {
    id: 4,
    type: 'collection_reminder',
    title: 'Collection Reminder: Rolex Watch',
    message: 'Item ready for collection. Winner Michael Brown can collect Rolex Watch from the yard.',
    timestamp: '2025-08-27T11:30:00Z',
    isRead: true,
    priority: 'medium',
    itemId: 3,
    itemName: 'Rolex Watch',
    winner: {
      name: 'Michael Brown',
      bidAmount: 2800,
      contactInfo: 'mbrown@email.com'
    },
    actionRequired: true,
    actionType: 'collection',
    actionDeadline: '2025-09-10T23:59:59Z'
  },
  {
    id: 5,
    type: 'inspection_scheduled',
    title: 'Inspection Scheduled: Mountain Bike',
    message: 'Inspection has been scheduled for Mountain Bike on August 30, 2025 at 2:00 PM.',
    timestamp: '2025-08-26T16:45:00Z',
    isRead: true,
    priority: 'low',
    itemId: 4,
    itemName: 'Mountain Bike',
    actionRequired: false,
    actionType: 'inspection'
  },
  {
    id: 6,
    type: 'general',
    title: 'System Maintenance',
    message: 'Scheduled system maintenance on September 1, 2025 from 2:00 AM to 4:00 AM.',
    timestamp: '2025-08-25T10:00:00Z',
    isRead: true,
    priority: 'low',
    actionRequired: false,
    actionType: 'none'
  }
];

// Helper functions for notifications
export const getUnreadNotifications = (): Notification[] => {
  return notifications.filter(notification => !notification.isRead);
};

export const getNotificationsByType = (type: Notification['type']): Notification[] => {
  return notifications.filter(notification => notification.type === type);
};

export const getNotificationsByPriority = (priority: Notification['priority']): Notification[] => {
  return notifications.filter(notification => notification.priority === priority);
};

export const markNotificationAsRead = (notificationId: number): void => {
  const notification = notifications.find(n => n.id === notificationId);
  if (notification) {
    notification.isRead = true;
  }
};

export const markAllNotificationsAsRead = (): void => {
  notifications.forEach(notification => {
    notification.isRead = true;
  });
};

export const createBidEndNotification = (
  itemId: number,
  itemName: string,
  winnerName: string,
  bidAmount: number,
  winnerContact: string
): Notification => {
  const newId = Math.max(...notifications.map(n => n.id)) + 1;
  return {
    id: newId,
    type: 'bid_ended',
    title: `Bidding Ended: ${itemName}`,
    message: `The bidding has ended for ${itemName}. Winner: ${winnerName} with a bid of $${bidAmount.toLocaleString()}.`,
    timestamp: new Date().toISOString(),
    isRead: false,
    priority: 'high',
    itemId,
    itemName,
    winner: {
      name: winnerName,
      bidAmount,
      contactInfo: winnerContact
    },
    actionRequired: true,
    actionType: 'payment',
    actionDeadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString() // 7 days from now
  };
};
