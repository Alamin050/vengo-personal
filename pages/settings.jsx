import { useState } from 'react';
import { useRouter } from 'next/router';
import useAuthStore from '@/store/useAuthStore';
import { 
  HiUser, 
  HiMoon, 
  HiBell, 
  HiCreditCard, 
  HiLockClosed, 
  HiGlobe, 
  HiChevronRight,
  HiPencil
} from 'react-icons/hi';

export default function Settings() {
  const router = useRouter();
  const { user, logout } = useAuthStore();
  const [darkMode, setDarkMode] = useState(true);

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const settingsItems = [
    {
      id: 'account',
      icon: HiUser,
      title: 'Account Settings',
      description: 'Manage profile, email & password',
      path: '/settings/account',
    },
    {
      id: 'appearance',
      icon: HiMoon,
      title: 'Appearance',
      description: 'Switch between Dark & Light mode',
      hasToggle: true,
    },
    {
      id: 'notifications',
      icon: HiBell,
      title: 'Notifications',
      description: 'Control app notifications & alerts',
      path: '/settings/notifications',
    },
    {
      id: 'payments',
      icon: HiCreditCard,
      title: 'Payments & Subscriptions',
      description: 'Manage your saved cards & plans',
      path: '/settings/payments',
    },
    {
      id: 'privacy',
      icon: HiLockClosed,
      title: 'Privacy & Security',
      description: 'Manage login devices & data',
      path: '/settings/privacy',
    },
    {
      id: 'language',
      icon: HiGlobe,
      title: 'Language',
      description: 'Select your preferred language',
      path: '/settings/language',
    },
  ];

  return (
    <div className="min-h-screen bg-background-dark pt-7 pb-20">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background-dark border-background-card">
        <div className="flex items-center justify-center h-16 px-4">
          <h1 className="text-xl font-semibold text-white">Settings</h1>
        </div>
      </header>

      {/* Content */}
      <div className="px-4 py-6">
        {/* Profile Card */}
        <div className="relative mb-6 p-6 bg-background-navy rounded-2xl">
          {/* Edit Button */}
          <button
            onClick={() => router.push('/profile-setup')}
            className="absolute bottom-10 right-4 p-2 text-gray-400 hover:text-white transition-colors"
          >
            <HiPencil className="w-6 h-6" />
          </button>

          <div className="flex items-center gap-4">
            {/* Avatar */}
            <div className="w-16 h-16 rounded-full bg-linear-to-r from-primary-purple to-primary-pink shrink-0" />

            {/* User Info */}
            <div className="flex-1 min-w-0">
              <h2 className="text-white text-lg font-bold mb-1 truncate">
                {user?.name || 'Ibrahim Musa Sumayin'}
              </h2>
              <p className="text-gray-400 text-sm truncate">
                {user?.username || '@ibrahimvengo'}
              </p>
              <p className="text-gray-500 text-xs mt-1 truncate">
                "Building VENGO - one pixel at a time."
              </p>
            </div>
          </div>
        </div>

        {/* Settings Items */}
        <div className="space-y-3">
          {settingsItems.map((item) => {
            const Icon = item.icon;

            if (item.hasToggle) {
              // Appearance toggle
              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-4 bg-background-navy rounded-2xl"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className="p-3 bg-background-dark rounded-full">
                      <Icon className="w-6 h-6 text-primary-purple" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-white font-semibold text-sm mb-1">
                        {item.title}
                      </h3>
                      <p className="text-gray-400 text-xs truncate">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Toggle Switch */}
                  <button
                    onClick={() => setDarkMode(!darkMode)}
                    className={`relative w-14 h-7 rounded-full transition-colors ${
                      darkMode ? 'bg-linear-to-r from-primary-purple to-primary-pink' : 'bg-gray-600'
                    }`}
                  >
                    <div
                      className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-transform ${
                        darkMode ? 'translate-x-8' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              );
            }

            // Regular clickable items
            return (
              <button
                key={item.id}
                onClick={() => item.path && router.push(item.path)}
                className="w-full flex items-center justify-between p-4 bg-background-navy rounded-2xl hover:ring-2 hover:ring-primary-purple transition-all group"
              >
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <div className="p-3 bg-background-dark rounded-full">
                    <Icon className="w-6 h-6 text-primary-purple" />
                  </div>
                  <div className="flex-1 min-w-0 text-left">
                    <h3 className="text-white font-semibold text-sm mb-1 group-hover:text-primary-purple transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-gray-400 text-xs truncate">
                      {item.description}
                    </p>
                  </div>
                </div>
                <HiChevronRight className="w-5 h-5 text-gray-400 group-hover:text-white shrink-0" />
              </button>
            );
          })}
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="w-full mt-6 py-4 bg-red-500/10 hover:bg-red-500/20 rounded-2xl text-red-500 font-semibold transition-all"
        >
          Logout
        </button>

        {/* App Version */}
        <p className="text-center text-gray-500 text-xs mt-6">
          Version 1.0.0
        </p>
      </div>
    </div>
  );
}