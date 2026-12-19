import { useEffect, useState } from 'react';
import BrandLogo from '../../components/common/BrandLogo';
import { api } from '../../utils/api.js';

export default function AdminSettingsPage() {
  const [siteName, setSiteName] = useState('WebAtlas');
  const [supportEmail, setSupportEmail] = useState('hello@webatlas.org');
  const [toggles, setToggles] = useState({ clicks: true, search: true, weekly: true });
  const [saved, setSaved] = useState(false);

  useEffect(() => { (async () => { try { const d = await api('/api/settings'); const s = d.settings?.site || {}; if(s.siteName) setSiteName(s.siteName); if(s.supportEmail) setSupportEmail(s.supportEmail); setToggles({ clicks: s.clickTracking ?? true, search: s.searchTracking ?? true, weekly: s.weeklyReport ?? true }); } catch {} })(); }, []);

  const save = async () => {
    try {
      await api('/api/settings', { method:'PUT', body: JSON.stringify({ site: { siteName, supportEmail, clickTracking: toggles.clicks, searchTracking: toggles.search, weeklyReport: toggles.weekly } }) });
      setSaved(true); setTimeout(()=>setSaved(false),1500);
    } catch (e) { alert(e.message); }
  };

  return (
    <main className="flex-1 p-md lg:p-xl max-w-[1440px] w-full mx-auto space-y-lg">
      <section className="bg-surface border border-border rounded-2xl p-lg space-y-md">
        <h2 className="font-display text-headline-sm text-on-surface">Site Settings</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
          <label className="block space-y-1.5"><span className="font-label text-label-md text-on-surface">Site Name</span><input type="text" value={siteName} onChange={(e)=>setSiteName(e.target.value)} className="w-full bg-background border border-border rounded-xl px-md py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-0 outline-none" /></label>
          <label className="block space-y-1.5"><span className="font-label text-label-md text-on-surface">Support Email</span><input type="email" value={supportEmail} onChange={(e)=>setSupportEmail(e.target.value)} className="w-full bg-background border border-border rounded-xl px-md py-2 font-mono text-mono-xs text-on-surface focus:border-primary focus:ring-0 outline-none" /></label>
        </div>
        <div className="p-md rounded-xl bg-background border border-dashed border-border flex items-center justify-between gap-md flex-wrap"><div className="flex items-center gap-md"><BrandLogo className="h-7 w-auto" /><span className="font-mono text-mono-xs text-text-secondary">webatlas_brand_logo.png</span></div></div>
      </section>
      <section className="bg-surface border border-border rounded-2xl p-lg space-y-md">
        <h2 className="font-display text-headline-sm text-on-surface">Tracking &amp; Notifications</h2>
        <div className="divide-y divide-border">
          {[['clicks','Enable click tracking','Record card clicks and outbound Visit Website clicks.'],['search','Enable search tracking','Log search queries and zero-result gaps for curation.'],['weekly','Weekly report email','Send weekly digest of top clicked resources and broken links.']].map(([k,title,desc])=>(
            <label key={k} className="py-3 flex items-center justify-between gap-md cursor-pointer"><div><p className="font-label text-label-md text-on-surface">{title}</p><p className="font-body text-body-sm text-text-secondary">{desc}</p></div><input type="checkbox" checked={!!toggles[k]} onChange={(e)=>setToggles(p=>({...p,[k]:e.target.checked}))} className="rounded bg-background border-border text-primary focus:ring-0" /></label>
          ))}
        </div>
      </section>
      <div className="flex justify-end"><button type="button" onClick={save} className="px-lg py-2 rounded-full bg-primary text-on-primary hover:bg-primary-hover font-label text-label-md">{saved ? 'Saved' : 'Save Settings'}</button></div>
    </main>
  );
}
