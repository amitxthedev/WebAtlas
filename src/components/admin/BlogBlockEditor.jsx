import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import { parseBlogContent, serializeBlogBlocks } from '../blog/BlogContent';

const emptyBlock = (type) => {
  if (type === 'heading') return { type: 'heading', text: '' };
  if (type === 'image') return { type: 'image', url: '', alt: '', caption: '' };
  if (type === 'quote') return { type: 'quote', text: '' };
  if (type === 'callout') return { type: 'callout', text: '' };
  if (type === 'table') return { type: 'table', rows: [['Column 1', 'Column 2', 'Column 3'], ['Value', 'Value', 'Value']] };
  if (type === 'link') return { type: 'link', label: '', url: '', logo: '' };
  return { type: 'paragraph', text: '' };
};

function normalizeBlocks(raw) {
  const parsed = parseBlogContent(raw);
  const blocks = (parsed.blocks || []).filter(Boolean);
  return blocks.length ? blocks : [emptyBlock('paragraph')];
}

export default function BlogBlockEditor({ value, onChange }) {
  const blocks = normalizeBlocks(value);
  const setBlocks = (next) => onChange(serializeBlogBlocks(next.length ? next : [emptyBlock('paragraph')]));

  const update = (i, patch) => setBlocks(blocks.map((b, idx) => idx === i ? { ...b, ...patch } : b));
  const remove = (i) => setBlocks(blocks.filter((_, idx) => idx !== i));
  const move = (i, dir) => {
    const j = i + dir; if (j < 0 || j >= blocks.length) return;
    const next = blocks.slice(); const [item] = next.splice(i, 1); next.splice(j, 0, item); setBlocks(next);
  };
  const add = (type, afterIndex = blocks.length - 1) => {
    const next = blocks.slice();
    const block = emptyBlock(type);
    if (type === 'image') {
      const url = window.prompt('Enter image URL (https://...)');
      if (!url || !url.trim()) return;
      block.url = url.trim();
      block.alt = window.prompt('Image alt text (optional)') || '';
    }
    if (type === 'link') {
      const url = window.prompt('Enter URL (https://...)');
      if (!url || !url.trim()) return;
      block.url = url.trim();
      block.label = window.prompt('Link text (optional)') || block.url;
      block.logo = window.prompt('Logo image URL (optional)') || '';
    }
    next.splice(afterIndex + 1, 0, block);
    setBlocks(next);
  };

  const setTableCell = (bi, r, c, val) => {
    const rows = (blocks[bi].rows || []).map((row) => row.slice());
    rows[r][c] = val;
    update(bi, { rows });
  };
  const addRow = (bi) => {
    const rows = (blocks[bi].rows || []).map((row) => row.slice());
    const cols = rows[0]?.length || 2;
    rows.push(Array(cols).fill(''));
    update(bi, { rows });
  };
  const addCol = (bi) => {
    const rows = (blocks[bi].rows || []).map((row, r) => [...row, r === 0 ? `Column ${row.length + 1}` : '']);
    update(bi, { rows });
  };
  const removeRow = (bi) => {
    const rows = (blocks[bi].rows || []).map((row) => row.slice());
    if (rows.length <= 2) return; // keep header + 1 row
    rows.pop();
    update(bi, { rows });
  };
  const removeCol = (bi) => {
    const rows = (blocks[bi].rows || []).map((row) => row.slice());
    if ((rows[0]?.length || 0) <= 1) return;
    rows.forEach((row) => row.pop());
    update(bi, { rows });
  };

  return (
    <section className="bg-surface border border-border rounded-2xl overflow-hidden">
      <div className="px-lg py-sm border-b border-border bg-surface-elevated flex flex-wrap items-center gap-xs">
        <span className="font-mono text-mono-xs text-text-secondary mr-xs">Insert:</span>
        {['Paragraph','Heading','Image','Quote','Table','Callout'].map((t) => (
          <button key={t} type="button" onClick={() => add(t.toLowerCase())} className="px-2.5 py-1 rounded-lg bg-surface border border-border font-label text-label-md text-on-surface hover:border-primary">{t}</button>
        ))}
        <button type="button" onClick={() => add('link')} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-accent-surface border border-primary/40 font-label text-label-md text-primary hover:border-primary">Link</button>
        <button type="button" onClick={() => add('link')} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-accent-surface border border-primary/40 font-label text-label-md text-primary hover:border-primary">Logo + Link</button>
      </div>

      <div className="p-lg space-y-md">
        {blocks.map((b, i) => (
          <div key={i} className="bg-background border border-border rounded-xl p-md space-y-sm">
            <div className="flex items-center justify-between gap-sm">
              <div className="flex items-center gap-xs">
                <span className="font-mono text-mono-xs text-primary uppercase">{b.type}</span>
                <span className="font-mono text-mono-xs text-text-secondary">Block {i + 1}</span>
              </div>
              <div className="flex items-center gap-1">
                <button type="button" onClick={() => add('paragraph', i)} className="p-1.5 rounded border border-border bg-surface text-text-secondary hover:text-on-surface hover:border-primary" aria-label="Add block below" title="Add paragraph below"><Plus className="w-3.5 h-3.5" /></button>
                <button type="button" onClick={() => move(i, -1)} className="p-1.5 rounded border border-border bg-surface text-text-secondary hover:text-on-surface hover:border-primary" aria-label="Move up"><ArrowUp className="w-3.5 h-3.5" /></button>
                <button type="button" onClick={() => move(i, 1)} className="p-1.5 rounded border border-border bg-surface text-text-secondary hover:text-on-surface hover:border-primary" aria-label="Move down"><ArrowDown className="w-3.5 h-3.5" /></button>
                <button type="button" onClick={() => remove(i)} className="p-1.5 rounded border border-border bg-surface text-badge-new hover:border-badge-new" aria-label="Delete block"><Trash2 className="w-3.5 h-3.5" /></button>
              </div>
            </div>

            {b.type === 'paragraph' && (
              <textarea value={b.text || ''} onChange={(e) => update(i, { text: e.target.value })} rows={4} placeholder="Write paragraph..." className="w-full bg-transparent border-0 p-0 font-body text-body-md text-on-surface placeholder:text-text-secondary focus:ring-0 resize-y" />
            )}
            {b.type === 'heading' && (
              <input value={b.text || ''} onChange={(e) => update(i, { text: e.target.value })} type="text" placeholder="Section heading..." className="w-full bg-transparent border-0 p-0 font-display text-headline-sm text-on-surface placeholder:text-text-secondary focus:ring-0" />
            )}
            {b.type === 'quote' && (
              <textarea value={b.text || ''} onChange={(e) => update(i, { text: e.target.value })} rows={3} placeholder="Write quote..." className="w-full bg-transparent border-0 p-0 font-body text-body-md text-on-surface placeholder:text-text-secondary focus:ring-0 resize-y" />
            )}
            {b.type === 'callout' && (
              <textarea value={b.text || ''} onChange={(e) => update(i, { text: e.target.value })} rows={3} placeholder="Tip / callout text..." className="w-full bg-transparent border-0 p-0 font-body text-body-sm text-on-surface placeholder:text-text-secondary focus:ring-0 resize-y" />
            )}
            {b.type === 'image' && (
              <div className="space-y-sm">
                {b.url ? <img src={b.url} alt={b.alt || ''} className="w-full max-h-72 object-cover rounded-lg border border-border bg-surface" /> : <div className="w-full h-36 rounded-lg border border-dashed border-border bg-surface-elevated flex items-center justify-center font-mono text-mono-xs text-text-secondary">Image preview</div>}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-sm">
                  <label className="block"><span className="block font-mono text-mono-xs text-text-secondary mb-1">Image URL</span><input value={b.url || ''} onChange={(e) => update(i, { url: e.target.value })} type="text" placeholder="https://..." className="w-full bg-surface border border-border rounded-lg px-sm py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-0" /></label>
                  <label className="block"><span className="block font-mono text-mono-xs text-text-secondary mb-1">Alt text</span><input value={b.alt || ''} onChange={(e) => update(i, { alt: e.target.value })} type="text" placeholder="Describe image" className="w-full bg-surface border border-border rounded-lg px-sm py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-0" /></label>
                </div>
                <label className="block"><span className="block font-mono text-mono-xs text-text-secondary mb-1">Caption (optional)</span><input value={b.caption || ''} onChange={(e) => update(i, { caption: e.target.value })} type="text" placeholder="Caption" className="w-full bg-surface border border-border rounded-lg px-sm py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-0" /></label>
              </div>
            )}
            {b.type === 'link' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-sm">
                <label className="block"><span className="block font-mono text-mono-xs text-text-secondary mb-1">Link text</span><input value={b.label || ''} onChange={(e) => update(i, { label: e.target.value })} type="text" placeholder="Tool name" className="w-full bg-surface border border-border rounded-lg px-sm py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-0" /></label>
                <label className="block"><span className="block font-mono text-mono-xs text-text-secondary mb-1">URL</span><input value={b.url || ''} onChange={(e) => update(i, { url: e.target.value })} type="text" placeholder="https://..." className="w-full bg-surface border border-border rounded-lg px-sm py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-0" /></label>
                <label className="block"><span className="block font-mono text-mono-xs text-text-secondary mb-1">Logo URL (optional)</span><input value={b.logo || ''} onChange={(e) => update(i, { logo: e.target.value })} type="text" placeholder="https://..." className="w-full bg-surface border border-border rounded-lg px-sm py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-0" /></label>
              </div>
            )}
            {b.type === 'table' && (
              <div className="space-y-sm">
                <div className="flex flex-wrap gap-xs">
                  <button type="button" onClick={() => addRow(i)} className="px-2.5 py-1 rounded-lg bg-surface border border-border font-mono text-mono-xs text-on-surface hover:border-primary">+ Row</button>
                  <button type="button" onClick={() => addCol(i)} className="px-2.5 py-1 rounded-lg bg-surface border border-border font-mono text-mono-xs text-on-surface hover:border-primary">+ Column</button>
                  <button type="button" onClick={() => removeRow(i)} className="px-2.5 py-1 rounded-lg bg-surface border border-border font-mono text-mono-xs text-text-secondary hover:border-badge-new">Remove row</button>
                  <button type="button" onClick={() => removeCol(i)} className="px-2.5 py-1 rounded-lg bg-surface border border-border font-mono text-mono-xs text-text-secondary hover:border-badge-new">Remove column</button>
                </div>
                <div className="overflow-x-auto border border-border rounded-lg">
                  <table className="w-full border-collapse min-w-[420px]">
                    <tbody>
                      {(b.rows || []).map((row, r) => (
                        <tr key={r} className="border-b last:border-b-0 border-border">
                          {row.map((cell, c) => (
                            <td key={c} className={`border-r last:border-r-0 border-border p-0 ${r === 0 ? 'bg-surface-elevated' : 'bg-background'}`}>
                              <input value={cell} onChange={(e) => setTableCell(i, r, c, e.target.value)} className={`w-full px-sm py-2 bg-transparent font-body text-body-sm text-on-surface focus:ring-0 focus:outline-none ${r === 0 ? 'font-semibold' : ''}`} placeholder={r === 0 ? `Header ${c + 1}` : 'Value'} />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="font-mono text-mono-xs text-text-secondary">Edit cells directly. First row is the table header.</p>
              </div>
            )}
          </div>
        ))}

        <button type="button" onClick={() => add('paragraph')} className="w-full border border-dashed border-border rounded-xl p-lg text-center space-y-xs hover:border-primary/60 transition-colors">
          <p className="font-label text-label-md text-on-surface">+ Add block</p>
          <p className="font-mono text-mono-xs text-text-secondary">Add a paragraph block (or use Insert toolbar above)</p>
        </button>
      </div>
    </section>
  );
}
