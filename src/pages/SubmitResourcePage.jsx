import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import { api } from '../utils/api.js';
import SEO from '../components/SEO';
import { useAuth } from '../context/AuthContext.jsx';

const initial = { name: '', url: '', category: '', pricing: 'Free', description: '', email: '' };

export default function SubmitResourcePage() {
  const { user } = useAuth();
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Resource name is required.';
    if (!form.url.trim()) next.url = 'Website URL is required.';
    else if (!/^https?:\/\/.+\..+/.test(form.url.trim())) next.url = 'Enter a valid URL (including https://).';
    if (!form.category.trim()) next.category = 'Choose a category.';
    if (!form.description.trim()) next.description = 'A short description is required.';
    else if (form.description.trim().length < 20) next.description = 'Description should be at least 20 characters.';
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email address.';
    return next;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setLoading(true);
      try {
        await api('/api/submissions', { method:'POST', body: JSON.stringify({ name: form.name.trim(), url: form.url.trim(), category: form.category, submitted_by: form.email.trim() || 'Anonymous', email: form.email.trim() || null, note: form.description.trim() }) });
        setSubmitted(true);
      } catch (err) {
        setSubmitError(err.message || 'Could not submit. Please try again.');
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <main className="bg-surface">
      <SEO title="Submit a Resource" description="Suggest a useful website or free tool for WebAtlas." path="/submit" noindex={false} />
      <div className="border-t border-b border-dashed border-border/80 rounded-t-3xl bg-black">
        <div className="max-w-7xl mx-auto px-md sm:px-lg lg:px-xl py-2xl lg:py-3xl">
          <nav aria-label="Breadcrumb" className="mb-lg">
            <Link to="/" className="group inline-flex items-center gap-xs px-md py-1.5 rounded-full border border-border bg-surface text-text-secondary hover:text-on-surface hover:border-text-muted font-label text-label-md transition-colors duration-[150ms]">
              <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-[150ms] group-hover:-translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
              <span>Home</span>
            </Link>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl">
            <div className="lg:col-span-5 space-y-md">
              <p className="font-mono text-mono-sm text-on-surface-secondary">Submit a resource</p>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-background tracking-tight">Share a good corner of the internet</h1>
              <p className="font-body text-body-lg text-text-secondary max-w-md">
                Know a useful website, tool, or community that belongs in WebAtlas? Send it our way. We review every submission by hand.
              </p>
              <div className="pt-lg border-t border-dashed border-border/80 space-y-sm">
                {['No paid placements.', 'No spam or affiliate farms.', 'Just genuinely useful resources.'].map((item) => (
                  <div key={item} className="flex items-center gap-sm">
                    <span className="w-1 h-1 rounded-full bg-primary shrink-0" aria-hidden="true" />
                    <span className="font-body text-body-sm text-text-secondary">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="border border-dashed border-border/80 rounded-2xl bg-surface/30 p-lg sm:p-xl">
                {!user ? (
                  <div className="py-xl text-center max-w-md mx-auto">
                    <h2 className="font-display text-headline-lg text-on-background mb-sm">Sign in to submit</h2>
                    <p className="font-body text-body-md text-text-secondary mb-xl">You need an account to submit a website. This helps us review submissions and prevent spam.</p>
                    <div className="flex flex-wrap items-center justify-center gap-md">
                      <Link to="/account" className="inline-flex items-center gap-sm bg-primary text-on-primary hover:bg-primary-hover px-lg py-2 rounded-full font-label text-label-md transition-colors duration-[150ms]">Sign in</Link>
                      <Link to="/lists" className="inline-flex items-center gap-sm bg-surface text-on-surface border border-border hover:border-text-muted hover:bg-surface-elevated px-lg py-2 rounded-full font-label text-label-md transition-all duration-[150ms]">Browse directory</Link>
                    </div>
                  </div>
                ) : submitted ? (
                  <div className="py-xl text-center">
                    <div className="w-12 h-12 rounded-full bg-accent-surface border border-primary/30 text-primary flex items-center justify-center mx-auto mb-md">
                      <Check className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
                    </div>
                    <h2 className="font-display text-headline-lg text-on-background mb-sm">Submission received</h2>
                    <p className="font-body text-body-md text-text-secondary max-w-md mx-auto mb-xl">
                      Thanks for sharing <span className="text-on-surface">{form.name}</span>. We’ll review it and add it if it fits the directory.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-md">
                      <button
                        type="button"
                        onClick={() => { setForm(initial); setSubmitted(false); }}
                        className="inline-flex items-center gap-sm bg-surface text-on-surface border border-border hover:border-text-muted hover:bg-surface-elevated px-lg py-2 rounded-full font-label text-label-md transition-all duration-[150ms]"
                      >
                        Submit another
                      </button>
                      <Link to="/lists" className="inline-flex items-center gap-sm bg-primary text-on-primary hover:bg-primary-hover px-lg py-2 rounded-full font-label text-label-md transition-colors duration-[150ms]">
                        Browse the directory
                      </Link>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={onSubmit} className="space-y-lg" noValidate>
                    <Field label="Resource name" htmlFor="name" error={errors.name} required>
                      <input id="name" name="name" value={form.name} onChange={onChange} placeholder="e.g. Excalidraw" className={inputClass(errors.name)} />
                    </Field>
                    <Field label="Website URL" htmlFor="url" error={errors.url} required>
                      <input id="url" name="url" value={form.url} onChange={onChange} placeholder="https://..." className={inputClass(errors.url)} />
                    </Field>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-lg">
                      <Field label="Category" htmlFor="category" error={errors.category} required>
                        <select id="category" name="category" value={form.category} onChange={onChange} className={inputClass(errors.category)}>
                          <option value="">Select a category</option>
                          <option value="design">Design</option>
                          <option value="productivity">Productivity</option>
                          <option value="developer">Developer</option>
                          <option value="communities">Communities</option>
                          <option value="learning">Learning</option>
                          <option value="ambient-audio">Ambient & Audio</option>
                        </select>
                      </Field>
                      <Field label="Pricing" htmlFor="pricing">
                        <select id="pricing" name="pricing" value={form.pricing} onChange={onChange} className={inputClass(false)}>
                          <option value="Free">Free</option>
                          <option value="Freemium">Freemium</option>
                          <option value="Open Source">Open Source</option>
                          <option value="Paid">Paid</option>
                        </select>
                      </Field>
                    </div>
                    <Field label="Short description" htmlFor="description" error={errors.description} required hint="What makes it useful, and who is it for?">
                      <textarea id="description" name="description" value={form.description} onChange={onChange} rows={4} placeholder="A calm, browser-based whiteboard for quick diagrams..." className={`${inputClass(errors.description)} h-auto py-3 resize-y min-h-[120px]`} />
                    </Field>
                    <Field label="Your email (optional)" htmlFor="email" error={errors.email} hint="Only if you’d like a note when it’s reviewed.">
                      <input id="email" name="email" type="email" value={form.email} onChange={onChange} placeholder="you@example.com" className={inputClass(errors.email)} />
                    </Field>
                    <div className="pt-sm flex items-center gap-md">
                      <button type="submit" className="group inline-flex items-center justify-center gap-sm bg-primary text-on-primary hover:bg-primary-hover pl-lg pr-2 py-2 rounded-full font-label text-label-lg shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] transition-all duration-[150ms]">
                        <span>Submit Resource</span>
                        <span className="w-7 h-7 rounded-full bg-on-primary text-primary flex items-center justify-center shrink-0 transition-transform duration-[150ms] group-hover:translate-x-0.5">
                          <Check className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                        </span>
                      </button>
                      <p className="font-body text-body-sm text-text-muted">Reviewed by hand.</p>
                    </div>
                  {submitError && <p className="font-mono text-mono-xs text-red-400">{submitError}</p>}
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

function Field({ label, htmlFor, error, required, hint, children }) {
  return (
    <div className="space-y-xs">
      <div className="flex items-baseline justify-between gap-sm">
        <label htmlFor={htmlFor} className="font-label text-label-md text-on-surface">
          {label} {required && <span className="text-primary">*</span>}
        </label>
        {hint && <span className="font-body text-[12px] leading-4 text-text-muted">{hint}</span>}
      </div>
      {children}
      {error && <p className="font-body text-body-sm text-[#ff8a8a]">{error}</p>}
    </div>
  );
}

function inputClass(hasError) {
  return `w-full h-11 px-md rounded-md bg-background border ${hasError ? 'border-[#ff8a8a]/70' : 'border-border'} text-on-surface placeholder:text-text-muted font-body text-body-md focus:outline-none focus:border-primary/70 focus:ring-1 focus:ring-primary/30 transition-colors`;
}
