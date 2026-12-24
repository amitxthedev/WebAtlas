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
      <div className="min-h-screen bg-background text-on-background font-body antialiased">
        <RouteLoadingBar />
        <Navbar />
        <div className="pt-16">
          <Outlet />
        </div>
        {!hideFooter && <Footer />}
        <CookieConsentBanner />
        <CookiePreferencesModal />
      </div>
    </ConsentProvider>
  );
}
