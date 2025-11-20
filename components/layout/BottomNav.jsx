import Link from 'next/link';
import { useRouter } from 'next/router';
import { 
  HiHome,  
  HiCalendar, 
  HiLocationMarker, 
  HiCog 
} from 'react-icons/hi';
import { BsCart2 } from "react-icons/bs";
import { PiHouseLight, PiCalendarBlankThin, PiGearLight, PiShoppingCartLight } from "react-icons/pi";
import { CiLocationOn } from "react-icons/ci";

export default function BottomNav() {
  const router = useRouter();

  const navItems = [
    { name: 'Home', path: '/home', icon: PiHouseLight },
    { name: 'Marketplace', path: '/marketplace', icon: PiShoppingCartLight },
    { name: 'Events', path: '/events', icon: PiCalendarBlankThin },
    { name: 'Nearby', path: '/nearby', icon: CiLocationOn },
    { name: 'Settings', path: '/settings', icon: PiGearLight },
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
                    ? 'font-semibold'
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