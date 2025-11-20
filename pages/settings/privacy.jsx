import { useRouter } from 'next/router';
import { HiArrowLeft, HiDeviceMobile, HiChevronRight } from 'react-icons/hi';

export default function PrivacySecurity() {
  const router = useRouter();

  const devices = [
    {
      name: 'iPhone 14 Pro',
      location: 'Ibadan, Nigeria',
      lastActive: 'Active now',
      current: true,
    },
    {
      name: 'MacBook Pro',
      location: 'Ibadan, Nigeria',
      lastActive: '2 days ago',
      current: false,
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
          <h1 className="text-xl font-semibold text-white ml-4">Privacy & Security</h1>
        </div>
      </header>

      {/* Content */}
      <div className="px-4 py-6 space-y-6">
        {/* Login Devices */}
        <div>
          <h2 className="text-white font-semibold mb-4">Login Devices</h2>
          
          <div className="space-y-3">
            {devices.map((device, index) => (
              <div key={index} className="p-4 bg-background-card rounded-2xl">
                <div className="flex items-start gap-3">
                  <div className="p-3 bg-background-dark rounded-full">
                    <HiDeviceMobile className="w-6 h-6 text-primary-purple" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-white font-semibold text-sm">
                        {device.name}
                      </h3>
                      {device.current && (
                        <span className="px-2 py-0.5 bg-accent-green/20 text-accent-green text-xs rounded-full">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="text-gray-400 text-xs mb-1">{device.location}</p>
                    <p className="text-gray-500 text-xs">{device.lastActive}</p>
                  </div>
                  {!device.current && (
                    <button className="text-red-500 text-sm font-semibold hover:text-red-400">
                      Remove
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Privacy Options */}
        <div>
          <h2 className="text-white font-semibold mb-4">Privacy</h2>
          
          <div className="space-y-3">
            <button className="w-full flex items-center justify-between p-4 bg-background-card rounded-2xl hover:ring-2 hover:ring-primary-purple transition-all">
              <span className="text-white text-sm font-semibold">Data & Privacy</span>
              <HiChevronRight className="w-5 h-5 text-gray-400" />
            </button>

            <button className="w-full flex items-center justify-between p-4 bg-background-card rounded-2xl hover:ring-2 hover:ring-primary-purple transition-all">
              <span className="text-white text-sm font-semibold">Blocked Users</span>
              <HiChevronRight className="w-5 h-5 text-gray-400" />
            </button>

            <button className="w-full flex items-center justify-between p-4 bg-background-card rounded-2xl hover:ring-2 hover:ring-primary-purple transition-all">
              <span className="text-white text-sm font-semibold">Two-Factor Authentication</span>
              <HiChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}