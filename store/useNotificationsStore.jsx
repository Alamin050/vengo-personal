import { create } from 'zustand';

const useNotificationsStore = create((set) => ({
  // State
  notifications: [],
  unreadCount: 0,
  isLoading: false,

  // Actions
  setNotifications: (notifications) => set({ notifications }),
  
  addNotification: (notification) => set((state) => ({
    notifications: [notification, ...state.notifications],
    unreadCount: state.unreadCount + 1
  })),
  
  markAsRead: (notificationId) => set((state) => ({
    notifications: state.notifications.map(notif =>
      notif.id === notificationId 
        ? { ...notif, read: true }
        : notif
    ),
    unreadCount: Math.max(0, state.unreadCount - 1)
  })),
  
  markAllAsRead: () => set((state) => ({
    notifications: state.notifications.map(notif => ({ ...notif, read: true })),
    unreadCount: 0
  })),
  
  setLoading: (loading) => set({ isLoading: loading }),
  
  clearNotifications: () => set({ 
    notifications: [], 
    unreadCount: 0 
  }),
}));

export default useNotificationsStore;