import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Check, Globe, Send } from 'lucide-react';
import { api } from '../utils/api.js';
import SEO from '../components/SEO';
import { useAuth } from '../context/AuthContext.jsx';

const initial = { name: '', url: '', category: '', pricing: 'Free', description: '', email: '' };

export default function SubmitResourcePage() {
  const { user, openAuth } = useAuth();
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
        await api('/api/submissions', { method:'POST', body: JSON.stringify({ name: form.name.trim(), url: form.url.trim(), category: form.category, pricing: form.pricing, submitted_by: form.email.trim() || user?.name || 'Member', email: form.email.trim() || user?.email || null, note: form.description.trim() }) });
        setSubmitted(true);
      } catch (err) {
        setSubmitError(err.message || 'Could not submit. Please try again.');
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <main>
      <SEO title="Submit a Website" description="Suggest a useful website or tool for WebAtlas Showcase." path="/submit" noindex={false} />
      <div className="space-y-gutter-xl">
        <div className="flex items-center gap-gutter-sm">
          <Link to="/" className="inline-flex items-center gap-xs text-on-surface-secondary hover:text-on-surface font-label text-label-sm transition-colors">
            <ArrowLeft className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
            <span>Back</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 space-y-gutter-lg">
            <div>
              <p className="font-mono text-mono-sm text-on-surface-secondary mb-2">Submit a website</p>
              <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface tracking-tight">Share a useful product with the community</h1>
              <p className="font-body text-body-md text-on-surface-secondary mt-3 max-w-md">
                Know a website, tool, or product that belongs on WebAtlas? Submit it here. Every submission is reviewed before it appears.
              </p>
            </div>
            <div className="rounded-xl border border-border/70 bg-surface-card/55 p-gutter-lg space-y-3">
              {[
                'No paid placements.',
                'No spam or affiliate farms.',
                'Only genuinely useful products.',
              ].map((item) => (
                <div key={item} className="flex items-start gap-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-electric-blue shrink-0 mt-2" aria-hidden="true" />
                  <span className="font-body text-body-sm text-on-surface-secondary">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl border border-border/70 bg-surface-card/65 backdrop-blur-xl p-gutter-xl">
              {!user ? (
                <div className="py-10 text-center max-w-md mx-auto">
                  <div className="w-12 h-12 rounded-xl bg-surface-elevated border border-border/70 flex items-center justify-center mx-auto mb-gutter-md">
                    <Globe className="w-5 h-5 text-on-surface-secondary" strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <h2 className="font-headline text-headline-sm text-on-surface mb-2">Sign in to submit a website</h2>
                  <p className="font-body text-body-sm text-on-surface-secondary mb-gutter-lg">You need an account to submit a website. This helps us review submissions and prevent spam.</p>
                  <div className="flex flex-wrap items-center justify-center gap-gutter-sm">
                    <button type="button" onClick={openAuth} className="inline-flex items-center gap-sm h-10 px-gutter-lg rounded-full bg-ink-primary text-on-ink-primary font-label text-label-md hover:bg-on-surface/90 transition-colors">Sign in</button>
                    <Link to="/lists" className="inline-flex items-center gap-sm h-10 px-gutter-lg rounded-full border border-border/70 bg-surface-elevated/50 text-on-surface font-label text-label-md hover:border-border-strong transition-colors">Browse directory</Link>
                  </div>
                </div>
              ) : submitted ? (
                <div className="py-10 text-center max-w-md mx-auto">
                  <div className="w-12 h-12 rounded-xl bg-electric-blue/10 border border-electric-blue/30 text-electric-blue flex items-center justify-center mx-auto mb-gutter-md">
                    <Check className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <h2 className="font-headline text-headline-sm text-on-surface mb-2">Submission received</h2>
                  <p className="font-body text-body-sm text-on-surface-secondary mb-gutter-lg">
                    <span className="text-on-surface">{form.name}</span> is live on WebAtlas Showcase now.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-gutter-sm">
                    <button type="button" onClick={() => { setForm(initial); setSubmitted(false); }} className="inline-flex items-center gap-sm h-10 px-gutter-lg rounded-full border border-border/70 bg-surface-elevated/50 text-on-surface font-label text-label-md hover:border-border-strong transition-colors">Submit another</button>
                    <Link to="/lists" className="inline-flex items-center gap-sm h-10 px-gutter-lg rounded-full bg-ink-primary text-on-ink-primary font-label text-label-md hover:bg-on-surface/90 transition-colors">Browse directory</Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="space-y-gutter-lg" noValidate>
                  <Field label="Website name" htmlFor="name" error={errors.name} required>
                    <input id="name" name="name" value={form.name} onChange={onChange} placeholder="e.g. Notion" className={inputClass(errors.name)} />
                  </Field>
                  <Field label="Website URL" htmlFor="url" error={errors.url} required>
                    <input id="url" name="url" value={form.url} onChange={onChange} placeholder="https://..." className={inputClass(errors.url)} />
                  </Field>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
                    <Field label="Category" htmlFor="category" error={errors.category} required>
                      <select id="category" name="category" value={form.category} onChange={onChange} className={inputClass(errors.category)}>
                        <option value="">Select a category</option>
                        <option value="ai-tools">AI Tools</option>
                        <option value="developer-tools">Developer Tools</option>
                        <option value="design-ui">Design & UI</option>
                        <option value="productivity">Productivity</option>
                        <option value="marketing">Marketing</option>
                        <option value="learning-courses">Learning</option>
                        <option value="no-code-builders">No-Code</option>
                        <option value="other">Other</option>
                      </select>
                    </Field>
                    <Field label="Pricing" htmlFor="pricing">
                      <select id="pricing" name="pricing" value={form.pricing} onChange={onChange} className={inputClass(false)}>
                        <option value="Free">Free</option>
                        <option value="Freemium">Freemium</option>
                        <option value="Paid">Paid</option>
                        <option value="Open Source">Open Source</option>
                      </select>
                    </Field>
                  </div>
                  <Field label="Short description" htmlFor="description" error={errors.description} required hint="What does it do, and who is it for?">
                    <textarea id="description" name="description" value={form.description} onChange={onChange} rows={4} placeholder="Describe what the product does..." className={`${inputClass(errors.description)} h-auto py-3 resize-y min-h-[120px]`} />
                  </Field>
                  <Field label="Email (optional)" htmlFor="email" error={errors.email} hint="Only if you want a note when it's reviewed.">
                    <input id="email" name="email" type="email" value={form.email} onChange={onChange} placeholder="you@example.com" className={inputClass(errors.email)} />
                  </Field>
                  {submitError && <p className="font-body text-body-sm text-red-400">{submitError}</p>}
                  <div className="pt-2 flex items-center gap-gutter-md">
                    <button type="submit" disabled={loading} className="inline-flex items-center justify-center gap-sm h-10 px-gutter-xl rounded-full bg-ink-primary text-on-ink-primary hover:bg-on-surface/90 font-label text-label-md transition-colors disabled:opacity-60">
                      <span>{loading ? 'Submitting...' : 'Submit website'}</span>
                      {!loading && <Send className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />}
                    </button>
                    <p className="font-body text-body-sm text-on-surface-secondary">Reviewed by hand.</p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

function Field({ label, htmlFor, error, required, hint, children }) {
  return (
    <div className="space-y-2">
      <label htmlFor={htmlFor} className="font-label text-label-md text-on-surface block">
        {label} {required ? <span className="text-on-surface-secondary">*</span> : null}
      </label>
      {children}
      {hint && !error ? <p className="font-body text-body-sm text-on-surface-secondary">{hint}</p> : null}
      {error ? <p className="font-body text-body-sm text-red-400" role="alert">{error}</p> : null}
    </div>
  );
}

function inputClass(error) {
  return `w-full h-11 px-4 bg-surface-elevated/50 border rounded-lg font-body text-body-sm text-on-surface placeholder:text-on-surface-secondary/60 focus:outline-none focus:border-electric-blue transition-colors ${error ? 'border-red-400/70' : 'border-border/70'}`;
}
