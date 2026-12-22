import { useEffect, useState } from 'react';
import { api } from '../../utils/api.js';

const tabs = ['Overview','Platforms','Content','Queue','SEO','Analytics'];
const channelOptions = ['linkedin','reddit','quora','community_intro','seo_article','product_announcement','resource_collection'];

function Field({label, children}){ return <label className="block space-y-1"><span className="font-mono text-mono-xs text-text-secondary uppercase tracking-wider">{label}</span>{children}</label>; }
function Input(props){ return <input {...props} className={`w-full h-10 px-3 rounded-xl bg-background border border-border text-on-surface font-body text-body-sm focus:outline-none focus:border-primary ${props.className||''}`} />; }
function Textarea(props){ return <textarea {...props} className={`w-full px-3 py-2 rounded-xl bg-background border border-border text-on-surface font-body text-body-sm focus:outline-none focus:border-primary ${props.className||''}`} />; }
function Btn({children, kind='primary', ...props}){ const cls = kind==='primary' ? 'bg-primary text-on-primary' : 'bg-surface-elevated text-on-surface border border-border'; return <button {...props} className={`inline-flex items-center gap-2 px-md py-2 rounded-full font-label text-label-md transition-colors disabled:opacity-60 ${cls} ${props.className||''}`}>{children}</button>; }

