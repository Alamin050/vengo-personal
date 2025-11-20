import { useEffect } from 'react';
import { useRouter } from 'next/router';
import Image from 'next/image';
import useAuthStore from '@/store/useAuthStore';
import backgroundImage from '@/public/vengo-bg.png'; // Make sure image is placed in /public

export default function SplashScreen() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (isAuthenticated) {
        router.push('/home');
      } else {
        router.push('/login');
      }
    }, 4000); // Show splash screen for 4 seconds
    return () => clearTimeout(timer);
  }, [isAuthenticated, router]);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-black overflow-hidden">
      {/* Background Image */}
      <Image
        src={backgroundImage}
        alt="Vengo background"
        fill
        className="object-cover opacity-90"
        priority
      />

      {/* Content Overlay */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6">
        {/* Logo */}
        <div className="mb-10">
          <Image
            src="/vengo-bg.png"
            alt="Vengo logo"
            width={250}
            height={250}
            className="mx-auto"
          />
        </div>

        {/* Tagline */}
        <p className="text-white text-lg font-medium mb-12">
          Connecting international students worldwide.
        </p>

        {/* Get Started Button */}
        <button
          onClick={() => router.push('/login')}
          className="bg-linear-to-r from-blue-900 to-purple-900 hover:from-blue-800 hover:to-purple-800 text-white font-semibold text-lg py-4 px-12 rounded-2xl transition-transform transform hover:scale-105 shadow-lg"
        >
          Get Started
        </button>
      </div>
    </div>
  );
}
