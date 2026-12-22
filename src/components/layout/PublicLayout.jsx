import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import LeftSidebar from './LeftSidebar';
import AuthModal from '../auth/AuthModal.jsx';

export default function PublicLayout() {
  const { pathname } = useLocation();
  const hideFooter = pathname.startsWith('/resource/');

  return (
    <div className="min-h-screen bg-surface text-on-surface font-body antialiased relative overflow-x-hidden flex flex-col">
      <Navbar />
      <LeftSidebar />
      <div className="pt-16 lg:pl-[240px] relative z-10 flex-1 flex flex-col min-w-0">
        <main className="flex-1 max-w-[1344px] w-full mx-auto px-page-mobile lg:px-page-desktop py-gutter-xl min-w-0">
          <Outlet />
        </main>
        {!hideFooter && <Footer />}
      </div>
      <AuthModal />
    </div>
  );
}
