import { useState } from 'react';
import { useRouter } from 'next/router';
import { HiArrowLeft } from 'react-icons/hi';
import useAuthStore from '@/store/useAuthStore';

export default function AccountSettings() {
  const router = useRouter();
  const { user } = useAuthStore();
  
  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    username: user?.username || '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    // TODO: API call to update account
    console.log('Account updated:', formData);
    router.back();
  };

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
          <h1 className="text-xl font-semibold text-white ml-4">Account Settings</h1>
        </div>
      </header>

      {/* Content */}
      <div className="px-4 py-6 space-y-6">
        {/* Profile Section */}
        <div>
          <h2 className="text-white font-semibold mb-4">Profile Information</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-gray-400 text-sm mb-2">Full Name</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-background-card text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-purple"
              />
            </div>

            <div>
              <label className="block text-gray-400 text-sm mb-2">Username</label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-background-card text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-purple"
              />
            </div>

            <div>
              <label className="block text-gray-400 text-sm mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-background-card text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-purple"
              />
            </div>
          </div>
        </div>

        {/* Password Section */}
        <div>
          <h2 className="text-white font-semibold mb-4">Change Password</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-gray-400 text-sm mb-2">Current Password</label>
              <input
                type="password"
                name="currentPassword"
                value={formData.currentPassword}
                onChange={handleChange}
                placeholder="Enter current password"
                className="w-full px-4 py-3 bg-background-card text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-purple placeholder-gray-500"
              />
            </div>

            <div>
              <label className="block text-gray-400 text-sm mb-2">New Password</label>
              <input
                type="password"
                name="newPassword"
                value={formData.newPassword}
                onChange={handleChange}
                placeholder="Enter new password"
                className="w-full px-4 py-3 bg-background-card text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-purple placeholder-gray-500"
              />
            </div>

            <div>
              <label className="block text-gray-400 text-sm mb-2">Confirm New Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm new password"
                className="w-full px-4 py-3 bg-background-card text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-purple placeholder-gray-500"
              />
            </div>
          </div>
        </div>

        {/* Save Button */}
        <button
          onClick={handleSave}
          className="w-full py-4 bg-linear-to-r from-primary-purple to-primary-pink rounded-xl text-white font-semibold hover:shadow-xl transition-all"
        >
          Save Changes
        </button>

        {/* Delete Account */}
        <button className="w-full py-4 bg-red-500/10 hover:bg-red-500/20 rounded-xl text-red-500 font-semibold transition-all">
          Delete Account
        </button>
      </div>
    </div>
  );
}