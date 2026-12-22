import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { ConsentProvider } from '../../context/ConsentContext.jsx';
import CookieConsentBanner from '../privacy/CookieConsentBanner.jsx';
import CookiePreferencesModal from '../privacy/CookiePreferencesModal.jsx';
import RouteLoadingBar from '../common/RouteLoadingBar.jsx';

export default function MainLayout() {
  const { pathname } = useLocation();
  const hideFooter = pathname.startsWith('/resource/') || pathname === '/lists';

  return (
    <ConsentProvider>
      <div className="min-h-screen bg-surface text-on-surface font-body antialiased relative overflow-x-hidden">
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden z-0">
          <div className="absolute -top-32 left-1/4 w-[520px] h-[520px] rounded-full bg-electric-blue/10 blur-[140px]" />
          <div className="absolute top-1/3 right-1/6 w-[440px] h-[440px] rounded-full bg-neon-cyan/5 blur-[140px]" />
        </div>
        <RouteLoadingBar />
        <Navbar />
        <div className="pt-16 relative z-10">
          <Outlet />
        </div>
        {!hideFooter && <Footer />}
        <CookieConsentBanner />
        <CookiePreferencesModal />
      </div>
    </ConsentProvider>
  );
}
