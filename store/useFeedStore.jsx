import { create } from 'zustand';

const useFeedStore = create((set) => ({
  // State
  feedItems: [],
  activeFilter: 'All', // 'All', 'Products', 'Events', 'Nearby'
  isLoading: false,
  error: null,

  // Actions
  setFeedItems: (items) => set({ feedItems: items }),
  
  addFeedItem: (item) => set((state) => ({ 
    feedItems: [item, ...state.feedItems] 
  })),
  
  setActiveFilter: (filter) => set({ activeFilter: filter }),
  
  setLoading: (loading) => set({ isLoading: loading }),
  
  setError: (error) => set({ error }),
  
  clearFeed: () => set({ feedItems: [], error: null }),
}));

export default useFeedStore;