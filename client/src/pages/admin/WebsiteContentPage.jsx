// Edit the text, lists, pictures and videos of the website's pages (stored in the `settings` table)
import { ArrowDown, ArrowUp, Plus, Trash2, Upload } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { api } from '@/services/adminApi';

const MEDIA = /^\/uploads\/|\.(png|jpe?g|webp|gif|avif|mp4|webm)(\?|$)/i;
const VIDEO = /\.(mp4|webm)(\?|$)/i;
const box = 'w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20';

const words = (text) =>
  String(text).replace(/([a-z])([A-Z])/g, '$1 $2').replace(/[_-]+/g, ' ').toLowerCase().replace(/^\w/, (c) => c.toUpperCase());

// "home/AboutSection" is shown as page group "Home", section "About section"
const describe = (key) => {
  const parts = key.split('/');
  const name = parts.pop();
  return { group: words(parts.filter((part) => part !== 'public').join(' ') || 'General'), name: words(name) };
};

const emptied = (value) => {
  if (Array.isArray(value)) return value.map(emptied);
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, emptied(v)]));
  // Pictures are copied, so a new item still has its "Replace" button
  return typeof value === 'string' && !MEDIA.test(value) ? '' : value;
};

function MediaField({ value, onChange }) {
  const [busy, setBusy] = useState(false);

  const upload = async (file) => {
    if (!file) return;
    setBusy(true);
    try {
      const form = new FormData();
      form.append('image', file);
      onChange((await api.upload(form)).data);
      toast.success('File uploaded. Press Save to use it.');
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex items-center gap-3">
      {value &&
        (VIDEO.test(value) ? (
          <video src={value} muted className="h-16 w-24 rounded-lg object-cover bg-slate-100" />
        ) : (
          <img src={value} alt="" className="h-16 w-24 rounded-lg object-cover bg-slate-100" />
        ))}
      <input className={box} value={value} onChange={(e) => onChange(e.target.value)} />
      <label className="shrink-0 cursor-pointer rounded-xl bg-primary/10 px-3 py-2 text-sm font-bold text-primary flex items-center gap-2">
        <Upload className="w-4 h-4" />
        {busy ? 'Uploading…' : 'Replace'}
        <input type="file" hidden accept="image/*,video/mp4,video/webm" disabled={busy} onChange={(e) => upload(e.target.files[0])} />
      </label>
    </div>
  );
}

function Field({ value, onChange }) {
  if (typeof value === 'boolean') {
    return <input type="checkbox" checked={value} onChange={(e) => onChange(e.target.checked)} />;
  }
  if (typeof value === 'number') {
    return <input type="number" className={box} value={value} onChange={(e) => onChange(Number(e.target.value))} />;
  }
  if (typeof value === 'string') {
    if (MEDIA.test(value)) return <MediaField value={value} onChange={onChange} />;
    return value.length > 70 ? (
      <textarea className={box} rows={Math.min(8, Math.ceil(value.length / 80) + 1)} value={value} onChange={(e) => onChange(e.target.value)} />
    ) : (
      <input className={box} value={value} onChange={(e) => onChange(e.target.value)} />
    );
  }
  if (Array.isArray(value)) return <ListField value={value} onChange={onChange} />;
  if (value && typeof value === 'object') {
    return (
      <div className="space-y-3">
        {Object.entries(value).map(([name, child]) => (
          <div key={name}>
            <p className="mb-1 text-xs font-bold uppercase tracking-wider text-slate-400">{words(name)}</p>
            <Field value={child} onChange={(next) => onChange({ ...value, [name]: next })} />
          </div>
        ))}
      </div>
    );
  }
  return null;
}

function ListField({ value, onChange }) {
  const move = (from, to) => {
    const next = [...value];
    next.splice(to, 0, ...next.splice(from, 1));
    onChange(next);
  };
  const icon = 'rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:opacity-30';

  return (
    <div className="space-y-3">
      {value.map((item, index) => (
        <div key={index} className="rounded-xl border border-slate-200 bg-slate-50/60 p-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400">Item {index + 1}</span>
            <div className="flex gap-1">
              <button type="button" aria-label="Move up" className={icon} disabled={index === 0} onClick={() => move(index, index - 1)}>
                <ArrowUp className="w-4 h-4" />
              </button>
              <button type="button" aria-label="Move down" className={icon} disabled={index === value.length - 1} onClick={() => move(index, index + 1)}>
                <ArrowDown className="w-4 h-4" />
              </button>
              {/* The last item stays: new items are copies of its shape */}
              <button type="button" aria-label="Remove" className={icon} disabled={value.length === 1} onClick={() => onChange(value.filter((_, i) => i !== index))}>
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
          <Field value={item} onChange={(next) => onChange(value.map((old, i) => (i === index ? next : old)))} />
        </div>
      ))}
      {value.length > 0 && (
        <button type="button" className="flex items-center gap-2 text-sm font-bold text-primary" onClick={() => onChange([...value, emptied(value.at(-1))])}>
          <Plus className="w-4 h-4" /> Add item
        </button>
      )}
    </div>
  );
}

export function WebsiteContentPage() {
  const [sections, setSections] = useState(null);
  const [active, setActive] = useState('');
  const [draft, setDraft] = useState(null);
  const [search, setSearch] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.content
      .list()
      .then((res) => setSections(res.data))
      .catch((error) => toast.error(error.message));
  }, []);

  const groups = useMemo(() => {
    const term = search.trim().toLowerCase();
    const result = {};
    for (const [key, value] of Object.entries(sections ?? {})) {
      if (term && !`${key} ${JSON.stringify(value)}`.toLowerCase().includes(term)) continue;
      const { group, name } = describe(key);
      (result[group] ||= []).push({ key, name });
    }
    return result;
  }, [sections, search]);

  const changed = draft !== null && JSON.stringify(draft) !== JSON.stringify(sections?.[active]);

  const open = (key) => {
    if (changed && !window.confirm('Discard your unsaved changes?')) return;
    setActive(key);
    setDraft(sections[key]);
  };

  const save = async () => {
    setSaving(true);
    try {
      const res = await api.content.update(active, draft);
      setSections((all) => ({ ...all, [active]: res.data }));
      setDraft(res.data);
      toast.success('Saved. The website shows it on the next page load.');
    } catch (error) {
      toast.error(error.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 pb-10">
      <div>
        <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight text-slate-900">
          Website <span className="text-primary">Content</span>
        </h1>
        <p className="text-slate-500 text-sm font-medium">
          The text, lists, pictures and videos of the website&apos;s pages. Search for the words you want to change.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[18rem_1fr] items-start">
        <aside className="rounded-2xl border border-slate-100 bg-white p-4 space-y-4 max-h-[75vh] overflow-y-auto">
          <input className={box} placeholder="Search text…" value={search} onChange={(e) => setSearch(e.target.value)} />
          {!sections && <p className="text-sm text-slate-400">Loading…</p>}
          {Object.entries(groups).map(([group, items]) => (
            <div key={group}>
              <p className="mb-1 text-[10px] font-black uppercase tracking-widest text-slate-400">{group}</p>
              {items.map((item) => (
                <button
                  type="button"
                  key={item.key}
                  onClick={() => open(item.key)}
                  className={`block w-full rounded-lg px-3 py-1.5 text-left text-sm font-semibold ${active === item.key ? 'bg-primary text-white' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  {item.name}
                </button>
              ))}
            </div>
          ))}
        </aside>

        <section className="rounded-2xl border border-slate-100 bg-white p-6 space-y-6">
          {!draft ? (
            <p className="text-sm text-slate-400">Choose a section on the left.</p>
          ) : (
            <>
              <div className="flex items-center justify-between gap-4 sticky top-0 bg-white py-2 z-10">
                <h2 className="text-lg font-extrabold text-slate-800">
                  {describe(active).group} · {describe(active).name}
                </h2>
                <button
                  type="button"
                  onClick={save}
                  disabled={!changed || saving}
                  className="rounded-xl bg-primary px-5 py-2 text-sm font-bold text-white disabled:opacity-40"
                >
                  {saving ? 'Saving…' : 'Save'}
                </button>
              </div>
              <Field value={draft} onChange={setDraft} />
            </>
          )}
        </section>
      </div>
    </div>
  );
}
