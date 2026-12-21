const MARKER = '[[WEBATLAS_BLOCKS]]';

export function parseBlogContent(raw) {
  const s = String(raw || '');
  if (s.startsWith(MARKER)) {
    try {
      const blocks = JSON.parse(s.slice(MARKER.length));
      if (Array.isArray(blocks)) return { type: 'blocks', blocks };
    } catch { /* fall through */ }
  }
  const paras = s.split(/\n{2,}/).map((x) => x.trim()).filter(Boolean);
  return { type: 'text', blocks: paras.map((text) => ({ type: 'paragraph', text })) };
}

export function serializeBlogBlocks(blocks) {
  return MARKER + JSON.stringify(blocks);
}

function InlineText({ text }) {
  // minimal safe link rendering: [label](url)
  const parts = [];
  const re = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g;
  let last = 0; let m; let i = 0;
  while ((m = re.exec(String(text || '')))) {
    if (m.index > last) parts.push(<span key={i++}>{text.slice(last, m.index)}</span>);
    parts.push(<a key={i++} href={m[2]} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:text-primary-hover">{m[1]}</a>);
    last = m.index + m[0].length;
  }
  if (last < String(text || '').length) parts.push(<span key={i++}>{text.slice(last)}</span>);
  return parts.length ? parts : String(text || '');
}

function slugify(text) {
  return String(text || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 70);
}

export default function BlogContent({ content }) {
  const parsed = parseBlogContent(content);
  const blocks = parsed.blocks || [];
  if (!blocks.length) return <p className="font-mono text-mono-xs text-text-secondary">No content yet.</p>;

  return (
    <div className="space-y-6 font-body text-[17px] leading-[1.9] text-[#D7DDD5]">
      {blocks.map((b, idx) => {
        if (b.type === 'heading') return <h2 id={slugify(b.text)} key={idx} className="scroll-mt-24 font-display text-[2rem] leading-[1.15] tracking-[-0.02em] text-[#F5F7F3] pt-4">{b.text || ''}</h2>;
        if (b.type === 'quote') return <blockquote key={idx} className="border-l-2 border-[#B8F36B] pl-5 py-2 bg-[#101310] rounded-r-xl text-[#E7ECE5]"><p className="whitespace-pre-line"><InlineText text={b.text || ''} /></p></blockquote>;
        if (b.type === 'callout') return <div key={idx} className="bg-[#101310] border border-[#292F29] rounded-2xl p-5"><p className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#B8F36B] mb-2">Tip</p><p className="text-[16px] leading-8 text-[#D7DDD5] whitespace-pre-line"><InlineText text={b.text || ''} /></p></div>;
        if (b.type === 'image') return b.url ? (
          <figure key={idx} className="space-y-2">
            <img src={b.url} alt={b.alt || ''} className="w-full rounded-2xl border border-[#292F29] object-cover" loading="lazy" />
            {(b.caption || b.alt) && <figcaption className="font-mono text-[11px] text-[#747D75]">{b.caption || b.alt}</figcaption>}
          </figure>
        ) : null;
        if (b.type === 'table') {
          const rows = Array.isArray(b.rows) && b.rows.length ? b.rows : [['Column 1','Column 2'],['Value','Value']];
          return (
            <div key={idx} className="overflow-x-auto border border-[#292F29] rounded-2xl">
              <table className="w-full text-left border-collapse font-body text-sm">
                <thead>
                  <tr className="bg-[#101310] border-b border-[#292F29]">
                    {(rows[0] || []).map((cell, c) => <th key={c} className="px-4 py-3 font-medium text-[#F5F7F3] border-r last:border-r-0 border-[#292F29]">{cell}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {rows.slice(1).map((row, r) => (
                    <tr key={r} className="border-b last:border-b-0 border-[#292F29]">
                      {(row || []).map((cell, c) => <td key={c} className="px-4 py-3 text-[#A3AAA3] border-r last:border-r-0 border-[#292F29] align-top">{cell}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        if (b.type === 'link') return (
          <div key={idx} className="border border-[#292F29] rounded-2xl p-4 bg-[#101310] flex items-center gap-3">
            {b.logo ? <img src={b.logo} alt="" className="w-8 h-8 rounded object-contain border border-[#292F29] bg-[#080A09]" /> : null}
            <div className="min-w-0">
              <a href={b.url || '#'} target="_blank" rel="noopener noreferrer" className="font-body text-[#B8F36B] hover:text-[#C8FF7A] underline underline-offset-4 break-all">{b.label || b.url || 'Link'}</a>
              {b.url && <p className="font-mono text-[11px] text-[#747D75] truncate mt-1">{b.url}</p>}
            </div>
          </div>
        );
        // paragraph default
        return <p key={idx} className="whitespace-pre-line"><InlineText text={b.text || ''} /></p>;
      })}
    </div>
  );
}
