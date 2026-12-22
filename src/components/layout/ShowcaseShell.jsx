export default function ShowcaseShell({ children, right = null }) {
  if (!right) return <div className="min-w-0">{children}</div>;
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start">
      <div className="md:col-span-8 lg:col-span-8 xl:col-span-9 min-w-0">
        {children}
      </div>
      <aside className="md:col-span-4 lg:col-span-4 xl:col-span-3 flex flex-col gap-gutter-lg" aria-label="Sidebar">
        {right}
      </aside>
    </div>
  );
}
