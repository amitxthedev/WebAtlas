import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SEO from '../components/SEO';

const sections = [
  {
    title: 'What WebAtlas is',
    body: [
      'WebAtlas is an editorial directory of useful websites, tools, and communities. This policy explains what information we collect when you use WebAtlas and how we handle it.',
      'We aim to collect as little personal information as possible.',
    ],
  },
  {
    title: 'Information you provide',
    body: [
      'Resource submissions: If you submit a resource, we collect the information you provide (such as the site name, URL, category, description, and optional contact email) so we can review and manage the submission.',
      'Contact messages: If you contact us, we receive the information you include in your message (such as your name, email address, and message content).',
    ],
  },
  {
    title: 'Account information (Google Sign-In)',
    body: [
      'If you choose to sign in, WebAtlas uses Google Sign-In. When you authenticate with Google, we receive basic profile information provided by Google, such as your name, email address, and profile picture.',
      'We use this information to create and maintain your WebAtlas account session, show your signed-in state, and (for authorized accounts) enable admin access.',
    ],
  },
  {
    title: 'Cookies and local storage',
    body: [
      'WebAtlas uses local storage and similar browser technologies to keep the site working and remember your choices. For example, we store your cookie consent preferences and, if you sign in, an authentication token to keep you signed in.',
      'Optional analytics or marketing technologies are only loaded when you give consent through the cookie preferences controls. You can change your choices at any time.',
    ],
  },
  {
    title: 'How we use information',
    body: [
      'We use information to operate the directory, review submissions, respond to messages, maintain account sessions, prevent abuse, and improve the quality of the catalog.',
      'We do not sell your personal information.',
    ],
  },
  {
    title: 'Third-party services',
    body: [
      'WebAtlas may link to third-party websites and services. When you visit an external site, their own policies apply.',
      'If you sign in with Google, Google processes authentication according to its own terms and privacy policy.',
    ],
  },
  {
    title: 'Data retention',
    body: [
      'We keep submission and account information for as long as needed to operate WebAtlas, review submissions, maintain security, and comply with applicable obligations. You can request deletion of your account-related information by contacting us.',
    ],
  },
  {
    title: 'Your choices',
    body: [
      'You can browse most of WebAtlas without signing in. You can manage cookie preferences from the footer “Cookie Settings” link or the Cookie Policy page. You can also sign out of your account at any time.',
    ],
  },
  {
    title: 'Contact',
    body: [
      'For privacy-related questions or requests, contact us at hello@webatlas.directory.',
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="bg-surface">
      <SEO title="Privacy Policy" description="WebAtlas privacy policy." path="/privacy" noindex={false} />
      <div className="border-t border-b border-dashed border-border/80 rounded-t-3xl bg-black">
        <div className="max-w-7xl mx-auto px-md sm:px-lg lg:px-xl py-2xl lg:py-3xl">
          <nav aria-label="Breadcrumb" className="mb-lg">
            <Link to="/" className="group inline-flex items-center gap-xs px-md py-1.5 rounded-full border border-border bg-surface text-text-secondary hover:text-on-surface hover:border-text-muted font-label text-label-md transition-colors duration-[150ms]">
              <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-[150ms] group-hover:-translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
              <span>Home</span>
            </Link>
          </nav>

          <div className="max-w-3xl mb-xl space-y-md">
            <p className="font-mono text-mono-xs text-primary uppercase tracking-wider">Legal</p>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-background tracking-tight">Privacy Policy</h1>
            <p className="font-body text-body-md text-text-secondary max-w-2xl">
              How WebAtlas handles information when you browse, sign in, or submit a resource.
            </p>
            <p className="font-mono text-mono-xs text-text-muted">Last updated: December 19, 2026</p>
          </div>

          <div className="max-w-3xl space-y-0 border border-dashed border-border/80 rounded-2xl overflow-hidden bg-surface/20">
            {sections.map((section, idx) => (
              <section key={section.title} className={`p-lg sm:p-xl ${idx !== sections.length - 1 ? 'border-b border-dashed border-border/80' : ''}`}>
                <h2 className="font-display text-headline-sm text-on-background mb-sm">{section.title}</h2>
                <div className="space-y-sm">
                  {section.body.map((para) => (
                    <p key={para} className="font-body text-body-sm text-text-secondary leading-relaxed">{para}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="max-w-3xl mt-lg flex flex-wrap gap-md font-body text-body-sm">
            <Link to="/terms" className="text-primary hover:underline underline-offset-4">Terms of Use</Link>
            <Link to="/cookies" className="text-primary hover:underline underline-offset-4">Cookie Policy</Link>
            <Link to="/contact" className="text-primary hover:underline underline-offset-4">Contact</Link>
          </div>
        </div>
      </div>
    </main>
  );
}
