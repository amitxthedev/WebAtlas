export default function BrandLogo({ className = 'h-7 sm:h-8 w-auto' }) {
  return (
    <img
      src="/images/brand-logo-final.png"
      alt="WebAtlas"
      className={`${className} object-contain`}
      draggable="false"
    />
  );
}