export default function AdminMarketingPage(){
  const [tab,setTab]=useState('Overview');
  const [summary,setSummary]=useState(null);
  const [platforms,setPlatforms]=useState([]);
  const [content,setContent]=useState([]);
  const [queue,setQueue]=useState([]);
  const [seo,setSeo]=useState([]);
  const [analytics,setAnalytics]=useState({bySource:[],byLanding:[],byDay:[]});
  const [loading,setLoading]=useState(false);
  const [msg,setMsg]=useState('');
  const [pForm,setPForm]=useState({name:'',url:'',platform_type:'directory',is_free:1,submission_requirements:'',relevance:'medium',submission_instructions:'',allows_promotional_links:0,verification_status:'needs_review',notes:''});
  const [cForm,setCForm]=useState({channel:'linkedin',platform_name:'',title:'',body:'',target_audience:'developers, designers, and students',status:'draft'});
  const [qForm,setQForm]=useState({content_id:'',platform_name:'',campaign_name:'',status:'queued',published_url:'',result_notes:''});
  const [sForm,setSForm]=useState({keyword:'',intent:'informational',difficulty:'low',opportunity_score:50,target_page:'/lists',recommended_action:'',status:'idea'});

  async function loadAll(){
    setLoading(true);
    try{
      const [sum,p,c,q,s,a]=await Promise.all([
        api('/api/admin/marketing/summary'),
        api('/api/admin/marketing/platforms'),
        api('/api/admin/marketing/content'),
        api('/api/admin/marketing/queue'),
        api('/api/admin/marketing/seo'),
        api('/api/admin/marketing/analytics'),
      ]);
      setSummary(sum.summary); setPlatforms(p.items||[]); setContent(c.items||[]); setQueue(q.items||[]); setSeo(s.items||[]); setAnalytics(a||{bySource:[],byLanding:[],byDay:[]});
    }catch(e){ setMsg(e.message||'Failed to load marketing data'); }
    finally{ setLoading(false); }
  }
  useEffect(()=>{ loadAll(); },[]);

  async function createPlatform(e){ e.preventDefault(); setMsg(''); try{ await api('/api/admin/marketing/platforms',{method:'POST',body:JSON.stringify(pForm)}); setPForm({name:'',url:'',platform_type:'directory',is_free:1,submission_requirements:'',relevance:'medium',submission_instructions:'',allows_promotional_links:0,verification_status:'needs_review',notes:''}); await loadAll(); setMsg('Platform saved.'); }catch(err){ setMsg(err.message);} }
  async function generateContent(){ setMsg(''); try{ await api('/api/admin/marketing/content/generate',{method:'POST',body:JSON.stringify({channel:cForm.channel, platform_name:cForm.platform_name||'General', topic:'useful free web tools and resources', audience:cForm.target_audience})}); await loadAll(); setMsg('Draft generated. Review before publishing.'); }catch(err){ setMsg(err.message);} }
  async function createContent(e){ e.preventDefault(); setMsg(''); try{ await api('/api/admin/marketing/content',{method:'POST',body:JSON.stringify(cForm)}); setCForm({channel:'linkedin',platform_name:'',title:'',body:'',target_audience:'developers, designers, and students',status:'draft'}); await loadAll(); setMsg('Content saved.'); }catch(err){ setMsg(err.message);} }
  async function approveContent(item){ await api(`/api/admin/marketing/content/${item.id}`,{method:'PUT',body:JSON.stringify({...item,status:'approved'})}); await loadAll(); }
  async function deleteContent(id){ if(!confirm('Delete this content draft?')) return; await api(`/api/admin/marketing/content/${id}`,{method:'DELETE'}); await loadAll(); }
  async function addToQueue(item){ await api('/api/admin/marketing/queue',{method:'POST',body:JSON.stringify({content_id:item.id, platform_name:item.platform_name, campaign_name:item.title||item.channel, status:'queued'})}); await loadAll(); setMsg('Added to queue.'); }
  async function createQueue(e){ e.preventDefault(); setMsg(''); try{ await api('/api/admin/marketing/queue',{method:'POST',body:JSON.stringify({...qForm, content_id:qForm.content_id||null})}); setQForm({content_id:'',platform_name:'',campaign_name:'',status:'queued',published_url:'',result_notes:''}); await loadAll(); setMsg('Queue item saved.'); }catch(err){ setMsg(err.message);} }
  async function updateQueueStatus(item,status){ await api(`/api/admin/marketing/queue/${item.id}`,{method:'PUT',body:JSON.stringify({...item,status, published_at: status==='published'? new Date().toISOString().slice(0,19).replace('T',' '): item.published_at})}); await loadAll(); }
  async function createSeo(e){ e.preventDefault(); setMsg(''); try{ await api('/api/admin/marketing/seo',{method:'POST',body:JSON.stringify(sForm)}); setSForm({keyword:'',intent:'informational',difficulty:'low',opportunity_score:50,target_page:'/lists',recommended_action:'',status:'idea'}); await loadAll(); setMsg('SEO opportunity saved.'); }catch(err){ setMsg(err.message);} }

  return (
    <div className="space-y-lg">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-md">
        <div>
          <p className="font-mono text-mono-xs text-primary uppercase tracking-wider">Growth</p>
          <h2 className="font-display text-headline-lg text-on-surface tracking-tight">Marketing system</h2>
          <p className="font-body text-body-sm text-text-secondary mt-1">Research platforms, draft content, manage a manual distribution queue, and track results. No spam automation.</p>
        </div>
        <Btn kind="secondary" onClick={loadAll} disabled={loading}>{loading?'Loading...':'Refresh'}</Btn>
      </div>
      {msg && <div className="rounded-xl border border-border bg-surface p-md font-body text-body-sm text-text-secondary">{msg}</div>}
      <div className="flex flex-wrap gap-2">
        {tabs.map(t=>(<button key={t} type="button" onClick={()=>setTab(t)} className={`px-md py-2 rounded-full font-label text-label-md border transition-colors ${tab===t?'bg-primary text-on-primary border-primary':'bg-surface text-text-secondary border-border hover:text-on-surface'}`}>{t}</button>))}
      </div>

      {tab==='Overview' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-md">
          {[['Platforms', summary?.platforms?.total||0, `${summary?.platforms?.free_count||0} free`],['Content drafts', summary?.content?.total||0, `${summary?.content?.approved||0} approved`],['Queue', summary?.queue?.total||0, `${summary?.queue?.published||0} published`],['SEO ideas', summary?.seo?.total||0, `${summary?.seo?.planned||0} planned`],['Events (30d)', summary?.events?.total||0, `${summary?.events?.visits||0} visits`]].map(([label,val,sub])=> (
            <div key={label} className="rounded-2xl border border-border bg-surface p-lg"><p className="font-mono text-mono-xs text-text-secondary uppercase tracking-wider">{label}</p><p className="font-display text-display-sm text-on-surface mt-2">{val}</p><p className="font-body text-body-sm text-text-secondary mt-1">{sub}</p></div>
          ))}
        </div>
      )}

      {tab==='Platforms' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-lg">
          <form onSubmit={createPlatform} className="xl:col-span-4 rounded-2xl border border-border bg-surface p-lg space-y-md">
            <h3 className="font-display text-headline-sm text-on-surface">Add platform</h3>
            <Field label="Name"><Input value={pForm.name} onChange={e=>setPForm({...pForm,name:e.target.value})} required /></Field>
            <Field label="URL"><Input value={pForm.url} onChange={e=>setPForm({...pForm,url:e.target.value})} required placeholder="https://..." /></Field>
            <div className="grid grid-cols-2 gap-sm">
              <Field label="Type"><Input value={pForm.platform_type} onChange={e=>setPForm({...pForm,platform_type:e.target.value})} placeholder="directory / reddit / blog" /></Field>
              <Field label="Relevance"><select value={pForm.relevance} onChange={e=>setPForm({...pForm,relevance:e.target.value})} className="w-full h-10 px-3 rounded-xl bg-background border border-border text-on-surface"><option>high</option><option>medium</option><option>low</option></select></Field>
            </div>
            <Field label="Submission requirements"><Textarea rows={3} value={pForm.submission_requirements} onChange={e=>setPForm({...pForm,submission_requirements:e.target.value})} /></Field>
            <Field label="Submission instructions"><Textarea rows={3} value={pForm.submission_instructions} onChange={e=>setPForm({...pForm,submission_instructions:e.target.value})} /></Field>
            <div className="grid grid-cols-2 gap-sm">
              <label className="flex items-center gap-2 font-body text-body-sm text-text-secondary"><input type="checkbox" checked={!!pForm.is_free} onChange={e=>setPForm({...pForm,is_free:e.target.checked?1:0})} /> Free</label>
              <label className="flex items-center gap-2 font-body text-body-sm text-text-secondary"><input type="checkbox" checked={!!pForm.allows_promotional_links} onChange={e=>setPForm({...pForm,allows_promotional_links:e.target.checked?1:0})} /> Links allowed</label>
            </div>
            <Field label="Notes"><Textarea rows={2} value={pForm.notes} onChange={e=>setPForm({...pForm,notes:e.target.value})} /></Field>
            <Btn type="submit">Save platform</Btn>
          </form>
          <div className="xl:col-span-8 rounded-2xl border border-border bg-surface overflow-hidden">
            <div className="p-md border-b border-border flex items-center justify-between"><h3 className="font-display text-headline-sm text-on-surface">Platform database</h3><span className="font-mono text-mono-xs text-text-secondary">{platforms.length} items</span></div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-left">
                <thead><tr className="border-b border-border text-text-secondary font-mono text-mono-xs uppercase tracking-wider"><th className="p-md">Name</th><th className="p-md">Type</th><th className="p-md">Free</th><th className="p-md">Links</th><th className="p-md">Relevance</th><th className="p-md">Status</th></tr></thead>
                <tbody>
                  {platforms.map(p=>(<tr key={p.id} className="border-b border-border/60 align-top"><td className="p-md"><a href={p.url} target="_blank" rel="noreferrer" className="font-label text-label-md text-on-surface hover:text-primary">{p.name}</a><p className="font-body text-body-sm text-text-secondary mt-1 line-clamp-2">{p.submission_requirements || p.notes || p.url}</p></td><td className="p-md font-body text-body-sm text-text-secondary">{p.platform_type}</td><td className="p-md font-body text-body-sm text-text-secondary">{p.is_free?'Yes':'No'}</td><td className="p-md font-body text-body-sm text-text-secondary">{p.allows_promotional_links?'Check rules':'Usually no'}</td><td className="p-md font-body text-body-sm text-text-secondary">{p.relevance}</td><td className="p-md font-mono text-mono-xs text-text-secondary">{p.verification_status}</td></tr>))}
                  {platforms.length===0 && <tr><td className="p-lg font-body text-body-sm text-text-secondary" colSpan={6}>No platforms yet. Add real opportunities or run the seed script.</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {tab==='Content' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-lg">
          <form onSubmit={createContent} className="xl:col-span-4 rounded-2xl border border-border bg-surface p-lg space-y-md">
            <h3 className="font-display text-headline-sm text-on-surface">Create / generate draft</h3>
            <Field label="Channel"><select value={cForm.channel} onChange={e=>setCForm({...cForm,channel:e.target.value})} className="w-full h-10 px-3 rounded-xl bg-background border border-border text-on-surface">{channelOptions.map(o=><option key={o} value={o}>{o}</option>)}</select></Field>
            <Field label="Platform / target"><Input value={cForm.platform_name} onChange={e=>setCForm({...cForm,platform_name:e.target.value})} placeholder="LinkedIn / Reddit / etc." /></Field>
            <Field label="Audience"><Input value={cForm.target_audience} onChange={e=>setCForm({...cForm,target_audience:e.target.value})} /></Field>
            <Field label="Title"><Input value={cForm.title} onChange={e=>setCForm({...cForm,title:e.target.value})} /></Field>
            <Field label="Body"><Textarea rows={10} value={cForm.body} onChange={e=>setCForm({...cForm,body:e.target.value})} placeholder="Write or generate a draft..." /></Field>
            <div className="flex gap-sm flex-wrap"><Btn type="button" kind="secondary" onClick={generateContent}>Generate draft</Btn><Btn type="submit">Save draft</Btn></div>
            <p className="font-body text-body-sm text-text-secondary">Generated drafts are templates. Review/edit manually before posting. No auto-posting.</p>
          </form>
          <div className="xl:col-span-8 space-y-md">
            {content.map(item=>(<div key={item.id} className="rounded-2xl border border-border bg-surface p-lg space-y-sm">
              <div className="flex items-start justify-between gap-md"><div><p className="font-mono text-mono-xs text-primary uppercase tracking-wider">{item.channel} {item.platform_name?`· ${item.platform_name}`:''}</p><h3 className="font-display text-headline-sm text-on-surface">{item.title||'Untitled draft'}</h3></div><span className="font-mono text-mono-xs text-text-secondary">{item.status}</span></div>
              <pre className="whitespace-pre-wrap font-body text-body-sm text-text-secondary bg-background border border-border rounded-xl p-md max-h-56 overflow-auto">{item.body}</pre>
              <div className="flex flex-wrap gap-sm"><Btn kind="secondary" onClick={()=>approveContent(item)}>Approve</Btn><Btn kind="secondary" onClick={()=>addToQueue(item)}>Add to queue</Btn><button type="button" onClick={()=>deleteContent(item.id)} className="font-label text-label-md text-text-secondary hover:text-badge-new">Delete</button></div>
            </div>))}
            {content.length===0 && <div className="rounded-2xl border border-dashed border-border/80 bg-surface/30 p-xl font-body text-body-sm text-text-secondary">No content drafts yet.</div>}
          </div>
        </div>
      )}

      {tab==='Queue' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-lg">
          <form onSubmit={createQueue} className="xl:col-span-4 rounded-2xl border border-border bg-surface p-lg space-y-md">
            <h3 className="font-display text-headline-sm text-on-surface">Add queue item</h3>
            <Field label="Content ID (optional)"><Input value={qForm.content_id} onChange={e=>setQForm({...qForm,content_id:e.target.value})} /></Field>
            <Field label="Platform name"><Input value={qForm.platform_name} onChange={e=>setQForm({...qForm,platform_name:e.target.value})} /></Field>
            <Field label="Campaign"><Input value={qForm.campaign_name} onChange={e=>setQForm({...qForm,campaign_name:e.target.value})} /></Field>
            <Field label="Published URL"><Input value={qForm.published_url} onChange={e=>setQForm({...qForm,published_url:e.target.value})} placeholder="https://..." /></Field>
            <Field label="Result notes"><Textarea rows={4} value={qForm.result_notes} onChange={e=>setQForm({...qForm,result_notes:e.target.value})} /></Field>
            <Btn type="submit">Save queue item</Btn>
          </form>
          <div className="xl:col-span-8 rounded-2xl border border-border bg-surface overflow-hidden">
            <div className="p-md border-b border-border"><h3 className="font-display text-headline-sm text-on-surface">Distribution queue</h3></div>
            <div className="divide-y divide-border/60">
              {queue.map(item=>(<div key={item.id} className="p-md flex flex-col md:flex-row md:items-start justify-between gap-md">
                <div><p className="font-label text-label-md text-on-surface">{item.campaign_name || item.content_title || 'Queue item'} <span className="text-text-secondary">· {item.platform_name||'No platform'}</span></p><p className="font-mono text-mono-xs text-text-secondary mt-1">{item.channel||'manual'} · {item.status}</p>{item.published_url && <a href={item.published_url} target="_blank" rel="noreferrer" className="font-body text-body-sm text-primary hover:underline break-all">{item.published_url}</a>}</div>
                <div className="flex gap-sm flex-wrap"><Btn kind="secondary" onClick={()=>updateQueueStatus(item,'approved')}>Approve</Btn><Btn kind="secondary" onClick={()=>updateQueueStatus(item,'published')}>Mark published</Btn></div>
              </div>))}
              {queue.length===0 && <div className="p-lg font-body text-body-sm text-text-secondary">No queue items yet.</div>}
            </div>
          </div>
        </div>
      )}

      {tab==='SEO' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-lg">
          <form onSubmit={createSeo} className="xl:col-span-4 rounded-2xl border border-border bg-surface p-lg space-y-md">
            <h3 className="font-display text-headline-sm text-on-surface">Add SEO opportunity</h3>
            <Field label="Keyword"><Input value={sForm.keyword} onChange={e=>setSForm({...sForm,keyword:e.target.value})} required /></Field>
            <div className="grid grid-cols-2 gap-sm">
              <Field label="Intent"><Input value={sForm.intent} onChange={e=>setSForm({...sForm,intent:e.target.value})} /></Field>
              <Field label="Difficulty"><select value={sForm.difficulty} onChange={e=>setSForm({...sForm,difficulty:e.target.value})} className="w-full h-10 px-3 rounded-xl bg-background border border-border text-on-surface"><option>low</option><option>medium</option><option>high</option></select></Field>
            </div>
            <Field label="Opportunity score"><Input type="number" value={sForm.opportunity_score} onChange={e=>setSForm({...sForm,opportunity_score:e.target.value})} /></Field>
            <Field label="Target page"><Input value={sForm.target_page} onChange={e=>setSForm({...sForm,target_page:e.target.value})} /></Field>
            <Field label="Recommended action"><Textarea rows={4} value={sForm.recommended_action} onChange={e=>setSForm({...sForm,recommended_action:e.target.value})} /></Field>
            <Btn type="submit">Save SEO item</Btn>
          </form>
          <div className="xl:col-span-8 rounded-2xl border border-border bg-surface overflow-hidden">
            <div className="p-md border-b border-border"><h3 className="font-display text-headline-sm text-on-surface">SEO opportunities</h3></div>
            <div className="divide-y divide-border/60">
              {seo.map(item=>(<div key={item.id} className="p-md"><div className="flex items-start justify-between gap-md"><div><p className="font-label text-label-md text-on-surface">{item.keyword}</p><p className="font-mono text-mono-xs text-text-secondary mt-1">{item.intent} · {item.difficulty} · score {item.opportunity_score} · {item.target_page || 'no target'}</p></div><span className="font-mono text-mono-xs text-text-secondary">{item.status}</span></div>{item.recommended_action && <p className="font-body text-body-sm text-text-secondary mt-2">{item.recommended_action}</p>}</div>))}
              {seo.length===0 && <div className="p-lg font-body text-body-sm text-text-secondary">No SEO opportunities yet.</div>}
            </div>
          </div>
        </div>
      )}

      {tab==='Analytics' && (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-lg">
          <div className="rounded-2xl border border-border bg-surface p-lg"><h3 className="font-display text-headline-sm text-on-surface mb-md">Top sources (30 days)</h3><div className="space-y-2">{analytics.bySource?.map((r,i)=>(<div key={i} className="flex items-center justify-between gap-md font-body text-body-sm"><span className="text-text-secondary">{r.source||'(direct/unknown)'}</span><span className="text-on-surface font-mono text-mono-xs">{r.count}</span></div>))}{(!analytics.bySource||analytics.bySource.length===0) && <p className="font-body text-body-sm text-text-secondary">No marketing events yet.</p>}</div></div>
          <div className="rounded-2xl border border-border bg-surface p-lg"><h3 className="font-display text-headline-sm text-on-surface mb-md">Top landing pages (30 days)</h3><div className="space-y-2">{analytics.byLanding?.map((r,i)=>(<div key={i} className="flex items-center justify-between gap-md font-body text-body-sm"><span className="text-text-secondary truncate">{r.landing_page||'(none)'}</span><span className="text-on-surface font-mono text-mono-xs">{r.count}</span></div>))}{(!analytics.byLanding||analytics.byLanding.length===0) && <p className="font-body text-body-sm text-text-secondary">No landing page data yet.</p>}</div></div>
          <div className="rounded-2xl border border-border bg-surface p-lg xl:col-span-2"><h3 className="font-display text-headline-sm text-on-surface mb-md">Events by day</h3><div className="space-y-2">{analytics.byDay?.map((r,i)=>(<div key={i} className="flex items-center justify-between gap-md font-body text-body-sm"><span className="text-text-secondary">{String(r.day).slice(0,10)}</span><span className="text-on-surface font-mono text-mono-xs">{r.count}</span></div>))}{(!analytics.byDay||analytics.byDay.length===0) && <p className="font-body text-body-sm text-text-secondary">No daily data yet.</p>}</div></div>
        </div>
      )}
    </div>
  );
}
