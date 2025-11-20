import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { HiSearch } from 'react-icons/hi';
import { PiBellLight } from "react-icons/pi";
import { LuFilter } from "react-icons/lu";
import useMarketplaceStore from '@/store/useMarketplaceStore';
import ProductCard from '@/components/marketplace/ProductCard';
import CategoryFilter from '@/components/marketplace/CategoryFilter';

export default function Marketplace() {
  const router = useRouter();
  const { products, categories, activeCategory, setActiveCategory, setProducts, searchQuery, setSearchQuery } = useMarketplaceStore();

  // Mock data - Replace with API call later
  useEffect(() => {
    const mockProducts = [
      {
        id: 1,
        title: 'Macbook Air 2015 (256)',
        price: 200,
        condition: 'Used',
        status: 'Slightly used',
        category: 'Electronics',
        image: '/images/macbook.jpg',
      },
      {
        id: 2,
        title: 'Development Books(8)',
        price: 200,
        condition: 'New',
        status: 'New',
        category: 'Books',
        image: '/images/books.jpg',
      },
      {
        id: 3,
        title: 'iPhone 16(256)',
        price: 450,
        condition: 'Used',
        status: 'Slightly used',
        category: 'Electronics',
        image: '/images/iphone.jpg',
      },
      {
        id: 4,
        title: 'Olive Summer Dress',
        price: 70,
        condition: 'New',
        status: 'New',
        category: 'Fashion',
        image: '/images/dress.jpg',
      },
    ];

    setProducts(mockProducts);
  }, [setProducts]);

  // Filter products
  const filteredProducts = products.filter(product => {
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background-dark">
      {/* Header */}
      <header className="sticky z-40">
        <div className="flex items-center justify-between h-16 px-4">
          {/* Profile Avatar */}
          <button
            onClick={() => router.push('/profile')}
            className="w-12 h-12 rounded-full bg-primary-purple hover:ring-2 hover:ring-primary-purple transition-all"
          />

          {/* Title */}
          <h1 className="text-xl font-semibold text-white">Marketplace</h1>

          {/* Notification Bell */}
          <button
            onClick={() => router.push('/notifications')}
            className="text-white hover:text-gray-300 transition-colors"
          >
            <PiBellLight className="w-7 h-7" />
          </button>
        </div>
      </header>

      {/* Content */}
      <div className="px-4 py-5 pb-24">
        {/* Search Bar */}
        <div className="relative flex items-center gap-2 mb-6">
          <div className="flex-1 relative">
            <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search for products or sellers"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 py-3.5 bg-[#2D3748] text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-purple placeholder-gray-400"
            />
            <LuFilter className=" absolute stroke-2 z-40 w-5 h-5 right-3 top-[17px] text-gray-400 hover:text-white transition-colors" />
          </div>
          
        </div>

        {/* Category Filter */}
        <CategoryFilter 
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        {/* Products Grid */}
        <div className="grid grid-cols-2 gap-5 mt-10">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400">No products found</p>
          </div>
        )}
      </div>
    </div>
  );
}