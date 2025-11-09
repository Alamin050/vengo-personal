import { useRouter } from 'next/router';
import Badge from '@/components/ui/Badge';

export default function FeedCard({ item }) {
  const router = useRouter();

  const handleClick = () => {
    if (item.type === 'product') {
      router.push(`/product/${item.id}`);
    } else if (item.type === 'event') {
      router.push(`/event/${item.id}`);
    }
  };

  return (
    <div
      onClick={handleClick}
      className="bg-background-card rounded-2xl overflow-hidden cursor-pointer hover:ring-2 hover:ring-primary-purple transition-all group"
    >
      {/* Image */}
      <div className="relative h-40 bg-linear-to-br from-gray-700 to-gray-900">
        {/* Placeholder for image */}
        <div className="absolute inset-0 flex items-center justify-center text-4xl">
          {item.type === 'product' ? '📦' : '🎉'}
        </div>
        
        {/* Badge */}
        {item.badge && (
          <div className="absolute top-2 left-2">
            <Badge 
              text={item.badge} 
              variant={item.badge === 'New' ? 'cyan' : 'purple'} 
            />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-3">
        <h3 className="text-white font-semibold text-sm mb-1 line-clamp-2 group-hover:text-primary-purple transition-colors">
          {item.title}
        </h3>
        <p className="text-gray-400 text-xs line-clamp-2">
          {item.description}
        </p>
      </div>
    </div>
  );
}