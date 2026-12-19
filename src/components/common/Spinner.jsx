export default function Spinner({ size = 20, className = '' }) {
  const px = typeof size === 'number' ? `${size}px` : size;
  return (
    <span
      role="status"
      aria-label="Loading"
      className={`inline-block rounded-full border-2 border-border border-t-primary animate-spin ${className}`}
      style={{ width: px, height: px }}
    />
  );
}
