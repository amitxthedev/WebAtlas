import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function SignInPage() {
  const { user, openAuth } = useAuth();
  const navigate = useNavigate();
  useEffect(() => {
    if (user) { navigate('/account', { replace: true }); return; }
    openAuth();
    navigate('/', { replace: true });
  }, [user, openAuth, navigate]);
  return null;
}
