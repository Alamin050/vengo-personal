import { useRouter } from 'next/router';
import { HiArrowLeft, HiBell, HiDotsVertical } from 'react-icons/hi';

export default function Header({ 
  title, 
  showBack = false, 
  showNotification = false,
  showMenu = false,
  onBack,
  onNotificationClick,
  onMenuClick 
}) {
  const router = useRouter();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      router.back();
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-background-dark border-b border-background-card">
      <div className="flex items-center justify-between h-16 px-4">
        {/* Left */}
        <div className="w-12">
          {showBack && (
            <button
              onClick={handleBack}
              className="text-white hover:text-gray-300 transition-colors"
            >
              <HiArrowLeft className="w-6 h-6" />
            </button>
          )}
        </div>

        {/* Center - Title */}
        <h1 className="text-xl font-semibold text-white">{title}</h1>

        {/* Right */}
        <div className="w-12 flex justify-end gap-3">
          {showNotification && (
            <button
              onClick={onNotificationClick || (() => router.push('/notifications'))}
              className="text-white hover:text-gray-300 transition-colors"
            >
              <HiBell className="w-6 h-6" />
            </button>
          )}
          
          {showMenu && (
            <button
              onClick={onMenuClick}
              className="text-white hover:text-gray-300 transition-colors"
            >
              <HiDotsVertical className="w-6 h-6" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}