import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { HiArrowLeft, HiChatAlt2 } from 'react-icons/hi';
import { FaCheckCircle } from 'react-icons/fa';

export default function ProductDetail() {
  const router = useRouter();
  const { id } = router.query;
  const [product, setProduct] = useState(null);

  useEffect(() => {
    // Mock product data - Replace with API call
    const mockProduct = {
      id: id,
      title: 'MacBook Air 2015 (256)',
      price: 200,
      condition: 'Used',
      status: 'Slightly used',
      description: 'Slightly used MacBook Air in great condition\n256 GB SSD, battery health at 90%.\nComes with original charger',
      seller: {
        username: '@alaminAMB',
        distance: '300 m away',
        verified: true,
      },
      image: '/images/macbook.jpg',
    };

    setProduct(mockProduct);
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-screen bg-background-dark flex items-center justify-center">
        <p className="text-white">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background-dark">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background-dark">
        <div className="flex items-center h-16 px-4">
          <button
            onClick={() => router.back()}
            className="text-white hover:text-gray-300 transition-colors"
          >
            <HiArrowLeft className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Content */}
      <div className="pb-24">
        {/* Product Image */}
        <div className="relative h-72 bg-linear-to-br from-gray-700 to-gray-900">
          <div className="absolute inset-0 flex items-center justify-center text-6xl">
            💻
          </div>
          
          {/* Condition Badge */}
          <div className="absolute top-4 left-4">
            <span className="inline-block px-4 py-1.5 bg-primary-purple rounded-full text-white text-xs font-semibold">
              {product.condition}
            </span>
          </div>
        </div>

        {/* Product Info */}
        <div className="px-4 py-6">
          <h1 className="text-white text-2xl font-bold mb-2">
            {product.title}
          </h1>
          <p className="text-primary-purple text-3xl font-bold mb-4">
            ${product.price}
          </p>

          {/* Description */}
          <div className="mb-6">
            <p className="text-gray-300 text-sm whitespace-pre-line leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Seller Info */}
          <div className="flex items-center justify-between p-4 bg-background-card rounded-2xl mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-linear-to-br from-primary-purple to-primary-pink" />
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-white font-semibold">{product.seller.username}</p>
                  {product.seller.verified && (
                    <FaCheckCircle className="w-4 h-4 text-accent-cyan" />
                  )}
                </div>
                <p className="text-gray-400 text-xs">{product.seller.distance}</p>
              </div>
            </div>
            <button
              onClick={() => router.push(`/chat/${product.seller.username}`)}
              className="p-3 bg-primary-purple rounded-full hover:bg-primary-pink transition-colors"
            >
              <HiChatAlt2 className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Action Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-background-dark border-t border-background-card p-4 max-w-[428px] mx-auto">
        <button
          onClick={() => router.push('/success/purchase')}
          className="w-full py-4 bg-linear-to-r from-primary-purple to-primary-pink rounded-xl text-white font-semibold hover:shadow-xl transition-all"
        >
          Chat with Seller or Buy Now
        </button>
      </div>
    </div>
  );
}