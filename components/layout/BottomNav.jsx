import Link from 'next/link';
import { useRouter } from 'next/router';
import { 
  HiHome, 
  HiShoppingCart, 
  HiCalendar, 
  HiLocationMarker, 
  HiCog 
} from 'react-icons/hi';

export default function BottomNav() {
  const router = useRouter();

  const navItems = [
    { name: 'Home', path: '/home', icon: HiHome },
    { name: 'Marketplace', path: '/marketplace', icon: HiShoppingCart },
    { name: 'Events', path: '/events', icon: HiCalendar },
    { name: 'Nearby', path: '/nearby', icon: HiLocationMarker },
    { name: 'Settings', path: '/settings', icon: HiCog },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-background-navy border-t border-background-card max-w-mobile mx-auto z-50">
      <div className="flex justify-around items-center h-16 px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = router.pathname === item.path;

          return (
            <Link
              key={item.name}
              href={item.path}
              className="flex flex-col items-center justify-center flex-1 h-full"
            >
              <Icon
                className={`w-6 h-6 mb-1 transition-colors ${
                  isActive
                    ? 'text-primary-purple'
                    : 'text-gray-400 hover:text-gray-300'
                }`}
              />
              <span
                className={`text-xs transition-colors ${
                  isActive
                    ? 'text-primary-purple font-semibold'
                    : 'text-gray-400'
                }`}
              >
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}