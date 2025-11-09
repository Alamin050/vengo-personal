import { create } from 'zustand'; 

const useAuthStore = create((set) => ({
  // State
  user: null,
  isAuthenticated: false,
  isLoading: false,

  // Actions
  login: (userData) => set({ 
    user: userData, 
    isAuthenticated: true 
  }),
  
  logout: () => set({ 
    user: null, 
    isAuthenticated: false 
  }),
  
  updateUser: (userData) => set({ 
    user: userData 
  }),
  
  setLoading: (loading) => set({ 
    isLoading: loading 
  }),
}));

export default useAuthStore;
