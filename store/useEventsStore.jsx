import { create } from 'zustand';

const useEventsStore = create((set) => ({
  // State
  events: [],
  categories: ['All', 'Campus', 'Parties', 'Nearby'],
  activeCategory: 'All',
  searchQuery: '',
  isLoading: false,
  selectedEvent: null,
  myEvents: [], // Events user has RSVP'd to

  // Actions
  setEvents: (events) => set({ events }),
  
  addEvent: (event) => set((state) => ({ 
    events: [event, ...state.events] 
  })),
  
  setActiveCategory: (category) => set({ activeCategory: category }),
  
  setSearchQuery: (query) => set({ searchQuery: query }),
  
  setSelectedEvent: (event) => set({ selectedEvent: event }),
  
  setLoading: (loading) => set({ isLoading: loading }),
  
  addToMyEvents: (event) => set((state) => ({
    myEvents: [...state.myEvents, event]
  })),
  
  removeFromMyEvents: (eventId) => set((state) => ({
    myEvents: state.myEvents.filter(e => e.id !== eventId)
  })),
  
  // Filter events
  getFilteredEvents: () => {
    const { events, activeCategory, searchQuery } = useEventsStore.getState();
    
    let filtered = events;
    
    if (activeCategory !== 'All') {
      filtered = filtered.filter(e => e.category === activeCategory);
    }
    
    if (searchQuery) {
      filtered = filtered.filter(e => 
        e.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    return filtered;
  },
}));

export default useEventsStore;