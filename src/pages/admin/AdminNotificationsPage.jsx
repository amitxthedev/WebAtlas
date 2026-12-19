import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, CheckCheck, Inbox, Search, TrendingUp } from 'lucide-react';
import { api } from '../../utils/api.js';

const icons = { submission: Inbox, alert: AlertTriangle, trend: TrendingUp, search: Search };
export default function AdminNotificationsPage() {
  const [items, setItems] = useState([]);
  useEffect(()=>{ (async()=>{ try{ const d=await api('/api/admin/notifications'); setItems((d.items||[]).map((n,i)=>({ ...n, id:n.id||i, icon: icons[n.type] || Inbox, iconClass:'bg-accent-surface text-primary', time: n.time?new Date(n.time).toLocaleString():'', action:n.action||'Open', to:n.to||'/admin', primary:n.type==='submission' }))); } catch {} })(); },[]);
  const [tab, setTab] = useState('all');
  const unreadCount = items.filter((i) => i.unread).length;
  const visible = items.filter((i)=> tab==='all' ? true : tab==='unread' ? i.unread : tab==='submissions' ? i.type==='submission' : true);
  return (
    <main className="flex-1 p-md lg:p-xl max-w-4xl w-full mx-auto space-y-lg">
      <div className="flex items-center justify-end"><button type="button" onClick={()=>setItems(p=>p.map(i=>({...i,unread:false})))} className="inline-flex items-center gap-xs px-md py-1.5 rounded-full bg-surface-elevated border border-border hover:border-text-muted font-label text-label-md text-on-surface"><CheckCheck className="w-4 h-4 text-primary" strokeWidth={1.5} /><span>Mark all as read</span></button></div>
      <div className="inline-flex items-center bg-surface border border-border rounded-full p-0.5 flex-wrap">{[['all',`All (${items.length})`],['unread',`Unread (${unreadCount})`],['submissions','Submissions']].map(([k,label])=>(<button key={k} type="button" onClick={()=>setTab(k)} className={`px-md py-1.5 rounded-full font-label text-label-md ${tab===k?'bg-surface-elevated text-primary border border-border':'text-text-secondary hover:text-on-surface'}`}>{label}</button>))}</div>
      <section className="bg-surface border border-border rounded-2xl divide-y divide-border overflow-hidden">
        {visible.map((n)=>{ const Icon=n.icon||Inbox; return (<div key={n.id} className={`p-lg flex items-start justify-between gap-md ${n.unread?'bg-surface-elevated/40':''}`}><div className="flex items-start gap-md"><div className={`w-9 h-9 rounded-xl border border-border flex items-center justify-center shrink-0 ${n.iconClass}`}><Icon className="w-4 h-4" strokeWidth={1.5} /></div><div className="space-y-xs"><div className="flex items-center gap-sm"><p className="font-label text-label-md text-on-surface">{n.title}</p>{n.unread && <span className="w-2 h-2 rounded-full bg-primary" />}</div><p className="font-body text-body-sm text-text-secondary">{n.body}</p><p className="font-mono text-mono-xs text-text-secondary">{n.time}</p></div></div><Link to={n.to} className={`px-md py-1.5 rounded-full font-label text-label-md shrink-0 ${n.primary?'bg-primary text-on-primary':'bg-background border border-border text-on-surface'}`}>{n.action}</Link></div>);})}
        {visible.length===0 && <div className="p-xl text-center font-body text-body-sm text-text-secondary">No notifications.</div>}
      </section>
    </main>
  );
}
