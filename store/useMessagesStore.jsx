import { create } from 'zustand';

const useMessagesStore = create((set) => ({
  // State
  conversations: [],
  activeConversation: null,
  messages: [],
  isLoading: false,
  unreadCount: 0,

  // Actions
  setConversations: (conversations) => set({ conversations }),
  
  setActiveConversation: (conversation) => set({ 
    activeConversation: conversation 
  }),
  
  setMessages: (messages) => set({ messages }),
  
  addMessage: (message) => set((state) => ({
    messages: [...state.messages, message]
  })),
  
  setLoading: (loading) => set({ isLoading: loading }),
  
  setUnreadCount: (count) => set({ unreadCount: count }),
  
  markAsRead: (conversationId) => set((state) => ({
    conversations: state.conversations.map(conv =>
      conv.id === conversationId 
        ? { ...conv, unread: false }
        : conv
    )
  })),
}));

export default useMessagesStore;