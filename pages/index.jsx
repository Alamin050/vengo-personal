import { useEffect } from 'react';
import { useRouter } from 'next/router';
import Image from 'next/image';
import useAuthStore from '@/store/useAuthStore';

export default function SplashScreen() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    // Simulate splash screen delay
    const timer = setTimeout(() => {
      if (isAuthenticated) {
        router.push('/home');
      } else {
        router.push('/login');
      }
    }, 2000); // 2 seconds

    return () => clearTimeout(timer);
  }, [isAuthenticated, router]);

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center px-6">
      {/* Logo */}
      <div className="mb-8">
        {/* Replace with your actual logo */}
        <div className="text-6xl font-bold bg-linear-to-r from-blue-500 via-primary-purple to-primary-pink bg-clip-text text-transparent">
          VENGO
        </div>
      </div>

      {/* Tagline */}
      <p className="text-white text-center text-lg mb-12">
        Connecting international students worldwide.
      </p>

      {/* Get Started Button */}
      <button
        onClick={() => router.push('/login')}
        className="gradient-button px-12 py-4 rounded-full text-lg font-semibold w-full max-w-sm"
      >
        Get Started
      </button>

      {/* Loading indicator (optional) */}
      <div className="mt-8">
        <div className="w-8 h-8 border-4 border-primary-purple border-t-transparent rounded-full animate-spin"></div>
      </div>
    </div>
  );
}

