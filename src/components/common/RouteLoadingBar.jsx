import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

export default function RouteLoadingBar() {
  const location = useLocation();
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(true);
    const t = setTimeout(() => setShow(false), 500);
    return () => clearTimeout(t);
  }, [location.key]);

  if (!show) return null;
  return (
    <div aria-hidden="true" className="fixed top-0 left-0 right-0 z-[90] h-[3px] bg-primary/10 overflow-hidden">
      <div className="h-full bg-primary rounded-full" style={{ width: '40%', animation: 'routebar 0.5s ease-out forwards' }} />
    </div>
  );
}
