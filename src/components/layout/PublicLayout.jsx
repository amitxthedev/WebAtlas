import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import LeftSidebar from './LeftSidebar';

export default function PublicLayout() {
  const { pathname } = useLocation();
  const hideFooter = pathname.startsWith('/resource/');

  return (
    <div className="min-h-screen bg-surface text-on-surface font-body antialiased relative overflow-x-hidden">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="absolute -top-32 left-1/4 w-[520px] h-[520px] rounded-full bg-electric-blue/10 blur-[140px]" />
        <div className="absolute top-1/3 right-1/6 w-[440px] h-[440px] rounded-full bg-neon-cyan/5 blur-[140px]" />
      </div>
      <Navbar />
      <LeftSidebar />
      <div className="pt-16 lg:pl-[240px] relative z-10">
        <div className="max-w-[1344px] mx-auto px-page-mobile lg:px-page-desktop py-gutter-xl min-w-0">
          <Outlet />
        </div>
      </div>
      {!hideFooter && <Footer />}
    </div>
  );
}
