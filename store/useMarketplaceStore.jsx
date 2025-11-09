import { create } from 'zustand';

const useMarketplaceStore = create((set) => ({
  // State
  products: [],
  categories: ['All', 'Electronics', 'Fashion', 'Books'],
  activeCategory: 'All',
  searchQuery: '',
  isLoading: false,
  selectedProduct: null,

  // Actions
  setProducts: (products) => set({ products }),
  
  addProduct: (product) => set((state) => ({ 
    products: [product, ...state.products] 
  })),
  
  setActiveCategory: (category) => set({ activeCategory: category }),
  
  setSearchQuery: (query) => set({ searchQuery: query }),
  
  setSelectedProduct: (product) => set({ selectedProduct: product }),
  
  setLoading: (loading) => set({ isLoading: loading }),
  
  // Filter products by category
  getFilteredProducts: () => {
    const { products, activeCategory, searchQuery } = useMarketplaceStore.getState();
    
    let filtered = products;
    
    if (activeCategory !== 'All') {
      filtered = filtered.filter(p => p.category === activeCategory);
    }
    
    if (searchQuery) {
      filtered = filtered.filter(p => 
        p.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    return filtered;
  },
}));

export default useMarketplaceStore;