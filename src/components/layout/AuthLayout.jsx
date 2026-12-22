import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import AuthModal from '../auth/AuthModal.jsx';
import Footer from './Footer';

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-surface text-on-surface font-body antialiased relative overflow-x-hidden">
      <Navbar />
      <div className="pt-16 relative z-10">
        <div className="max-w-[760px] mx-auto px-page-mobile lg:px-page-desktop py-gutter-xl min-w-0">
          <Outlet />
        </div>
      </div>
      <Footer />
    </div>
  );
}

