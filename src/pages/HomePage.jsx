import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Compass, Globe, Search, Bookmark, ChevronDown, Radio } from 'lucide-react';
import { resourceLogo, resourcePreview } from '../utils/image';
import Spinner from '../components/common/Spinner';
import SEO from '../components/SEO';
const faqs = [
  { question: 'Is WebAtlas free to use?', answer: 'Yes. Browsing, searching, and saving resources on WebAtlas is free.' },
  { question: 'How are resources selected?', answer: 'Resources are reviewed for usefulness, quality, and relevance before being listed.' },
  { question: 'Can I submit a resource?', answer: 'Yes. Use the Submit page to suggest a resource. Submissions are reviewed before publishing.' },
  { question: 'How often is the directory updated?', answer: 'New resources and collections are added regularly as they are reviewed.' },
];
import { useData } from '../context/DataContext';
import ResourceCard from '../components/resources/ResourceCard';
import { useSaved } from '../context/SavedContext';
import { api } from '../utils/api';

function Avatar({ name, src, className = 'w-6 h-6' }) {
  const initials = name.split(' ').map((p) => p[0]).slice(0, 2).join('');
  if (src) {
    return <img src={src} alt="" className={`${className} rounded-full object-cover`} loading="lazy" />;
  }
  return (
    <div className={`${className} rounded-full bg-surface-elevated border border-border flex items-center justify-center text-[9px] font-label text-text-secondary shrink-0`} aria-hidden="true">
      {initials}
    </div>
  );
}

