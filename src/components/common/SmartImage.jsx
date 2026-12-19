import { useState } from 'react';
import Spinner from './Spinner';

export default function SmartImage({ src, alt = '', className = '', wrapperClassName = '', fallback = '', loading = 'lazy', ...props }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const finalSrc = failed && fallback ? fallback : src;
  return (
    <div className={`relative overflow-hidden ${wrapperClassName}`}>
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-surface-elevated">
          <Spinner size={18} />
        </div>
      )}
      <img
        src={finalSrc}
        alt={alt}
        loading={loading}
        onLoad={() => setLoaded(true)}
        onError={() => { if (!failed && fallback) { setFailed(true); setLoaded(false); } else { setLoaded(true); } }}
        className={`${className} ${loaded ? 'opacity-100' : 'opacity-0'} transition-opacity duration-200`}
        {...props}
      />
    </div>
  );
}
