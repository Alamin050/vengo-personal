import { useRouter } from 'next/router';
import BottomNav from './BottomNav';

export default function MobileLayout({ children, showBottomNav = true }) {
  const router = useRouter();

  // Pages where we DON'T show bottom nav
  const noNavPages = [
    '/',
    '/login',
    '/signup',
    '/profile-setup',
  ];

  const shouldShowNav = showBottomNav && !noNavPages.includes(router.pathname);

  return (
    <div className="min-h-screen bg-background-dark flex flex-col max-w-mobile mx-auto">
      {/* Main Content */}
      <main className={`flex-1 ${shouldShowNav ? 'pb-20' : 'pb-0'}`}>
        {children}
      </main>

      {/* Bottom Navigation */}
      {shouldShowNav && <BottomNav />}
    </div>
  );
}