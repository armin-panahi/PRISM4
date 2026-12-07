import { Outlet } from 'react-router-dom';
import { Deferred } from '@/shared/components/ui/Deferred';
import { Footer } from './Footer';
import { MobileBottomNav } from './MobileBottomNav';
import { Navbar } from './Navbar';
import { ScrollManager } from './ScrollManager';

export function RootLayout() {
  return (
    <>
      <ScrollManager />
      <Navbar />
      <main
        id="main-content"
        tabIndex={-1}
        className="pt-[var(--header-height)] outline-none"
      >
        <Outlet />
      </main>
      <Deferred id="footer" className="min-h-[42rem] md:min-h-[30rem]">
        <Footer />
      </Deferred>
      <MobileBottomNav />
    </>
  );
}
