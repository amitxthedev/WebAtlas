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

export default function BlogContent({ content }) {
  const parsed = parseBlogContent(content);
  const blocks = parsed.blocks || [];
  if (!blocks.length) return <p className="font-mono text-mono-xs text-text-secondary">No content yet.</p>;

  return (
    <div className="space-y-lg font-body text-body-lg leading-[1.8] text-on-surface">
      {blocks.map((b, idx) => {
        if (b.type === 'heading') return <h2 key={idx} className="font-display text-headline-sm text-on-surface pt-sm">{b.text || ''}</h2>;
        if (b.type === 'quote') return <blockquote key={idx} className="border-l-2 border-primary pl-md py-xs bg-accent-surface/40 rounded-r-lg text-on-surface"><p className="whitespace-pre-line"><InlineText text={b.text || ''} /></p></blockquote>;
        if (b.type === 'callout') return <div key={idx} className="bg-accent-surface border border-border rounded-xl p-md"><p className="font-label text-label-md text-primary mb-1">Tip</p><p className="text-body-md text-on-surface whitespace-pre-line"><InlineText text={b.text || ''} /></p></div>;
        if (b.type === 'image') return b.url ? (
          <figure key={idx} className="space-y-xs">
            <img src={b.url} alt={b.alt || ''} className="w-full rounded-xl border border-border object-cover" loading="lazy" />
            {(b.caption || b.alt) && <figcaption className="font-mono text-mono-xs text-text-secondary">{b.caption || b.alt}</figcaption>}
          </figure>
        ) : null;
        if (b.type === 'table') {
          const rows = Array.isArray(b.rows) && b.rows.length ? b.rows : [['Column 1','Column 2'],['Value','Value']];
          return (
            <div key={idx} className="overflow-x-auto border border-border rounded-xl">
              <table className="w-full text-left border-collapse font-body text-body-sm">
                <thead>
                  <tr className="bg-surface-elevated border-b border-border">
                    {(rows[0] || []).map((cell, c) => <th key={c} className="px-md py-sm font-label text-label-md text-on-surface border-r last:border-r-0 border-border">{cell}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {rows.slice(1).map((row, r) => (
                    <tr key={r} className="border-b last:border-b-0 border-border">
                      {(row || []).map((cell, c) => <td key={c} className="px-md py-sm text-text-secondary border-r last:border-r-0 border-border">{cell}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        if (b.type === 'link') return (
          <div key={idx} className="border border-border rounded-xl p-md bg-surface-elevated flex items-center gap-sm">
            {b.logo ? <img src={b.logo} alt="" className="w-8 h-8 rounded object-contain border border-border bg-background" /> : null}
            <div className="min-w-0">
              <a href={b.url || '#'} target="_blank" rel="noopener noreferrer" className="font-label text-label-md text-primary hover:text-primary-hover underline underline-offset-2 break-all">{b.label || b.url || 'Link'}</a>
              {b.url && <p className="font-mono text-mono-xs text-text-secondary truncate">{b.url}</p>}
            </div>
          </div>
        );
        // paragraph default
        return <p key={idx} className="whitespace-pre-line"><InlineText text={b.text || ''} /></p>;
      })}
    </div>
  );
}
