import Spinner from './Spinner';

export default function LoadingBlock({ label = 'Loading...', className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-sm py-xl ${className}`}>
      <Spinner size={22} />
      <p className="font-mono text-mono-xs text-text-secondary">{label}</p>
    </div>
  );
}