export default function HomePage() {
  const { resources, collections, loading, error } = useData();
  const communities = resources.filter((r) => r.category === 'communities-forums' || r.categoryLabel === 'Communities & Forums' || r.category_id === 'communities-forums');
  const testimonials = [
  { name: 'Aarav Mehta', role: 'Indie Builder', avatar: '/images/avatars/avatar-1.png', quote: 'WebAtlas feels like the old internet in the best way. I keep finding tools I would never see on social feeds.', resource: 'Developer Tools' },
  { name: 'Sara Lin', role: 'Product Designer', avatar: '/images/avatars/avatar-2.png', quote: 'The collections are genuinely useful. Clean picks, no spam, and the descriptions actually help me decide what to open.', resource: 'Design & UI' },
  { name: 'Rohan Patel', role: 'Student & Maker', avatar: '/images/avatars/avatar-3.png', quote: 'I use it to discover learning resources and communities. It saves me hours of random searching.', resource: 'Learning & Courses' },
];
  const getTrendingResources = () => {
    const featured = resources.filter((r) => r.featured);
    return (featured.length ? featured : resources).slice(0, 8);
  };
  const getRecentlyAdded = () => [...resources].sort((a,b)=> (b.date||'').localeCompare(a.date||'')).slice(0, 8);
  const getHiddenDiscoveries = () => resources.filter((r) => !r.featured).slice(0, 6);
  const [trendingFilter, setTrendingFilter] = useState('all');
  const [openFaq, setOpenFaq] = useState(0);
  const { isSaved, toggleSaved } = useSaved();
  const [recentBlogs, setRecentBlogs] = useState([]);

  useEffect(() => {
    let alive = true;
    api('/api/blog?limit=3')
      .then((d) => { if (alive) setRecentBlogs(Array.isArray(d.items) ? d.items : []); })
      .catch(() => { if (alive) setRecentBlogs([]); });
    return () => { alive = false; };
  }, []);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal'));
    let lastY = window.scrollY;
    let scrollDir = 'down';
    const onScrollDir = () => {
      const y = window.scrollY;
      scrollDir = y < lastY ? 'up' : 'down';
      lastY = y;
    };
    window.addEventListener('scroll', onScrollDir, { passive: true });

    els.forEach((el) => el.classList.add('will-animate'));

    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.toggle('from-up', scrollDir === 'up');
          entry.target.classList.add('is-visible');
        } else {
          entry.target.classList.remove('is-visible');
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    els.forEach((el) => obs.observe(el));

    requestAnimationFrame(() => {
      els.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.92 && r.bottom > 0) el.classList.add('is-visible');
      });
    });

    const floatEls = Array.from(document.querySelectorAll('.scroll-float'));
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const vh = window.innerHeight || 1;
        floatEls.forEach((el) => {
          const r = el.getBoundingClientRect();
          const center = r.top + r.height / 2;
          const dist = (center - vh / 2) / (vh / 2);
          const clamp = Math.max(-1, Math.min(1, dist));
          const move = clamp * -12;
          const scale = 1 - Math.min(Math.abs(clamp) * 0.025, 0.025);
          el.style.transform = `translate3d(0, ${move}px, 0) scale(${scale})`;
        });
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();

    return () => {
      obs.disconnect();
      window.removeEventListener('scroll', onScrollDir);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const filteredTrending = useMemo(() => {
    const base = getTrendingResources();
  const noResources = !loading && resources.length === 0;
    if (trendingFilter === 'all') return base.slice(0, 6);
    const filtered = base.filter((r) => r.category === trendingFilter);
    if (filtered.length > 0) return filtered.slice(0, 6);
    // fallback to full catalog for categories not in trending set
    const all = getRecentlyAdded().concat(getHiddenDiscoveries(), base);
    const seen = new Set();
    return all.filter((r) => {
      if (seen.has(r.id) || r.category !== trendingFilter) return false;
      seen.add(r.id); return true;
    }).slice(0, 6);
  }, [trendingFilter, resources, loading]);

  const recent = getRecentlyAdded();
  const hidden = getHiddenDiscoveries();



  return (
    <main className="bg-surface">
      <SEO
        title="Discover Useful Websites & Free Tools"
        description="Discover useful websites, free online tools, AI resources, digital communities, and hidden corners of the internet worth knowing."
        path="/"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'WebAtlas',
          url: 'https://webatlas.top/',
          description: 'A curated directory of useful websites, free tools, and digital resources.',
          potentialAction: {
            '@type': 'SearchAction',
            target: 'https://webatlas.top/search?q={search_term_string}',
            'query-input': 'required name=search_term_string',
          },
        }}
      />
      {/* Hero */}
      <section className="relative overflow-hidden border-t border-b border-border rounded-t-3xl bg-black">
        {/* Animated Background Grid (Stitch) */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden z-0 select-none" aria-hidden="true">
          <div className="flex flex-col gap-md pt-md opacity-40">
            <div className="animate-grid-left flex w-max gap-md">
              {[...Array(2)].map((_, set) => (
                <div key={set} className="flex gap-md">
                  <div className="w-56 h-32 rounded-lg border border-border bg-surface p-sm flex flex-col justify-between shrink-0">
                    <div className="flex items-center justify-between border-b border-border/70 pb-1"><div className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-border"></span><span className="w-1.5 h-1.5 rounded-full bg-border"></span></div><span className="font-mono text-mono-xs text-text-secondary">excalidraw.com</span></div>
                    <div className="flex-1 flex items-center justify-center gap-sm py-xs"><span className="w-8 h-6 rounded-sm border border-primary/50 border-dashed"></span><span className="w-5 h-px bg-primary/40"></span><span className="w-6 h-6 rounded-full border border-border"></span></div>
                    <div className="flex items-center justify-between"><span className="h-1.5 w-16 rounded-full bg-border"></span><span className="h-1.5 w-6 rounded-full bg-primary/40"></span></div>
                  </div>
                  <div className="w-56 h-32 rounded-lg border border-border bg-surface p-sm flex flex-col justify-between shrink-0">
                    <div className="flex items-center justify-between border-b border-border/70 pb-1"><div className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-border"></span><span className="w-1.5 h-1.5 rounded-full bg-border"></span></div><span className="font-mono text-mono-xs text-text-secondary">search.marginalia.nu</span></div>
                    <div className="space-y-1.5 py-xs"><div className="h-3 rounded-sm bg-background border border-border/80 w-full"></div><div className="h-1.5 rounded-full bg-primary/40 w-3/4"></div><div className="h-1.5 rounded-full bg-border w-5/6"></div></div>
                    <div className="h-1.5 w-12 rounded-full bg-border"></div>
                  </div>
                  <div className="w-56 h-32 rounded-lg border border-border bg-surface p-sm flex flex-col justify-between shrink-0">
                    <div className="flex items-center justify-between border-b border-border/70 pb-1"><div className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-border"></span><span className="w-1.5 h-1.5 rounded-full bg-border"></span></div><span className="font-mono text-mono-xs text-text-secondary">radio.garden</span></div>
                    <div className="flex-1 flex items-center justify-center"><span className="w-10 h-10 rounded-full border border-primary/50 flex items-center justify-center"><span className="w-2 h-2 rounded-full bg-primary/70"></span></span></div>
                    <div className="flex items-center justify-between"><span className="h-1.5 w-14 rounded-full bg-border"></span><span className="h-1.5 w-8 rounded-full bg-primary/40"></span></div>
                  </div>
                  <div className="w-56 h-32 rounded-lg border border-border bg-surface p-sm flex flex-col justify-between shrink-0">
                    <div className="flex items-center justify-between border-b border-border/70 pb-1"><div className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-border"></span><span className="w-1.5 h-1.5 rounded-full bg-border"></span></div><span className="font-mono text-mono-xs text-text-secondary">squoosh.app</span></div>
                    <div className="flex-1 grid grid-cols-2 gap-1.5 py-xs"><div className="rounded-sm bg-background border border-border/70"></div><div className="rounded-sm bg-accent-surface/50 border border-primary/30"></div></div>
                    <div className="h-1.5 w-20 rounded-full bg-border"></div>
                  </div>
                  <div className="w-56 h-32 rounded-lg border border-border bg-surface p-sm flex flex-col justify-between shrink-0">
                    <div className="flex items-center justify-between border-b border-border/70 pb-1"><div className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-border"></span><span className="w-1.5 h-1.5 rounded-full bg-border"></span></div><span className="font-mono text-mono-xs text-text-secondary">fontshare.com</span></div>
                    <div className="flex-1 flex items-center justify-between px-xs"><span className="font-display text-lg text-on-surface/50">Aa</span><div className="space-y-1 w-24"><div className="h-1.5 rounded-full bg-border w-full"></div><div className="h-1.5 rounded-full bg-primary/40 w-2/3"></div></div></div>
                    <div className="h-1.5 w-14 rounded-full bg-border"></div>
                  </div>
                  <div className="w-56 h-32 rounded-lg border border-border bg-surface p-sm flex flex-col justify-between shrink-0">
                    <div className="flex items-center justify-between border-b border-border/70 pb-1"><div className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-border"></span><span className="w-1.5 h-1.5 rounded-full bg-border"></span></div><span className="font-mono text-mono-xs text-text-secondary">realtimecolors.com</span></div>
                    <div className="flex-1 flex items-center gap-1.5 py-xs"><span className="flex-1 h-8 rounded-sm bg-background border border-border"></span><span className="flex-1 h-8 rounded-sm bg-primary/30 border border-primary/40"></span><span className="flex-1 h-8 rounded-sm bg-surface-elevated border border-border"></span></div>
                    <div className="h-1.5 w-16 rounded-full bg-border"></div>
                  </div>
                </div>
              ))}
            </div>
            <div className="animate-grid-right flex w-max gap-md">
              {[...Array(2)].map((_, set) => (
                <div key={set} className="flex gap-md">
                  {[
                    { name: 'photopea.com', body: 'photo' },
                    { name: 'cyberchef.org', body: 'code' },
                    { name: 'tldraw.com', body: 'draw' },
                    { name: 'standardebooks.org', body: 'book' },
                    { name: '100r.co', body: 'log' },
                    { name: 'localsend.org', body: 'send' },
                  ].map((card) => (
                    <div key={card.name + set} className="w-56 h-32 rounded-lg border border-border bg-surface p-sm flex flex-col justify-between shrink-0">
                      <div className="flex items-center justify-between border-b border-border/70 pb-1"><div className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-border"></span><span className="w-1.5 h-1.5 rounded-full bg-border"></span></div><span className="font-mono text-mono-xs text-text-secondary">{card.name}</span></div>
                      {card.body === 'photo' && <div className="flex-1 grid grid-cols-3 gap-1 py-xs"><div className="rounded-sm bg-background border border-border/70 col-span-2"></div><div className="rounded-sm bg-primary/10 border border-primary/20"></div></div>}
                      {card.body === 'code' && <div className="flex-1 py-xs space-y-1"><div className="h-1.5 rounded-full bg-primary/30 w-2/3"></div><div className="h-1.5 rounded-full bg-border w-full"></div><div className="h-1.5 rounded-full bg-border w-4/5"></div><div className="h-1.5 rounded-full bg-primary/20 w-1/2"></div></div>}
                      {card.body === 'draw' && <div className="flex-1 flex items-center justify-center gap-sm py-xs"><span className="w-10 h-7 rounded-sm border border-border rotate-[-6deg]"></span><span className="w-7 h-7 rounded-full border border-primary/40"></span></div>}
                      {card.body === 'book' && <div className="flex-1 flex items-center gap-sm py-xs px-xs"><span className="w-8 h-10 rounded-sm bg-background border border-border"></span><div className="space-y-1 flex-1"><div className="h-1.5 rounded-full bg-border w-full"></div><div className="h-1.5 rounded-full bg-border w-3/4"></div><div className="h-1.5 rounded-full bg-primary/30 w-1/2"></div></div></div>}
                      {card.body === 'log' && <div className="flex-1 py-xs space-y-1.5"><div className="flex items-center gap-1"><span className="w-1 h-1 rounded-full bg-primary/60"></span><span className="h-1.5 rounded-full bg-border w-3/4"></span></div><div className="flex items-center gap-1"><span className="w-1 h-1 rounded-full bg-primary/60"></span><span className="h-1.5 rounded-full bg-border w-2/3"></span></div><div className="flex items-center gap-1"><span className="w-1 h-1 rounded-full bg-primary/60"></span><span className="h-1.5 rounded-full bg-border w-4/5"></span></div></div>}
                      {card.body === 'send' && <div className="flex-1 flex items-center justify-center gap-sm py-xs"><span className="w-8 h-8 rounded-lg border border-border bg-background"></span><span className="w-6 h-px bg-primary/50"></span><span className="w-8 h-8 rounded-lg border border-primary/30 bg-accent-surface/40"></span></div>}
                      <div className="h-1.5 w-14 rounded-full bg-border"></div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <div className="animate-grid-left flex w-max gap-md" style={{ animationDuration: '52s' }}>
              {[...Array(2)].map((_, set) => (
                <div key={set} className="flex gap-md">
                  {[
                    { name: 'discover.tools', body: 'window' },
                    { name: 'learn.dev', body: 'map' },
                    { name: 'collect.media', body: 'arena' },
                    { name: 'build.app', body: 'val' },
                    { name: 'indie.web', body: 'indie' },
                    { name: 'community.hub', body: 'lob' },
                  ].map((card) => (
                    <div key={card.name + set} className="w-56 h-32 rounded-lg border border-border bg-surface p-sm flex flex-col justify-between shrink-0">
                      <div className="flex items-center justify-between border-b border-border/70 pb-1"><div className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-border"></span><span className="w-1.5 h-1.5 rounded-full bg-border"></span></div><span className="font-mono text-mono-xs text-text-secondary">{card.name}</span></div>
                      {card.body === 'window' && <div className="flex-1 py-xs"><div className="h-full rounded-sm bg-background border border-border/70 flex items-end p-1"><span className="h-2 w-8 rounded-full bg-primary/30"></span></div></div>}
                      {card.body === 'map' && <div className="flex-1 flex items-center justify-center gap-1 py-xs"><span className="w-5 h-5 rounded border border-border"></span><span className="w-3 h-px bg-border"></span><span className="w-5 h-5 rounded border border-primary/40 bg-accent-surface/30"></span><span className="w-3 h-px bg-border"></span><span className="w-5 h-5 rounded border border-border"></span></div>}
                      {card.body === 'arena' && <div className="flex-1 grid grid-cols-3 gap-1 py-xs"><div className="rounded-sm bg-background border border-border/70"></div><div className="rounded-sm bg-background border border-border/70"></div><div className="rounded-sm bg-primary/10 border border-primary/20"></div></div>}
                      {card.body === 'val' && <div className="flex-1 py-xs space-y-1 font-mono"><div className="h-1.5 rounded-full bg-primary/30 w-1/2"></div><div className="h-1.5 rounded-full bg-border w-5/6"></div><div className="h-1.5 rounded-full bg-border w-2/3"></div></div>}
                      {card.body === 'indie' && <div className="flex-1 flex items-center justify-center py-xs"><span className="font-display text-lg text-on-surface/40 tracking-tight">Indie</span></div>}
                      {card.body === 'lob' && <div className="flex-1 py-xs space-y-1.5"><div className="h-1.5 rounded-full bg-border w-full"></div><div className="h-1.5 rounded-full bg-border w-4/5"></div><div className="h-1.5 rounded-full bg-primary/25 w-2/3"></div></div>}
                      <div className="h-1.5 w-14 rounded-full bg-border"></div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Fade overlay (Stitch) - behind content, in front of grid */}
        <div className="pointer-events-none absolute inset-0 z-[1]" aria-hidden="true" style={{background: 'radial-gradient(ellipse 56% 52% at 50% 34%, rgba(0, 0, 0, 0.98) 0%, rgba(0, 0, 0, 0.93) 46%, rgba(0, 0, 0, 0.52) 76%, rgba(0, 0, 0, 0.94) 100%), linear-gradient(to bottom, #000000 0%, transparent 14%, transparent 72%, #000000 100%), linear-gradient(to right, #000000 0%, transparent 12%, transparent 88%, #000000 100%)'}}></div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-md sm:px-lg lg:px-xl pt-xl sm:pt-2xl lg:pt-[56px] pb-0">
          <div className="max-w-5xl mx-auto text-center flex flex-col items-center gap-lg">
            <Link
              to="/lists"
              className="animate-hero-1 inline-flex items-center gap-sm sm:gap-md border border-border bg-surface/70 hover:border-text-muted rounded-full pl-1.5 pr-md py-1.5 transition-colors duration-[150ms]"
            >
              <span className="flex items-center -space-x-2 shrink-0" aria-hidden="true">
                <img src="/images/avatars/avatar-1.png" alt="" className="w-6 h-6 rounded-full object-cover ring-2 ring-surface border border-border/40" loading="lazy" />
                <img src="/images/avatars/avatar-2.png" alt="" className="w-6 h-6 rounded-full object-cover ring-2 ring-surface border border-border/40" loading="lazy" />
                <img src="/images/avatars/avatar-3.png" alt="" className="w-6 h-6 rounded-full object-cover ring-2 ring-surface border border-border/40" loading="lazy" />
              </span>
              <span className="font-mono text-[11px] sm:text-mono-xs text-text-secondary uppercase tracking-wider whitespace-nowrap">
                The internet, better discovered
              </span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0 text-primary" strokeWidth={1.5} aria-hidden="true" />
            </Link>

            <h1 className="animate-hero-2 font-display text-[30px] leading-[34px] tracking-[-0.8px] sm:text-[48px] sm:leading-[52px] sm:tracking-[-1.2px] lg:text-display-xl text-on-background text-balance max-w-4xl">
              The internet{' '}
              <span className="hidden sm:inline-flex items-center align-middle mx-1 -translate-y-0.5 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-full overflow-hidden border border-border bg-black shadow-lg" aria-hidden="true">
                <img src="/images/earth.png" alt="" className="w-full h-full object-cover" />
              </span>{' '}
              is<br className="hidden sm:inline" /> bigger than you think.
            </h1>

            <p className="animate-hero-3 font-body text-body-md sm:text-[17px] sm:leading-[28px] text-text-secondary max-w-[540px] mx-auto text-balance">
              Discover useful websites, free tools, AI resources, and digital communities. Hidden corners of the internet, worth knowing.
            </p>

            <div className="animate-hero-4 flex flex-col sm:flex-row items-center justify-center gap-sm sm:gap-md pt-xs w-full sm:w-auto">
              <Link
                to="/lists"
                className="group inline-flex w-full sm:w-auto items-center justify-center gap-md bg-primary text-on-primary hover:bg-primary-hover pl-lg pr-2 py-2.5 rounded-full font-label text-label-lg shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_2px_10px_rgba(0,0,0,0.5)] transition-all duration-[150ms]"
              >
                <span className="whitespace-nowrap">Explore the Internet</span>
                <span className="w-8 h-8 rounded-full bg-on-primary text-primary flex items-center justify-center shrink-0 transition-transform duration-[150ms] group-hover:translate-x-0.5">
                  <ArrowRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                </span>
              </Link>
              <Link
                to="/daily"
                className="group inline-flex w-full sm:w-auto items-center justify-center gap-sm bg-surface/90 text-on-surface-elevated border border-border hover:border-text-muted hover:bg-surface-elevated px-lg py-3 rounded-full font-label text-label-lg shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-[150ms]"
              >
                <Compass className="w-4 h-4 text-primary shrink-0 transition-transform duration-[150ms] group-hover:rotate-45" strokeWidth={1.75} aria-hidden="true" />
                <span className="whitespace-nowrap">Discover Something New</span>
              </Link>
            </div>
          </div>


          {/* Stepped terrace visual */}
          <div className="relative z-10 mt-xl lg:mt-2xl select-none">
            <svg className="pointer-events-none hidden lg:block absolute inset-x-0 bottom-0 w-full h-[310px] z-0" viewBox="0 0 1200 310" preserveAspectRatio="none" fill="none" aria-hidden="true">
              <g stroke="rgba(245, 247, 243, 0.24)" strokeWidth="1" strokeDasharray="3 3">
                <line x1="0" y1="22" x2="318" y2="22" vectorEffect="non-scaling-stroke"></line>
                <line x1="300" y1="8" x2="300" y2="115" vectorEffect="non-scaling-stroke"></line>
                <line x1="282" y1="98" x2="518" y2="98" vectorEffect="non-scaling-stroke"></line>
                <line x1="500" y1="82" x2="500" y2="175" vectorEffect="non-scaling-stroke"></line>
                <line x1="482" y1="160" x2="718" y2="160" vectorEffect="non-scaling-stroke"></line>
                <line x1="700" y1="82" x2="700" y2="175" vectorEffect="non-scaling-stroke"></line>
                <line x1="682" y1="98" x2="918" y2="98" vectorEffect="non-scaling-stroke"></line>
                <line x1="900" y1="8" x2="900" y2="115" vectorEffect="non-scaling-stroke"></line>
                <line x1="882" y1="22" x2="1200" y2="22" vectorEffect="non-scaling-stroke"></line>
              </g>
            </svg>

            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-md lg:gap-sm items-end">
              {/* 1. Far-Left Tall Step: Editorial Feature + Globe */}
              <div className="animate-preview-1 relative lg:col-span-3 rounded-t-xl border border-b-0 border-border shadow-2xl overflow-hidden lg:min-h-[285px] flex flex-col justify-between bg-surface" style={{ backgroundImage: 'linear-gradient(165deg, rgba(27, 38, 23, 0.55) 0%, rgba(16, 19, 16, 0.96) 55%, rgba(8, 10, 9, 1) 100%)' }}>
                <div className="relative z-10 p-md lg:p-lg space-y-xs">
                  <h2 className="font-display text-headline-md text-on-background tracking-tight">The good parts of the internet.</h2>
                  <p className="font-body text-body-sm text-text-secondary leading-relaxed">Quiet tools, thoughtful blogs, and useful websites you rarely find in a feed.</p>
                </div>
                <div className="relative z-10 h-28 sm:h-32 overflow-hidden flex items-end justify-end pr-md">
                  <img src="/images/earth.png" alt="" className="w-36 h-36 rounded-full object-cover translate-y-10 scale-110 mix-blend-screen" loading="lazy" />
                </div>
              </div>

              {/* 2. Inner-Left Mid Step: Clean Editorial Quote */}
              <div className="animate-preview-2 relative lg:col-span-2 rounded-t-xl border border-b-0 border-border shadow-xl overflow-hidden lg:min-h-[210px] flex flex-col justify-between p-md bg-surface-elevated">
                <div className="relative z-10 space-y-xs">
                  <span className="font-display text-xl leading-none text-primary block" aria-hidden="true">“</span>
                  <p className="font-body text-body-sm text-on-surface-elevated leading-relaxed text-balance">Every Monday I open three tabs from here before checking email.</p>
                </div>
                <div className="relative z-10 flex items-center gap-sm pt-sm border-t border-border">
                  <img src="/images/avatars/avatar-2.png" alt="" className="w-6 h-6 rounded-full object-cover shrink-0" loading="lazy" />
                  <div className="min-w-0">
                    <p className="font-label text-label-md text-on-surface-elevated leading-tight">Maya Lin</p>
                    <p className="font-mono text-mono-xs text-text-secondary">UI Designer</p>
                  </div>
                </div>
              </div>

              {/* 3. Center-Bottom Low Step: Community Voices */}
              <div className="animate-preview-3 relative lg:col-span-2 rounded-t-xl border border-b-0 border-border shadow-xl overflow-hidden lg:min-h-[145px] flex flex-col justify-between p-md bg-surface">
                <div className="relative z-10 space-y-xs">
                  <h2 className="font-display text-headline-sm text-on-surface tracking-tight">Shared by people</h2>
                  <p className="font-body text-body-sm text-text-secondary">Designers, devs, and curious minds.</p>
                </div>
                <div className="relative z-10 flex items-center justify-between gap-sm pt-xs mt-xs border-t border-border">
                  <div className="flex items-center -space-x-2 shrink-0" aria-hidden="true">
                    <img src="/images/avatars/avatar-1.png" alt="" className="w-6 h-6 rounded-full object-cover ring-2 ring-surface" loading="lazy" />
                    <img src="/images/avatars/avatar-2.png" alt="" className="w-6 h-6 rounded-full object-cover ring-2 ring-surface" loading="lazy" />
                    <img src="/images/avatars/avatar-3.png" alt="" className="w-6 h-6 rounded-full object-cover ring-2 ring-surface" loading="lazy" />
                  </div>
                  <span className="inline-flex items-center gap-xs font-mono text-mono-xs text-primary bg-accent-surface border border-border px-sm py-0.5 rounded-full shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true"></span>
                    Daily
                  </span>
                </div>
              </div>

              {/* 4. Inner-Right Mid Step: Worth a Tab + Mini Sketch Preview */}
              <div className="animate-preview-4 relative lg:col-span-2 rounded-t-xl border border-b-0 border-border shadow-xl overflow-hidden lg:min-h-[210px] flex flex-col justify-between p-md bg-surface-elevated">
                <div className="relative z-10 space-y-xs">
                  <h2 className="font-display text-headline-sm text-on-surface-elevated tracking-tight">Worth a tab</h2>
                  <p className="font-body text-body-sm text-text-secondary">Tested and written up by hand.</p>
                </div>
                <div className="relative z-10 mt-xs bg-background border border-border rounded-lg p-sm space-y-xs">
                  <div className="h-12 rounded-sm bg-surface border border-border/70 flex items-center justify-center px-sm" aria-hidden="true">
                    <svg className="w-full h-8 text-primary/80" viewBox="0 0 120 36" fill="none">
                      <rect x="6" y="6" width="34" height="22" rx="3" stroke="currentColor" strokeWidth="1.3" strokeDasharray="3 2"></rect>
                      <path d="M44 17C54 17 58 17 68 17" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"></path>
                      <path d="M64 13L69 17L64 21" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"></path>
                      <circle cx="92" cy="17" r="11" stroke="#A3AAA3" strokeWidth="1.3"></circle>
                    </svg>
                  </div>
                  <div className="flex items-center justify-between gap-xs">
                    <span className="font-label text-label-md text-on-background truncate">Excalidraw</span>
                    <span className="font-mono text-mono-xs text-primary shrink-0">Free</span>
                  </div>
                </div>
              </div>

              {/* 5. Far-Right Tall Step: Directory Picks */}
              <div className="animate-preview-5 relative sm:col-span-2 lg:col-span-3 rounded-t-xl border border-b-0 border-border shadow-2xl overflow-hidden lg:min-h-[285px] flex flex-col justify-between p-md lg:p-lg bg-surface" style={{ backgroundImage: 'linear-gradient(195deg, rgba(27, 38, 23, 0.55) 0%, rgba(16, 19, 16, 0.96) 55%, rgba(8, 10, 9, 1) 100%)' }}>
                <div className="relative z-10 space-y-xs">
                  <h2 className="font-display text-headline-md text-on-background tracking-tight">Find what you didn’t know existed.</h2>
                  <p className="font-body text-body-sm text-text-secondary leading-relaxed">Browse free browser utilities, indie search engines, and open type foundries—without a single ad.</p>
                </div>
                <div className="relative z-10 mt-sm bg-background/90 border border-border rounded-lg p-sm space-y-xs">
                  <div className="flex items-center justify-between gap-sm">
                    <div className="flex items-center gap-sm min-w-0">
                      <span className="w-6 h-6 rounded-sm bg-accent-surface text-primary flex items-center justify-center shrink-0">
                        <Compass className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-label text-label-md text-on-background leading-tight truncate">Marginalia Search</p>
                        <p className="font-mono text-mono-xs text-primary truncate">DIY Search</p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-text-secondary shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <div className="flex items-center justify-between gap-sm border-t border-border/70 pt-sm">
                    <div className="flex items-center gap-sm min-w-0">
                      <span className="w-6 h-6 rounded-sm bg-surface-elevated border border-border text-text-secondary flex items-center justify-center shrink-0">
                        <Radio className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-label text-label-md text-on-background leading-tight truncate">New Discoveries</p>
                        <p className="font-mono text-mono-xs text-text-secondary truncate">Curated</p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-text-secondary shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  </div>
                </div>
              </div>
            </div>          </div>
        </div>
      </section>

      {/* Content sections */}
      <div className="bg-black border-b border-dashed border-border/80">
        <div className="max-w-7xl mx-auto px-md sm:px-lg lg:px-xl">
            {/* Trending (Stitch) */}
            <section id="trending" className="py-2xl lg:py-3xl bg-black border-b border-dashed border-border/80 scroll-mt-20">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-md mb-lg">
                <div>
                  <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-background tracking-tight mb-xs">
                    <span className="text-gradient-animated">Popular</span> across the internet.
                  </h2>
                  <p className="font-body text-body-md text-text-secondary">
                    Resources people are discovering right now.
                  </p>
                </div>
                <Link to="/lists" className="group inline-flex items-center gap-sm bg-surface/90 text-on-surface-elevated border border-border hover:border-text-muted hover:bg-surface-elevated pl-md pr-1.5 py-1.5 rounded-full font-label text-label-md shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-[150ms] shrink-0 self-start sm:self-auto">
                  <span>View all discoveries</span>
                  <span className="w-6 h-6 rounded-full bg-surface-elevated border border-border text-primary flex items-center justify-center shrink-0 transition-transform duration-[150ms] group-hover:translate-x-0.5">
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                  </span>
                </Link>
              </div>

              {/* Category Filter Tabs */}
              <div role="tablist" aria-label="Filter discoveries by category" className="flex flex-wrap items-center gap-xs mb-xl">
                {[
                  { label: 'All', value: 'all' },
                  { label: 'Design', value: 'design-ui' },
                  { label: 'Productivity', value: 'productivity' },
                  { label: 'Developer', value: 'developer-tools' },
                  { label: 'Communities', value: 'communities-forums' },
                  { label: 'Learning', value: 'learning-courses' },
                ].map((tab) => {
                  const active = trendingFilter === tab.value;
                  return (
                    <button
                      key={tab.value}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setTrendingFilter(tab.value)}
                      className={`px-md py-1.5 rounded-full font-label text-label-md transition-colors duration-[150ms] ${active ? 'bg-surface-elevated text-on-background border border-border shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]' : 'text-text-secondary hover:text-on-background border border-transparent hover:border-border/60'}`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* 3-Column Architectural Dashed Grid */}
              <div className="relative border border-dashed border-border/80 rounded-xl bg-black/40 overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                  {filteredTrending.slice(0, 6).map((item, idx) => {
                    const isLastColMd = (idx % 2) === 1;
                    const isLastColLg = (idx % 3) === 2;
                    const isLastRow = idx >= filteredTrending.slice(0,6).length - (filteredTrending.slice(0,6).length % 3 === 0 ? 3 : filteredTrending.slice(0,6).length % 3);
                    const img = resourcePreview(item);
                    const fallbackImg = resourceLogo(item);
                    return (
                      <div key={item.id} className={`p-md sm:p-lg border-dashed border-border/80 ${idx < filteredTrending.slice(0,6).length - 1 ? 'border-b' : ''} ${!isLastColMd ? 'md:border-r' : 'md:border-r-0'} ${!isLastColLg ? 'lg:border-r' : 'lg:border-r-0'} ${isLastRow ? 'lg:border-b-0' : ''}`}>
                        <article className="reveal card-motion stack-card scroll-float group flex flex-col h-full rounded-xl border border-border bg-surface overflow-hidden hover:border-text-muted transition-colors duration-[200ms]">
                          <Link to={`/resource/${item.id}`} className="block relative aspect-[4/3] w-full overflow-hidden bg-background">
                            <img src={img} alt={`${item.name} preview`} className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02] bg-surface-elevated" loading="lazy" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = fallbackImg; e.currentTarget.className = 'w-full h-full object-contain p-10 bg-surface-elevated'; }} />
                          </Link>
                          <div className="flex items-center justify-between gap-sm px-md py-3 bg-surface">
                            <div className="min-w-0">
                              <Link to={`/resource/${item.id}`} className="inline-flex items-center gap-xs max-w-full text-on-surface hover:text-primary transition-colors">
                                <h3 className="font-display text-headline-sm tracking-tight truncate">{item.name}</h3>
                                <ArrowUpRight className="w-3.5 h-3.5 text-text-muted group-hover:text-primary shrink-0 transition-colors" strokeWidth={1.5} aria-hidden="true" />
                              </Link>
                              <p className="font-body text-body-sm text-text-secondary truncate">{item.domain}</p>
                            </div>
                            <div className="flex items-center gap-xs shrink-0">
                              <span className="font-label text-label-md text-text-secondary bg-background border border-border px-2.5 py-0.5 rounded-full">{item.categoryLabel}</span>
                              <button type="button" aria-label={`Save ${item.name}`} onClick={() => toggleSaved(item.id)} className={`inline-flex items-center justify-center w-7 h-7 rounded-full transition-colors duration-[150ms] ${isSaved(item.id) ? 'text-primary' : 'text-text-muted hover:text-primary'}`}>
                                <Bookmark className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" fill={isSaved(item.id) ? 'currentColor' : 'none'} />
                              </button>
                            </div>
                          </div>
                        </article>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Hidden Internet Discoveries (Stitch) */}
            <section id="daily-discovery" className="py-2xl lg:py-3xl bg-black border-b border-dashed border-border/80 scroll-mt-20">
              <div className="mb-xl">
                <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface tracking-tight mb-xs">Hidden Internet Discoveries</h2>
                <p className="font-body text-body-md text-text-secondary">Independent, curious, and delightfully human corners of the web.</p>
              </div>
              <div className="relative border border-dashed border-border/80 rounded-xl bg-black/40 overflow-hidden">
                {loading ? (
                  <div className="p-xl flex items-center justify-center gap-sm"><Spinner /><p className="font-mono text-mono-xs text-text-secondary">Loading resources...</p></div>
                ) : resources.length === 0 ? (
                  <div className="p-xl"><p className="font-body text-body-md text-text-secondary">No resources available.</p></div>
                ) : (
                <div className="grid grid-cols-1 md:grid-cols-3">
                  {hidden.slice(0,3).map((item, idx) => (
                    <div key={item.id} className={`p-md sm:p-lg border-dashed border-border/80 ${idx < 2 ? 'border-b md:border-b-0 md:border-r' : ''}`}>
                      <article className="reveal card-motion stack-card scroll-float group flex flex-col h-full rounded-xl border border-border bg-background overflow-hidden hover:border-text-muted transition-colors duration-[200ms]">
                        <Link to={`/resource/${item.id}`} className="block relative aspect-[4/3] w-full overflow-hidden bg-surface">
                          <img src={resourcePreview(item)} alt={`${item.name} website screenshot`} className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]" loading="lazy" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = resourceLogo(item); e.currentTarget.className = 'w-14 h-14 rounded-xl object-contain bg-white p-2 border border-border m-auto mt-16'; }} />
                        </Link>
                        <div className="flex flex-col justify-between flex-1 p-md gap-md bg-background">
                          <div className="space-y-xs">
                            <div className="flex items-center justify-between gap-sm">
                              <Link to={`/resource/${item.id}`} className="inline-flex items-center gap-xs max-w-full text-on-background hover:text-primary transition-colors">
                                <h3 className="font-display text-headline-sm tracking-tight truncate">{item.name}</h3>
                                <ArrowUpRight className="w-3.5 h-3.5 text-text-muted group-hover:text-primary shrink-0 transition-colors" strokeWidth={1.5} aria-hidden="true" />
                              </Link>
                              <span className="font-label text-label-md text-text-secondary bg-surface border border-border px-2.5 py-0.5 rounded-full shrink-0">{item.categoryLabel || item.type}</span>
                            </div>
                            <p className="font-body text-body-sm text-text-secondary">{item.description}</p>
                          </div>
                          <div className="flex items-center justify-between pt-sm border-t border-border/60">
                            <span className="font-body text-body-sm text-text-secondary">{item.domain}</span>
                            <button type="button" aria-label={`Save ${item.name}`} onClick={() => toggleSaved(item.id)} className={`inline-flex items-center justify-center w-7 h-7 rounded-full transition-colors duration-[150ms] ${isSaved(item.id) ? 'text-primary' : 'text-text-muted hover:text-primary'}`}>
                              <Bookmark className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" fill={isSaved(item.id) ? 'currentColor' : 'none'} />
                            </button>
                          </div>
                        </div>
                      </article>
                    </div>
                  ))}
                </div>
                )}
              </div>
            </section>

            {/* Recently Added (Stitch) */}
            <section id="recent" className="py-2xl lg:py-3xl bg-black border-b border-dashed border-border/80 scroll-mt-20">
              <div className="mb-xl">
                <div className="flex items-center gap-sm mb-xs">
                  <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-background tracking-tight">Recently Added</h2>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-red-600 text-white font-label text-label-md tracking-wide uppercase shrink-0">New</span>
                </div>
                <p className="font-body text-body-md text-text-secondary">Fresh websites and tools reviewed and added to the directory.</p>
              </div>
              <div className="relative border border-dashed border-border/80 rounded-xl bg-black/40 overflow-hidden">
                {loading ? (
                  <div className="p-xl flex items-center justify-center gap-sm"><Spinner /><p className="font-mono text-mono-xs text-text-secondary">Loading resources...</p></div>
                ) : resources.length === 0 ? (
                  <div className="p-xl"><p className="font-body text-body-md text-text-secondary">No resources available.</p></div>
                ) : (
                <div className="grid grid-cols-1 md:grid-cols-2">
                  {recent.slice(0,4).map((item, idx) => (
                    <div key={item.id} className={`p-md sm:p-lg border-dashed border-border/80 ${idx < 2 ? 'border-b' : ''} ${idx % 2 === 0 ? 'md:border-r' : ''} ${idx === 2 ? 'md:border-b-0' : ''}`}>
                      <article className="reveal card-motion stack-card scroll-float group flex flex-col justify-between h-full rounded-xl border border-border bg-surface p-lg hover:border-text-muted transition-colors duration-[200ms] gap-md">
                        <div className="space-y-sm">
                          <div className="flex items-center justify-between gap-sm">
                            <Link to={`/resource/${item.id}`} className="inline-flex items-center gap-sm max-w-full text-on-surface hover:text-primary transition-colors">
                              <img src={resourceLogo(item)} alt={`${item.name} logo`} className="w-9 h-9 rounded-lg border border-border object-contain shrink-0 bg-white p-1" loading="lazy" onError={(e) => { e.currentTarget.style.display='none'; }} />
                              <span className="inline-flex items-center gap-xs min-w-0">
                                <h3 className="font-display text-headline-sm tracking-tight truncate">{item.name}</h3>
                                <ArrowUpRight className="w-3.5 h-3.5 text-text-muted group-hover:text-primary shrink-0 transition-colors" strokeWidth={1.5} aria-hidden="true" />
                              </span>
                            </Link>
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-red-600 text-white font-label text-label-md tracking-wide uppercase shrink-0">New</span>
                          </div>
                          <p className="font-body text-body-sm text-text-secondary">{item.description}</p>
                        </div>
                        <div className="flex items-center justify-between gap-sm pt-sm">
                          <span className="font-body text-body-sm text-text-secondary">{item.domain} · {item.date}</span>
                          <div className="flex items-center gap-xs shrink-0">
                            <span className="font-label text-label-md text-text-secondary bg-background border border-border px-2.5 py-0.5 rounded-full">{item.pricing}</span>
                            <button type="button" aria-label={`Save ${item.name}`} onClick={() => toggleSaved(item.id)} className={`inline-flex items-center justify-center w-7 h-7 rounded-full transition-colors duration-[150ms] ${isSaved(item.id) ? 'text-primary' : 'text-text-muted hover:text-primary'}`}>
                              <Bookmark className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" fill={isSaved(item.id) ? 'currentColor' : 'none'} />
                            </button>
                          </div>
                        </div>
                      </article>
                    </div>
                  ))}
                </div>
                )}
              </div>
            </section>

            {/* <span className="text-gradient-animated">Curated</span> Collections (Stitch) */}
            <section id="collections" className="py-2xl lg:py-3xl bg-black border-b border-dashed border-border/80 scroll-mt-20 reveal scroll-float">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-md mb-xl">
                <div>
                  <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-background tracking-tight mb-xs">
                    Curated Collections
                  </h2>
                  <p className="font-body text-body-md text-text-secondary">
                    Thematic lists assembled by editors and domain specialists.
                  </p>
                </div>
                <Link to="/lists" className="group inline-flex items-center gap-sm bg-surface/90 text-on-surface-elevated border border-border hover:border-text-muted hover:bg-surface-elevated pl-md pr-1.5 py-1.5 rounded-full font-label text-label-md shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-[150ms] shrink-0 self-start sm:self-auto">
                  <span>Browse all lists</span>
                  <span className="w-6 h-6 rounded-full bg-surface-elevated border border-border text-primary flex items-center justify-center shrink-0 transition-transform duration-[150ms] group-hover:translate-x-0.5">
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                  </span>
                </Link>
              </div>

              <div className="relative border border-dashed border-border/80 rounded-xl bg-black/40 overflow-hidden">
                {loading ? (
                  <div className="p-xl flex items-center justify-center gap-sm"><Spinner /><p className="font-mono text-mono-xs text-text-secondary">Loading collections...</p></div>
                ) : collections.length === 0 ? (
                  <div className="p-xl"><p className="font-body text-body-md text-text-secondary">No collections available.</p></div>
                ) : (
                <div className="grid grid-cols-1 md:grid-cols-2">
                  {collections.slice(0,4).map((item, idx) => (
                    <div key={item.id} className={`p-md sm:p-lg border-dashed border-border/80 ${idx < 2 ? 'border-b' : ''} ${idx % 2 === 0 ? 'md:border-r' : ''}`}>
                      <article className="reveal card-motion stack-card scroll-float group flex flex-col h-full rounded-xl border border-border bg-surface overflow-hidden hover:border-text-muted transition-colors duration-[200ms]">
                        <Link to="/collections" className="block relative aspect-[16/10] w-full overflow-hidden bg-background">
                          {item.image ? <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]" loading="lazy" onError={(e)=>{ e.currentTarget.style.display='none'; }} /> : <div className="w-full h-full bg-surface-elevated flex items-center justify-center"><span className="w-6 h-6 rounded-full border-2 border-border border-t-primary animate-spin" /></div>}
                        </Link>
                        <div className="flex flex-col justify-between flex-1 p-lg gap-md">
                          <div className="space-y-xs">
                            <div className="flex items-center justify-between gap-sm">
                              <h3 className="font-display text-headline-sm text-on-surface group-hover:text-primary transition-colors">{item.title}</h3>
                              <span className="font-label text-label-md text-text-secondary bg-background border border-border px-2.5 py-0.5 rounded-full shrink-0">{item.count ? `${item.count} resources` : ''}</span>
                            </div>
                            <p className="font-body text-body-sm text-text-secondary">{item.description}</p>
                          </div>
                          <div className="flex items-center justify-between gap-sm pt-sm">
                            <Link to="/collections" className="group/btn inline-flex items-center gap-xs bg-background text-on-surface border border-border hover:border-text-muted hover:bg-surface-elevated pl-md pr-1.5 py-1 rounded-full font-label text-label-md shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-all duration-[150ms]">
                              <span>Open Collection</span>
                              <span className="w-5 h-5 rounded-full bg-surface-elevated border border-border text-primary flex items-center justify-center shrink-0 transition-transform duration-[150ms] group-hover/btn:translate-x-0.5">
                                <ArrowRight className="w-3 h-3" strokeWidth={2} aria-hidden="true" />
                              </span>
                            </Link>
                          </div>
                        </div>
                      </article>
                    </div>
                  ))}
                </div>
                )}
              </div>
            </section>

            {/* <span className="text-gradient-animated">Popular</span> Communities (Stitch) */}
            <section id="communities" className="py-2xl lg:py-3xl bg-black border-b border-dashed border-border/80 scroll-mt-20">
              <div className="mb-xl">
                <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-background tracking-tight mb-xs">
                  Popular Communities
                </h2>
                <p className="font-body text-body-md text-text-secondary">
                  Signal-rich forums and independent networks worth bookmarking.
                </p>
              </div>

              <div className="relative border border-dashed border-border/80 rounded-xl bg-black/40 overflow-hidden">
                {loading ? (
                  <div className="p-xl flex items-center justify-center gap-sm"><Spinner /><p className="font-mono text-mono-xs text-text-secondary">Loading communities...</p></div>
                ) : communities.length === 0 ? (
                  <div className="p-xl"><p className="font-body text-body-md text-text-secondary">No communities available.</p></div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                    {communities.slice(0, 6).map((c) => (
                      <div key={c.id} className="p-md sm:p-lg border-b border-dashed border-border/80 border-r last:border-r-0">
                        <article className="flex flex-col h-full gap-md">
                          <div className="flex items-center gap-md min-w-0">
                            <img src={`https://www.google.com/s2/favicons?domain=${c.domain}&sz=128`} alt="" className="w-9 h-9 rounded-md object-cover border border-border bg-surface-elevated shrink-0" loading="lazy" />
                            <div className="min-w-0">
                              <h3 className="font-display text-headline-sm text-on-surface truncate">{c.name}</h3>
                              <p className="font-mono text-mono-xs text-text-secondary truncate">{c.domain}</p>
                            </div>
                          </div>
                          <p className="font-body text-body-sm text-text-secondary flex-1">{c.description}</p>
                          <a href={c.url} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-xs self-start font-label text-label-md text-text-secondary hover:text-primary transition-colors">
                            <span>Visit Community</span>
                            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-[150ms] group-hover:translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
                          </a>
                        </article>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>

            {/* 9F. Readers & Builders (Masonry Community Voices) — Stitch */}
            <section id="voices" className="py-2xl lg:py-3xl bg-black border-b border-dashed border-border/80">
              <div className="max-w-7xl mx-auto px-md sm:px-lg lg:px-xl">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-md mb-xl">
                  <div className="max-w-xl space-y-xs">
                    <h2 className="font-display text-headline-lg text-on-background tracking-tight text-balance">
                      Notes from readers &amp; builders
                    </h2>
                    <p className="font-body text-body-md text-text-secondary text-pretty">
                      What designers, engineers, and independent researchers say about finding tools here.
                    </p>
                  </div>
                  <Link to="/submit" className="group inline-flex items-center gap-sm bg-surface text-on-surface border border-border hover:border-text-muted hover:bg-surface-elevated pl-md pr-1.5 py-1.5 rounded-full font-label text-label-md shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-all duration-[150ms] self-start sm:self-auto shrink-0">
                    <span>Share a site</span>
                    <span className="w-6 h-6 rounded-full bg-surface-elevated border border-border text-primary flex items-center justify-center shrink-0 transition-transform duration-[150ms] group-hover:translate-x-0.5">
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                    </span>
                  </Link>
                </div>

                <div className="border border-dashed border-border/80 rounded-2xl overflow-hidden">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-stretch">
                    {/* Column 1 */}
                    <div className="flex flex-col border-b sm:border-r lg:border-b-0 border-dashed border-border/80">
                      <div className="p-md sm:p-lg border-b border-dashed border-border/80">
                        <article className="rounded-xl border border-border bg-surface p-lg hover:border-text-muted transition-colors duration-[220ms] flex flex-col gap-md">
                          <div className="flex items-center gap-sm">
                            <img src="/images/avatars/voice_pfp_1.jpg" alt="Ananya Patel" className="w-10 h-10 rounded-full object-cover border border-border shrink-0" loading="lazy" />
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-1">
                                <span className="font-label text-label-lg text-on-surface truncate">Ananya Patel</span>
                                <svg viewBox="0 0 22 22" className="w-4 h-4 shrink-0" aria-label="Verified"><path fill="#1D9BF0" d="M20.396 11c-.018-.646-.215-1.275-.57-1.816-.354-.54-.852-.972-1.438-1.246.223-.607.27-1.264.14-1.897-.131-.634-.437-1.218-.882-1.687-.47-.445-1.053-.75-1.687-.882-.633-.13-1.29-.083-1.897.14-.273-.587-.704-1.086-1.245-1.44S11.647 1.62 11 1.604c-.646.017-1.273.213-1.813.568s-.969.854-1.24 1.44c-.608-.223-1.267-.272-1.902-.14-.635.13-1.22.436-1.69.882-.445.47-.749 1.055-.878 1.688-.13.633-.08 1.29.144 1.896-.587.274-1.087.705-1.443 1.245-.356.54-.555 1.17-.574 1.817.02.647.218 1.276.574 1.817.356.54.856.972 1.443 1.245-.224.606-.274 1.263-.144 1.896.13.634.433 1.218.877 1.688.47.443 1.054.747 1.687.878.633.132 1.29.084 1.897-.136.274.586.705 1.084 1.246 1.439.54.354 1.17.551 1.816.569.647-.016 1.276-.213 1.817-.567s.972-.854 1.245-1.44c.604.239 1.266.296 1.903.164.636-.132 1.22-.447 1.68-.907.46-.46.776-1.044.908-1.681s.075-1.299-.165-1.903c.586-.274 1.084-.705 1.439-1.246.354-.54.551-1.17.569-1.816z"></path><path fill="#FFFFFF" d="M9.662 14.85l-3.429-3.428 1.293-1.302 2.072 2.072 4.4-4.794 1.347 1.246z"></path></svg>
                              </div>
                              <p className="font-mono text-mono-xs text-text-secondary truncate">@ananyap_</p>
                            </div>
                          </div>
                          <p className="font-body text-body-sm text-text-secondary text-pretty">
                            Found <span className="text-on-surface">Fontshare</span> and <span className="text-on-surface">Standard Ebooks</span> in the same afternoon. My browser bookmarks finally feel like a library instead of an algorithm.
                          </p>
                          <span className="font-mono text-mono-xs text-text-secondary bg-background border border-border px-2.5 py-0.5 rounded-full w-fit">Saved 18 resources</span>
                        </article>
                      </div>
                      <div className="p-md sm:p-lg border-b border-dashed border-border/80">
                        <article className="rounded-xl border border-border bg-surface p-lg hover:border-text-muted transition-colors duration-[220ms] flex flex-col gap-md">
                          <div className="flex items-center gap-sm">
                            <img src="/images/avatars/voice_pfp_2.jpg" alt="Omar Hassan" className="w-10 h-10 rounded-full object-cover border border-border shrink-0" loading="lazy" />
                            <div className="min-w-0 flex-1">
                              <span className="font-label text-label-lg text-on-surface truncate block">Omar Hassan</span>
                              <p className="font-mono text-mono-xs text-text-secondary truncate">@omarhassan</p>
                            </div>
                          </div>
                          <p className="font-body text-body-sm text-text-secondary text-pretty">Cleanest directory on the web right now.</p>
                          <span className="font-mono text-mono-xs text-text-secondary bg-background border border-border px-2.5 py-0.5 rounded-full w-fit">Design Systems</span>
                        </article>
                      </div>
                      <div className="p-md sm:p-lg flex-1">
                        <article className="rounded-xl border border-border bg-surface p-lg hover:border-text-muted transition-colors duration-[220ms] flex flex-col gap-md">
                          <div className="flex items-center gap-sm">
                            <img src="/images/avatars/voice_pfp_3.jpg" alt="Amara Osei" className="w-10 h-10 rounded-full object-cover border border-border shrink-0" loading="lazy" />
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-1">
                                <span className="font-label text-label-lg text-on-surface truncate">Amara Osei</span>
                                <svg viewBox="0 0 22 22" className="w-4 h-4 shrink-0" aria-label="Verified"><path fill="#1D9BF0" d="M20.396 11c-.018-.646-.215-1.275-.57-1.816-.354-.54-.852-.972-1.438-1.246.223-.607.27-1.264.14-1.897-.131-.634-.437-1.218-.882-1.687-.47-.445-1.053-.75-1.687-.882-.633-.13-1.29-.083-1.897.14-.273-.587-.704-1.086-1.245-1.44S11.647 1.62 11 1.604c-.646.017-1.273.213-1.813.568s-.969.854-1.24 1.44c-.608-.223-1.267-.272-1.902-.14-.635.13-1.22.436-1.69.882-.445.47-.749 1.055-.878 1.688-.13.633-.08 1.29.144 1.896-.587.274-1.087.705-1.443 1.245-.356.54-.555 1.17-.574 1.817.02.647.218 1.276.574 1.817.356.54.856.972 1.443 1.245-.224.606-.274 1.263-.144 1.896.13.634.433 1.218.877 1.688.47.443 1.054.747 1.687.878.633.132 1.29.084 1.897-.136.274.586.705 1.084 1.246 1.439.54.354 1.17.551 1.816.569.647-.016 1.276-.213 1.817-.567s.972-.854 1.245-1.44c.604.239 1.266.296 1.903.164.636-.132 1.22-.447 1.68-.907.46-.46.776-1.044.908-1.681s.075-1.299-.165-1.903c.586-.274 1.084-.705 1.439-1.246.354-.54.551-1.17.569-1.816z"></path><path fill="#FFFFFF" d="M9.662 14.85l-3.429-3.428 1.293-1.302 2.072 2.072 4.4-4.794 1.347 1.246z"></path></svg>
                              </div>
                              <p className="font-mono text-mono-xs text-text-secondary truncate">@amaraosei</p>
                            </div>
                          </div>
                          <p className="font-body text-body-sm text-text-secondary text-pretty">
                            Every time I start a new project I check the Zero-Tracking Utilities collection first. No paywalls, no popups, just tools that work.
                          </p>
                          <span className="font-mono text-mono-xs text-text-secondary bg-background border border-border px-2.5 py-0.5 rounded-full w-fit">Product Engineer</span>
                        </article>
                      </div>
                    </div>

                    {/* Column 2 */}
                    <div className="flex flex-col border-b lg:border-b-0 lg:border-r border-dashed border-border/80">
                      <div className="p-md sm:p-lg border-b border-dashed border-border/80">
                        <article className="rounded-xl border border-border bg-surface p-lg hover:border-text-muted transition-colors duration-[220ms] flex flex-col gap-md">
                          <div className="flex items-center gap-sm">
                            <img src="/images/avatars/voice_pfp_4.jpg" alt="Liam O'Connor" className="w-10 h-10 rounded-full object-cover border border-border shrink-0" loading="lazy" />
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-1">
                                <span className="font-label text-label-lg text-on-surface truncate">Liam O'Connor</span>
                                <svg viewBox="0 0 22 22" className="w-4 h-4 shrink-0" aria-label="Verified"><path fill="#1D9BF0" d="M20.396 11c-.018-.646-.215-1.275-.57-1.816-.354-.54-.852-.972-1.438-1.246.223-.607.27-1.264.14-1.897-.131-.634-.437-1.218-.882-1.687-.47-.445-1.053-.75-1.687-.882-.633-.13-1.29-.083-1.897.14-.273-.587-.704-1.086-1.245-1.44S11.647 1.62 11 1.604c-.646.017-1.273.213-1.813.568s-.969.854-1.24 1.44c-.608-.223-1.267-.272-1.902-.14-.635.13-1.22.436-1.69.882-.445.47-.749 1.055-.878 1.688-.13.633-.08 1.29.144 1.896-.587.274-1.087.705-1.443 1.245-.356.54-.555 1.17-.574 1.817.02.647.218 1.276.574 1.817.356.54.856.972 1.443 1.245-.224.606-.274 1.263-.144 1.896.13.634.433 1.218.877 1.688.47.443 1.054.747 1.687.878.633.132 1.29.084 1.897-.136.274.586.705 1.084 1.246 1.439.54.354 1.17.551 1.816.569.647-.016 1.276-.213 1.817-.567s.972-.854 1.245-1.44c.604.239 1.266.296 1.903.164.636-.132 1.22-.447 1.68-.907.46-.46.776-1.044.908-1.681s.075-1.299-.165-1.903c.586-.274 1.084-.705 1.439-1.246.354-.54.551-1.17.569-1.816z"></path><path fill="#FFFFFF" d="M9.662 14.85l-3.429-3.428 1.293-1.302 2.072 2.072 4.4-4.794 1.347 1.246z"></path></svg>
                              </div>
                              <p className="font-mono text-mono-xs text-text-secondary truncate">@liamoconnor</p>
                            </div>
                          </div>
                          <p className="font-body text-body-sm text-text-secondary text-pretty">
                            <span className="text-on-surface">Hundred Rabbits</span> and <span className="text-on-surface">Marginalia</span> alone made this worth bookmarking. Half the sites I actually enjoy reading came from scrolling here on a Sunday morning.
                          </p>
                          <span className="font-mono text-mono-xs text-text-secondary bg-background border border-border px-2.5 py-0.5 rounded-full w-fit">Hidden Discoveries</span>
                        </article>
                      </div>
                      <div className="p-md sm:p-lg flex-1">
                        <article className="rounded-xl border border-border bg-surface p-lg hover:border-text-muted transition-colors duration-[220ms] flex flex-col gap-md">
                          <div className="flex items-center gap-sm">
                            <img src="/images/avatars/voice_pfp_5.jpg" alt="Mila Novak" className="w-10 h-10 rounded-full object-cover border border-border shrink-0" loading="lazy" />
                            <div className="min-w-0 flex-1">
                              <span className="font-label text-label-lg text-on-surface truncate block">Mila Novak</span>
                              <p className="font-mono text-mono-xs text-text-secondary truncate">@milanovak</p>
                            </div>
                          </div>
                          <p className="font-body text-body-sm text-text-secondary text-pretty">
                            I keep WebAtlas pinned next to <span className="text-on-surface">Are.na</span>. Having real site favicons, short human notes, and zero sponsored placements makes a huge difference when researching.
                          </p>
                          <span className="font-mono text-mono-xs text-text-secondary bg-background border border-border px-2.5 py-0.5 rounded-full w-fit">Editorial Researcher</span>
                        </article>
                      </div>
                    </div>

                    {/* Column 3 */}
                    <div className="flex flex-col border-b sm:border-b-0 sm:border-r border-dashed border-border/80">
                      <div className="p-md sm:p-lg border-b border-dashed border-border/80">
                        <article className="rounded-xl border border-border bg-surface p-lg hover:border-text-muted transition-colors duration-[220ms] flex flex-col gap-md">
                          <div className="flex items-center gap-sm">
                            <img src="/images/avatars/voice_pfp_6.jpg" alt="Daniel Park" className="w-10 h-10 rounded-full object-cover border border-border shrink-0" loading="lazy" />
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-1">
                                <span className="font-label text-label-lg text-on-surface truncate">Daniel Park</span>
                                <svg viewBox="0 0 22 22" className="w-4 h-4 shrink-0" aria-label="Verified"><path fill="#1D9BF0" d="M20.396 11c-.018-.646-.215-1.275-.57-1.816-.354-.54-.852-.972-1.438-1.246.223-.607.27-1.264.14-1.897-.131-.634-.437-1.218-.882-1.687-.47-.445-1.053-.75-1.687-.882-.633-.13-1.29-.083-1.897.14-.273-.587-.704-1.086-1.245-1.44S11.647 1.62 11 1.604c-.646.017-1.273.213-1.813.568s-.969.854-1.24 1.44c-.608-.223-1.267-.272-1.902-.14-.635.13-1.22.436-1.69.882-.445.47-.749 1.055-.878 1.688-.13.633-.08 1.29.144 1.896-.587.274-1.087.705-1.443 1.245-.356.54-.555 1.17-.574 1.817.02.647.218 1.276.574 1.817.356.54.856.972 1.443 1.245-.224.606-.274 1.263-.144 1.896.13.634.433 1.218.877 1.688.47.443 1.054.747 1.687.878.633.132 1.29.084 1.897-.136.274.586.705 1.084 1.246 1.439.54.354 1.17.551 1.816.569.647-.016 1.276-.213 1.817-.567s.972-.854 1.245-1.44c.604.239 1.266.296 1.903.164.636-.132 1.22-.447 1.68-.907.46-.46.776-1.044.908-1.681s.075-1.299-.165-1.903c.586-.274 1.084-.705 1.439-1.246.354-.54.551-1.17.569-1.816z"></path><path fill="#FFFFFF" d="M9.662 14.85l-3.429-3.428 1.293-1.302 2.072 2.072 4.4-4.794 1.347 1.246z"></path></svg>
                              </div>
                              <p className="font-mono text-mono-xs text-text-secondary truncate">@dpark_ui</p>
                            </div>
                          </div>
                          <p className="font-body text-body-sm text-text-secondary text-pretty">
                            Finally a place where indie tools like <span className="text-on-surface">Val Town</span> and <span className="text-on-surface">tldraw</span> sit right next to quiet personal archives.
                          </p>
                          <span className="font-mono text-mono-xs text-text-secondary bg-background border border-border px-2.5 py-0.5 rounded-full w-fit">Software Engineer</span>
                        </article>
                      </div>
                      <div className="p-md sm:p-lg border-b border-dashed border-border/80">
                        <article className="rounded-xl border border-border bg-surface p-lg hover:border-text-muted transition-colors duration-[220ms] flex flex-col gap-md">
                          <div className="flex items-center gap-sm">
                            <img src="/images/avatars/voice_pfp_7.jpg" alt="Hannah Meyer" className="w-10 h-10 rounded-full object-cover border border-border shrink-0" loading="lazy" />
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-1">
                                <span className="font-label text-label-lg text-on-surface truncate">Hannah Meyer</span>
                                <svg viewBox="0 0 22 22" className="w-4 h-4 shrink-0" aria-label="Verified"><path fill="#1D9BF0" d="M20.396 11c-.018-.646-.215-1.275-.57-1.816-.354-.54-.852-.972-1.438-1.246.223-.607.27-1.264.14-1.897-.131-.634-.437-1.218-.882-1.687-.47-.445-1.053-.75-1.687-.882-.633-.13-1.29-.083-1.897.14-.273-.587-.704-1.086-1.245-1.44S11.647 1.62 11 1.604c-.646.017-1.273.213-1.813.568s-.969.854-1.24 1.44c-.608-.223-1.267-.272-1.902-.14-.635.13-1.22.436-1.69.882-.445.47-.749 1.055-.878 1.688-.13.633-.08 1.29.144 1.896-.587.274-1.087.705-1.443 1.245-.356.54-.555 1.17-.574 1.817.02.647.218 1.276.574 1.817.356.54.856.972 1.443 1.245-.224.606-.274 1.263-.144 1.896.13.634.433 1.218.877 1.688.47.443 1.054.747 1.687.878.633.132 1.29.084 1.897-.136.274.586.705 1.084 1.246 1.439.54.354 1.17.551 1.816.569.647-.016 1.276-.213 1.817-.567s.972-.854 1.245-1.44c.604.239 1.266.296 1.903.164.636-.132 1.22-.447 1.68-.907.46-.46.776-1.044.908-1.681s.075-1.299-.165-1.903c.586-.274 1.084-.705 1.439-1.246.354-.54.551-1.17.569-1.816z"></path><path fill="#FFFFFF" d="M9.662 14.85l-3.429-3.428 1.293-1.302 2.072 2.072 4.4-4.794 1.347 1.246z"></path></svg>
                              </div>
                              <p className="font-mono text-mono-xs text-text-secondary truncate">@hmeyer</p>
                            </div>
                          </div>
                          <p className="font-body text-body-sm text-text-secondary text-pretty">
                            Sent the <span className="text-on-surface">Quiet Writing Spaces</span> collection to our whole studio. Three of us switched our daily notes setup the same week because everything listed is actually usable.
                          </p>
                          <span className="font-mono text-mono-xs text-text-secondary bg-background border border-border px-2.5 py-0.5 rounded-full w-fit">Type &amp; Print</span>
                        </article>
                      </div>
                      <div className="p-md sm:p-lg flex-1">
                        <article className="rounded-xl border border-border bg-surface p-lg hover:border-text-muted transition-colors duration-[220ms] flex flex-col gap-md">
                          <div className="flex items-center gap-sm">
                            <img src="/images/avatars/voice_pfp_8.jpg" alt="Mateo Silva" className="w-10 h-10 rounded-full object-cover border border-border shrink-0" loading="lazy" />
                            <div className="min-w-0 flex-1">
                              <span className="font-label text-label-lg text-on-surface truncate block">Mateo Silva</span>
                              <p className="font-mono text-mono-xs text-text-secondary truncate">@mateosilva</p>
                            </div>
                          </div>
                          <p className="font-body text-body-sm text-text-secondary text-pretty">
                            No tracking, no SEO listicles, just good taste.
                          </p>
                          <span className="font-mono text-mono-xs text-text-secondary bg-background border border-border px-2.5 py-0.5 rounded-full w-fit">IndieWeb</span>
                        </article>
                      </div>
                    </div>

                    {/* Column 4 */}
                    <div className="flex flex-col">
                      <div className="p-md sm:p-lg border-b border-dashed border-border/80">
                        <article className="rounded-xl border border-border bg-surface p-lg hover:border-text-muted transition-colors duration-[220ms] flex flex-col gap-md">
                          <div className="flex items-center gap-sm">
                            <img src="/images/avatars/voice_pfp_9.jpg" alt="Rachel Kim" className="w-10 h-10 rounded-full object-cover border border-border shrink-0" loading="lazy" />
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-1">
                                <span className="font-label text-label-lg text-on-surface truncate">Rachel Kim</span>
                                <svg viewBox="0 0 22 22" className="w-4 h-4 shrink-0" aria-label="Verified"><path fill="#1D9BF0" d="M20.396 11c-.018-.646-.215-1.275-.57-1.816-.354-.54-.852-.972-1.438-1.246.223-.607.27-1.264.14-1.897-.131-.634-.437-1.218-.882-1.687-.47-.445-1.053-.75-1.687-.882-.633-.13-1.29-.083-1.897.14-.273-.587-.704-1.086-1.245-1.44S11.647 1.62 11 1.604c-.646.017-1.273.213-1.813.568s-.969.854-1.24 1.44c-.608-.223-1.267-.272-1.902-.14-.635.13-1.22.436-1.69.882-.445.47-.749 1.055-.878 1.688-.13.633-.08 1.29.144 1.896-.587.274-1.087.705-1.443 1.245-.356.54-.555 1.17-.574 1.817.02.647.218 1.276.574 1.817.356.54.856.972 1.443 1.245-.224.606-.274 1.263-.144 1.896.13.634.433 1.218.877 1.688.47.443 1.054.747 1.687.878.633.132 1.29.084 1.897-.136.274.586.705 1.084 1.246 1.439.54.354 1.17.551 1.816.569.647-.016 1.276-.213 1.817-.567s.972-.854 1.245-1.44c.604.239 1.266.296 1.903.164.636-.132 1.22-.447 1.68-.907.46-.46.776-1.044.908-1.681s.075-1.299-.165-1.903c.586-.274 1.084-.705 1.439-1.246.354-.54.551-1.17.569-1.816z"></path><path fill="#FFFFFF" d="M9.662 14.85l-3.429-3.428 1.293-1.302 2.072 2.072 4.4-4.794 1.347 1.246z"></path></svg>
                              </div>
                              <p className="font-mono text-mono-xs text-text-secondary truncate">@rachelkim</p>
                            </div>
                          </div>
                          <p className="font-body text-body-sm text-text-secondary text-pretty">
                            <span className="text-on-surface">WindowSwap</span> and <span className="text-on-surface">Radio Garden</span> got me through two months of late-night thesis writing. Glad to see them curated properly.
                          </p>
                          <span className="font-mono text-mono-xs text-text-secondary bg-background border border-border px-2.5 py-0.5 rounded-full w-fit">Architecture</span>
                        </article>
                      </div>
                      <div className="p-md sm:p-lg flex-1">
                        <article className="rounded-xl border border-border bg-surface p-lg hover:border-text-muted transition-colors duration-[220ms] flex flex-col gap-md">
                          <div className="flex items-center gap-sm">
                            <img src="/images/avatars/voice_pfp_10.jpg" alt="Toby Jenkins" className="w-10 h-10 rounded-full object-cover border border-border shrink-0" loading="lazy" />
                            <div className="min-w-0 flex-1">
                              <span className="font-label text-label-lg text-on-surface truncate block">Toby Jenkins</span>
                              <p className="font-mono text-mono-xs text-text-secondary truncate">@tobyjenkins</p>
                            </div>
                          </div>
                          <p className="font-body text-body-sm text-text-secondary text-pretty">
                            Every link feels like a friend slid a sticky note across the desk. Rare to find a directory where someone clearly tested the sites before listing them.
                          </p>
                          <span className="font-mono text-mono-xs text-text-secondary bg-background border border-border px-2.5 py-0.5 rounded-full w-fit">Frontend Craft</span>
                        </article>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* FAQ (Stitch) */}
            <section id="faq" className="py-2xl lg:py-3xl bg-black border-b border-dashed border-border/80 scroll-mt-20 reveal scroll-float">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
                <div className="lg:col-span-4 space-y-md lg:sticky lg:top-24">
                  <h2 className="font-display text-headline-lg text-on-background tracking-tight text-balance">
                    <span className="text-gradient-animated">Frequently asked</span> questions
                  </h2>
                  <p className="font-body text-body-md text-text-secondary">
                    How WebAtlas reviews submissions, maintains links, and keeps the directory independent.
                  </p>
                  <div className="pt-xs">
                    <Link to="/submit" className="group inline-flex items-center gap-sm bg-surface text-on-surface border border-border hover:border-text-muted hover:bg-surface-elevated pl-md pr-1.5 py-1.5 rounded-full font-label text-label-md shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-all duration-[150ms]">
                      <span>Submit a resource</span>
                      <span className="w-6 h-6 rounded-full bg-surface-elevated border border-border text-primary flex items-center justify-center shrink-0 transition-transform duration-[150ms] group-hover:translate-x-0.5">
                        <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                      </span>
                    </Link>
                  </div>
                </div>
                <div className="lg:col-span-8">
                  <div className="border border-dashed border-border/80 rounded-2xl overflow-hidden bg-surface/30">
                    <div className={`border-b border-dashed border-border/80`}>
                      <button type="button" className="w-full flex items-center justify-between gap-md p-lg text-left hover:bg-surface/70 transition-colors duration-[150ms]" aria-expanded={openFaq === 0} onClick={() => setOpenFaq(openFaq === 0 ? -1 : 0)}>
                        <span className="font-display text-label-lg text-on-background">How does WebAtlas choose which websites get listed?</span>
                        <span className={`w-8 h-8 rounded-full border border-border bg-surface flex items-center justify-center shrink-0 transition-transform duration-[150ms] ${openFaq === 0 ? 'rotate-45 text-primary' : 'text-text-secondary'}`} aria-hidden="true">
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14"></path><path d="M5 12h14"></path></svg>
                        </span>
                      </button>
                      {openFaq === 0 && (
                        <div className="px-lg pb-lg">
                          <p className="font-body text-body-sm text-text-secondary max-w-2xl">Every site is opened, tested, and written up by an editor before it appears in the index. We look for clear utility, fast pages without dark-pattern popups, and work built by people who care about the craft of the web.</p>
                        </div>
                      )}
                    </div>
                    <div className={`border-b border-dashed border-border/80`}>
                      <button type="button" className="w-full flex items-center justify-between gap-md p-lg text-left hover:bg-surface/70 transition-colors duration-[150ms]" aria-expanded={openFaq === 1} onClick={() => setOpenFaq(openFaq === 1 ? -1 : 1)}>
                        <span className="font-display text-label-lg text-on-background">Are any listings sponsored or paid placements?</span>
                        <span className={`w-8 h-8 rounded-full border border-border bg-surface flex items-center justify-center shrink-0 transition-transform duration-[150ms] ${openFaq === 1 ? 'rotate-45 text-primary' : 'text-text-secondary'}`} aria-hidden="true">
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14"></path><path d="M5 12h14"></path></svg>
                        </span>
                      </button>
                      {openFaq === 1 && (
                        <div className="px-lg pb-lg">
                          <p className="font-body text-body-sm text-text-secondary max-w-2xl">No. You cannot buy a spot in Trending, Recently Added, or Curated Collections. Inclusion and ordering are strictly editorial so small independent sites sit alongside established tools on equal footing.</p>
                        </div>
                      )}
                    </div>
                    <div className={`border-b border-dashed border-border/80`}>
                      <button type="button" className="w-full flex items-center justify-between gap-md p-lg text-left hover:bg-surface/70 transition-colors duration-[150ms]" aria-expanded={openFaq === 2} onClick={() => setOpenFaq(openFaq === 2 ? -1 : 2)}>
                        <span className="font-display text-label-lg text-on-background">How can I suggest a website, tool, or community?</span>
                        <span className={`w-8 h-8 rounded-full border border-border bg-surface flex items-center justify-center shrink-0 transition-transform duration-[150ms] ${openFaq === 2 ? 'rotate-45 text-primary' : 'text-text-secondary'}`} aria-hidden="true">
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14"></path><path d="M5 12h14"></path></svg>
                        </span>
                      </button>
                      {openFaq === 2 && (
                        <div className="px-lg pb-lg">
                          <p className="font-body text-body-sm text-text-secondary max-w-2xl">Use the Submit Resource action in the header or footer and send the URL with a short note on why it is useful. We review submissions weekly and add qualifying sites to the next edition.</p>
                        </div>
                      )}
                    </div>
                    <div className={`border-b border-dashed border-border/80`}>
                      <button type="button" className="w-full flex items-center justify-between gap-md p-lg text-left hover:bg-surface/70 transition-colors duration-[150ms]" aria-expanded={openFaq === 3} onClick={() => setOpenFaq(openFaq === 3 ? -1 : 3)}>
                        <span className="font-display text-label-lg text-on-background">How often are links checked and new sites added?</span>
                        <span className={`w-8 h-8 rounded-full border border-border bg-surface flex items-center justify-center shrink-0 transition-transform duration-[150ms] ${openFaq === 3 ? 'rotate-45 text-primary' : 'text-text-secondary'}`} aria-hidden="true">
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14"></path><path d="M5 12h14"></path></svg>
                        </span>
                      </button>
                      {openFaq === 3 && (
                        <div className="px-lg pb-lg">
                          <p className="font-body text-body-sm text-text-secondary max-w-2xl">New resources are published daily in Recently Added, and automated checks verify every outbound link each week so dead domains or abandoned projects are archived cleanly.</p>
                        </div>
                      )}
                    </div>
                    <div className={`border-b border-dashed border-border/80`}>
                      <button type="button" className="w-full flex items-center justify-between gap-md p-lg text-left hover:bg-surface/70 transition-colors duration-[150ms]" aria-expanded={openFaq === 4} onClick={() => setOpenFaq(openFaq === 4 ? -1 : 4)}>
                        <span className="font-display text-label-lg text-on-background">Do I need an account to browse or save bookmarks?</span>
                        <span className={`w-8 h-8 rounded-full border border-border bg-surface flex items-center justify-center shrink-0 transition-transform duration-[150ms] ${openFaq === 4 ? 'rotate-45 text-primary' : 'text-text-secondary'}`} aria-hidden="true">
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14"></path><path d="M5 12h14"></path></svg>
                        </span>
                      </button>
                      {openFaq === 4 && (
                        <div className="px-lg pb-lg">
                          <p className="font-body text-body-sm text-text-secondary max-w-2xl">No account is required. You can browse every category, use instant search with the slash key, and bookmark sites directly in your browser.</p>
                        </div>
                      )}
                    </div>
                    <div className={''}>
                      <button type="button" className="w-full flex items-center justify-between gap-md p-lg text-left hover:bg-surface/70 transition-colors duration-[150ms]" aria-expanded={openFaq === 5} onClick={() => setOpenFaq(openFaq === 5 ? -1 : 5)}>
                        <span className="font-display text-label-lg text-on-background">What is the difference between Collections and Categories?</span>
                        <span className={`w-8 h-8 rounded-full border border-border bg-surface flex items-center justify-center shrink-0 transition-transform duration-[150ms] ${openFaq === 5 ? 'rotate-45 text-primary' : 'text-text-secondary'}`} aria-hidden="true">
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14"></path><path d="M5 12h14"></path></svg>
                        </span>
                      </button>
                      {openFaq === 5 && (
                        <div className="px-lg pb-lg">
                          <p className="font-body text-body-sm text-text-secondary max-w-2xl">Categories group resources by type, while Collections are hand-picked thematic lists curated by editors for a specific use case or mood.</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      {recentBlogs.length > 0 && (
        <section className="bg-black border-t border-border/60">
          <div className="max-w-7xl mx-auto px-md sm:px-lg lg:px-xl py-2xl lg:py-3xl">
            <div className="flex items-end justify-between gap-md mb-xl">
              <div className="space-y-xs">
                <p className="font-mono text-mono-xs text-primary uppercase tracking-wider">From the blog</p>
                <h2 className="font-display text-display-lg-mobile sm:text-display-lg text-on-background">Recent blog posts</h2>
                <p className="font-body text-body-md text-text-secondary max-w-2xl">Real notes and guides from WebAtlas.</p>
              </div>
              <Link to="/blog" className="hidden sm:inline-flex items-center gap-xs font-label text-label-md text-primary hover:text-primary-hover transition-colors">
                <span>View all posts</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-lg items-stretch">
              {recentBlogs.map((post) => (
                <Link key={post.id || post.slug} to={`/blog/${post.slug}`} className="group bg-surface border border-border hover:border-primary/50 rounded-2xl overflow-hidden flex flex-col transition-colors">
                  <div className="aspect-[16/9] bg-surface-elevated overflow-hidden">
                    {post.cover_image ? <img src={post.cover_image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" loading="lazy" /> : <div className="w-full h-full bg-surface-elevated" />}
                  </div>
                  <div className="p-lg space-y-sm flex-1 flex flex-col">
                    <div className="flex items-center gap-sm">
                      {post.category && <span className="font-mono text-mono-xs px-2.5 py-0.5 rounded-full bg-accent-surface text-on-accent-surface border border-border">{post.category}</span>}
                      {post.read_time && <span className="font-mono text-mono-xs text-text-secondary">{post.read_time}</span>}
                    </div>
                    <h3 className="font-display text-headline-sm text-on-surface group-hover:text-primary transition-colors text-balance">{post.title}</h3>
                    {post.excerpt && <p className="font-body text-body-sm text-text-secondary line-clamp-2">{post.excerpt}</p>}
                    <div className="pt-sm mt-auto flex items-center justify-between gap-sm border-t border-border/60">
                      <span className="font-label text-label-md text-text-secondary">{post.author_name || 'WebAtlas'}</span>
                      <span className="font-mono text-mono-xs text-text-secondary tabular-nums">{post.published_at ? new Date(post.published_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : ''}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            <Link to="/blog" className="sm:hidden mt-lg inline-flex items-center gap-xs font-label text-label-md text-primary hover:text-primary-hover transition-colors">
              <span>View all posts</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </section>
      )}
    </main>
  );
}
