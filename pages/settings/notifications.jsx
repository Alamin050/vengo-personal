import { useState } from 'react';
import { useRouter } from 'next/router';
import { HiArrowLeft } from 'react-icons/hi';

export default function NotificationSettings() {
  const router = useRouter();
  
  const [settings, setSettings] = useState({
    pushNotifications: true,
    emailNotifications: false,
    messageNotifications: true,
    eventReminders: true,
    marketplaceUpdates: false,
    nearbyAlerts: true,
  });

  const handleToggle = (key) => {
    setSettings({
      ...settings,
      [key]: !settings[key],
    });
  };

  const notificationOptions = [
    {
      key: 'pushNotifications',
      title: 'Push Notifications',
      description: 'Receive push notifications on your device',
    },
    {
      key: 'emailNotifications',
      title: 'Email Notifications',
      description: 'Receive updates via email',
    },
    {
      key: 'messageNotifications',
      title: 'Message Notifications',
      description: 'Get notified when you receive new messages',
    },
    {
      key: 'eventReminders',
      title: 'Event Reminders',
      description: 'Reminders for events you\'ve joined',
    },
    {
      key: 'marketplaceUpdates',
      title: 'Marketplace Updates',
      description: 'Updates on your listings and purchases',
    },
    {
      key: 'nearbyAlerts',
      title: 'Nearby Alerts',
      description: 'Notifications about nearby students and events',
    },
  ];

  return (
    <div className="min-h-screen bg-background-dark">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background-dark border-b border-background-card">
        <div className="flex items-center h-16 px-4">
          <button
            onClick={() => router.back()}
            className="text-white hover:text-gray-300 transition-colors"
          >
            <HiArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-semibold text-white ml-4">Notifications</h1>
        </div>
      </header>

      {/* Content */}
      <div className="px-4 py-6">
        <p className="text-gray-400 text-sm mb-6">
          Control how you receive notifications from VENGO
        </p>

        <div className="space-y-3">
          {notificationOptions.map((option) => (
            <div
              key={option.key}
              className="flex items-center justify-between p-4 bg-background-card rounded-2xl"
            >
              <div className="flex-1 min-w-0 mr-4">
                <h3 className="text-white font-semibold text-sm mb-1">
                  {option.title}
                </h3>
                <p className="text-gray-400 text-xs">
                  {option.description}
                </p>
              </div>

              {/* Toggle Switch */}
              <button
                onClick={() => handleToggle(option.key)}
                className={`relative w-14 h-7 rounded-full shrink-0 transition-colors ${
                  settings[option.key] 
                    ? 'bg-linear-to-r from-primary-purple to-primary-pink' 
                    : 'bg-gray-600'
                }`}
              >
                <div
                  className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-transform ${
                    settings[option.key] ? 'translate-x-8' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}