import { useRouter } from 'next/router';

export default function ProductCard({ product }) {
  const router = useRouter();

  return (
    <div
      onClick={() => router.push(`/product/${product.id}`)}
      className="bg-[#160f2a] rounded-2xl shadow-2xl overflow-hidden cursor-pointer hover:ring-2 hover:ring-primary-purple/60 transition-all group"
      // style={{boxShadow: '7px 6px 14px black'}}
    >
      {/* Image */}
      <div className="relative h-40 bg-linear-to-br from-gray-700 to-gray-900">
        {/* Placeholder */}
        <div className="absolute inset-0 flex items-center justify-center text-4xl">
          {product.category === 'Electronics' ? '💻' : 
           product.category === 'Books' ? '📚' : 
           product.category === 'Fashion' ? '👗' : '📦'}
        </div>
        
        {/* Condition Badge */}
        <div className="absolute top-2 left-2">
          <span className={`inline-block px-3 py-1 bg-blue-500/70 rounded-full text-gray-100 text-[10px] font-medium ${
            product.condition === 'New' ? 'bg-accent-cyan' : 'bg-primary-purple/50'
          }`}>
            {product.condition}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-white font-semibold text-sm mb-1 line-clamp-1 group-hover:text-primary-purple transition-colors">
          {product.title}
        </h3>
        <p className="text-gray-400 text-xs line-clamp-1 mb-2">
          ${product.price} - {product.status}
        </p>
      </div>
    </div>
  );
}