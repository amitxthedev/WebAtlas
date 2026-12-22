import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

export default function RouteLoadingBar() {
  const location = useLocation();
  const [active, setActive] = useState(false);
  const [key, setKey] = useState(0);

  useEffect(() => {
    setActive(true);
    setKey((k) => k + 1);
    const t = setTimeout(() => setActive(false), 450);
    return () => clearTimeout(t);
  }, [location.pathname, location.search]);

  if (!active) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-[200] h-[2px] bg-transparent pointer-events-none" aria-hidden="true">
      <div
        key={key}
        className="h-full bg-[#B8F36B] shadow-[0_0_12px_rgba(184,243,107,0.7)]"
        style={{ animation: 'route-load 0.45s ease-out forwards' }}
      />
      <style>{`
        @keyframes route-load {
          0% { width: 0%; opacity: 1; }
          70% { width: 85%; opacity: 1; }
          100% { width: 100%; opacity: 0; }
        }
      `}</style>
    </div>
  );
}
