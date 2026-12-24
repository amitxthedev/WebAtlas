import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Mail, MessageSquarePlus, Send } from 'lucide-react';
import SEO from '../components/SEO';

const CONTACT_EMAIL = 'hello@webatlas.directory';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General inquiry');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');

  function onSubmit(e) {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();
    if (!cleanName || !cleanEmail || !cleanMessage) {
      setStatus('Please fill in your name, email, and message.');
      return;
    }
    const mailSubject = encodeURIComponent(`[WebAtlas] ${subject}`);
    const mailBody = encodeURIComponent(`Name: ${cleanName}\nEmail: ${cleanEmail}\n\n${cleanMessage}`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${mailSubject}&body=${mailBody}`;
    setStatus('Your email client should open with the message ready to send.');
  }

  return (
    <main className="bg-surface">
      <SEO title="Contact" description="Contact the WebAtlas team with feedback, suggestions, or resource submissions." path="/contact" noindex={false} />
      <div className="border-t border-b border-dashed border-border/80 rounded-t-3xl bg-black">
        <div className="max-w-7xl mx-auto px-md sm:px-lg lg:px-xl py-2xl lg:py-3xl">
          <nav aria-label="Breadcrumb" className="mb-lg">
            <Link to="/" className="group inline-flex items-center gap-xs px-md py-1.5 rounded-full border border-border bg-surface text-text-secondary hover:text-on-surface hover:border-text-muted font-label text-label-md transition-colors duration-[150ms]">
              <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-[150ms] group-hover:-translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
              <span>Home</span>
            </Link>
          </nav>

          <div className="max-w-3xl space-y-md mb-2xl">
            <p className="font-mono text-mono-xs text-primary uppercase tracking-wider">Contact</p>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-background tracking-tight text-balance">Get in touch.</h1>
            <p className="font-body text-body-lg text-text-secondary text-pretty max-w-2xl">
              Have a question, a correction, or a site worth sharing? We read every message. For resource suggestions, the submission form is the fastest route.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
            <div className="lg:col-span-7">
              <form onSubmit={onSubmit} className="border border-dashed border-border/80 rounded-2xl bg-surface/30 p-lg sm:p-xl space-y-md">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                  <label className="block space-y-1.5">
                    <span className="font-label text-label-md text-on-surface">Name</span>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full h-11 px-md rounded-xl bg-background border border-border text-on-surface font-body text-body-sm placeholder:text-text-muted focus:outline-none focus:border-primary/60 transition-colors"
                      autoComplete="name"
                      required
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="font-label text-label-md text-on-surface">Email</span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full h-11 px-md rounded-xl bg-background border border-border text-on-surface font-body text-body-sm placeholder:text-text-muted focus:outline-none focus:border-primary/60 transition-colors"
                      autoComplete="email"
                      required
                    />
                  </label>
                </div>

                <label className="block space-y-1.5">
                  <span className="font-label text-label-md text-on-surface">Subject</span>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full h-11 px-md rounded-xl bg-background border border-border text-on-surface font-body text-body-sm focus:outline-none focus:border-primary/60 transition-colors"
                  >
                    <option>General inquiry</option>
                    <option>Resource suggestion</option>
                    <option>Correction or broken link</option>
                    <option>Partnership or press</option>
                    <option>Privacy or data request</option>
                  </select>
                </label>

                <label className="block space-y-1.5">
                  <span className="font-label text-label-md text-on-surface">Message</span>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us what's on your mind..."
                    rows={6}
                    className="w-full px-md py-3 rounded-xl bg-background border border-border text-on-surface font-body text-body-sm placeholder:text-text-muted focus:outline-none focus:border-primary/60 transition-colors resize-y min-h-[140px]"
                    required
                  />
                </label>

                <div className="flex flex-col sm:flex-row sm:items-center gap-md pt-xs">
                  <button type="submit" className="group inline-flex items-center justify-center gap-sm bg-primary text-on-primary hover:bg-primary-hover pl-md pr-1.5 py-2 rounded-full font-label text-label-md shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] transition-all duration-[150ms] self-start">
                    <span>Send message</span>
                    <span className="w-6 h-6 rounded-full bg-on-primary text-primary flex items-center justify-center shrink-0 transition-transform duration-[150ms] group-hover:translate-x-0.5">
                      <Send className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                    </span>
                  </button>
                  {status && <p className="font-mono text-mono-xs text-text-secondary">{status}</p>}
                </div>
              </form>
            </div>

            <div className="lg:col-span-5 space-y-md">
              <div className="rounded-2xl border border-border bg-surface p-lg space-y-sm">
                <div className="w-10 h-10 rounded-xl bg-surface-elevated border border-border flex items-center justify-center text-primary">
                  <Mail className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h2 className="font-display text-headline-sm text-on-surface">Email directly</h2>
                <p className="font-body text-body-sm text-text-secondary">Prefer your own mail client? Write to us anytime.</p>
                <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex font-mono text-mono-xs text-primary hover:underline underline-offset-4 break-all">{CONTACT_EMAIL}</a>
              </div>

              <div className="rounded-2xl border border-border bg-surface p-lg space-y-sm">
                <div className="w-10 h-10 rounded-xl bg-surface-elevated border border-border flex items-center justify-center text-primary">
                  <MessageSquarePlus className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h2 className="font-display text-headline-sm text-on-surface">Suggest a resource</h2>
                <p className="font-body text-body-sm text-text-secondary">The best way to get a site listed is through our submission form. It goes straight into the review queue.</p>
                <Link to="/submit" className="inline-flex items-center gap-xs font-label text-label-md text-primary hover:underline underline-offset-4">
                  <span>Submit a resource</span>
                  <ArrowLeft className="w-3.5 h-3.5 rotate-180" strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>

              <div className="rounded-2xl border border-dashed border-border/80 bg-surface/20 p-lg">
                <p className="font-mono text-mono-xs text-text-muted uppercase tracking-wider mb-2">A small note</p>
                <p className="font-body text-body-sm text-text-secondary leading-relaxed">
                  WebAtlas is an independent, editorial project. We may take a little time to reply, but we do read every message.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
