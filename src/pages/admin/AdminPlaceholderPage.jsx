import { useLocation } from 'react-router-dom';

const titles = {
  '/admin/analytics': 'Analytics',
  '/admin/resources': 'Resources',
  '/admin/submissions': 'Submissions',
  '/admin/collections': 'Collections',
  '/admin/categories': 'Categories',
  '/admin/users': 'Users',
  '/admin/settings': 'Settings',
};

export default function AdminPlaceholderPage() {
  const { pathname } = useLocation();
  const title = titles[pathname] || 'Admin';
  return (
    <main className="flex-1 p-md lg:p-xl max-w-[1440px] w-full mx-auto">
      <div className="bg-surface border border-border rounded-2xl p-xl">
        <p className="font-mono text-mono-xs text-primary mb-sm">Coming next</p>
        <h2 className="font-display text-headline-md text-on-surface">{title}</h2>
        <p className="font-body text-body-md text-text-secondary mt-sm">This admin page will be built next to match the Stitch design.</p>
      </div>
    </main>
  );
}
