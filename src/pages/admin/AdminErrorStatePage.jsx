import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const states = {
  '404': { code: 'ERROR 404', title: 'Admin page not found', desc: 'The resource, route, or report you requested does not exist or has been archived.' },
  '403': { code: 'ERROR 403', title: 'Access restricted', desc: 'Your curator role does not have permission to view this admin area.' },
  '500': { code: 'ERROR 500', title: 'Something went wrong', desc: 'The admin dashboard hit an unexpected error. Try again or return to Overview.' },
};

export default function AdminErrorStatePage({ initial = '404' }) {
  const [mode, setMode] = useState(initial);
  const s = states[mode];
  return (
    <main className="flex-1 p-md lg:p-xl flex items-center justify-center">
      <div className="w-full max-w-lg">
        <div className="flex justify-end mb-md">
          <div className="inline-flex items-center bg-background border border-border rounded-full p-0.5">
            {Object.keys(states).map((k) => (
              <button key={k} type="button" onClick={() => setMode(k)} className={`px-3 py-1 rounded-full font-mono text-mono-xs ${mode === k ? 'bg-surface-elevated text-primary border border-border' : 'text-text-secondary'}`}>{k}</button>
            ))}
          </div>
        </div>
        <section className="bg-surface border border-dashed border-border rounded-2xl p-2xl text-center space-y-lg">
          <div className="space-y-sm">
            <span className="inline-block font-mono text-mono-xs px-3 py-1 rounded-full bg-accent-surface text-primary border border-border">{s.code}</span>
            <h1 className="font-display text-headline-lg text-on-surface">{s.title}</h1>
            <p className="font-body text-body-md text-text-secondary">{s.desc}</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-sm">
            <Link to="/admin" className="inline-flex items-center gap-xs bg-primary text-on-primary hover:bg-primary-hover px-lg py-2.5 rounded-full font-label text-label-md">
              <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
              <span>Return to Overview</span>
            </Link>
            <Link to="/admin/resources" className="inline-flex items-center gap-xs bg-surface-elevated border border-border hover:border-text-muted px-lg py-2.5 rounded-full font-label text-label-md text-on-surface">
              <span>Browse Resources</span>
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
