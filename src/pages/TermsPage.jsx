import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SEO from '../components/SEO';

const sections = [
  {
    title: 'Using WebAtlas',
    body: [
      'WebAtlas provides a curated directory of websites, tools, and communities for informational and discovery purposes. By using the site, you agree to use it lawfully and respectfully.',
      'We may update, remove, or reorganize content at any time as the directory evolves.',
    ],
  },
  {
    title: 'Accounts',
    body: [
      'You may sign in using Google Sign-In. You are responsible for activity performed through your account and for maintaining access to your Google account.',
      'We may suspend or restrict access if an account is used to abuse the service, attempt unauthorized access, or harm the integrity of the directory.',
    ],
  },
  {
    title: 'Submissions and user content',
    body: [
      'When you submit a resource or send a message, you confirm that the information you provide is accurate to the best of your knowledge and does not violate applicable laws or third-party rights.',
      'By submitting a resource suggestion, you grant WebAtlas permission to review, edit for clarity, categorize, and publish the submitted information (such as name, URL, description, and category) as part of the directory.',
    ],
  },
  {
    title: 'Editorial discretion',
    body: [
      'WebAtlas is curated. We decide which resources are listed, how they are described, and where they appear. Submission does not guarantee inclusion.',
      'We may remove or update listings that are broken, unsafe, misleading, low quality, or no longer a good fit.',
    ],
  },
  {
    title: 'External links',
    body: [
      'WebAtlas links to third-party websites. We do not control those sites and are not responsible for their content, availability, policies, or practices. Visiting external links is at your own discretion.',
    ],
  },
  {
    title: 'No warranties',
    body: [
      'WebAtlas is provided on an “as is” and “as available” basis. We make reasonable efforts to keep listings accurate and useful, but we do not guarantee completeness, availability, or fitness for a particular purpose.',
    ],
  },
  {
    title: 'Limitation of liability',
    body: [
      'To the fullest extent permitted by law, WebAtlas and its maintainers are not liable for indirect, incidental, or consequential damages arising from your use of the site or reliance on directory listings.',
    ],
  },
  {
    title: 'Changes to these terms',
    body: [
      'We may update these terms from time to time. Continued use of WebAtlas after changes means you accept the updated terms.',
    ],
  },
  {
    title: 'Contact',
    body: [
      'Questions about these terms? Contact hello@webatlas.directory.',
    ],
  },
];

export default function TermsPage() {
  return (
    <main className="bg-surface">
      <SEO title="Terms of Service" description="WebAtlas terms of service." path="/terms" noindex={false} />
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
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-background tracking-tight">Terms of Use</h1>
            <p className="font-body text-body-md text-text-secondary max-w-2xl">
              The ground rules for using WebAtlas and submitting resources to the directory.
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
            <Link to="/privacy" className="text-primary hover:underline underline-offset-4">Privacy Policy</Link>
            <Link to="/cookies" className="text-primary hover:underline underline-offset-4">Cookie Policy</Link>
            <Link to="/contact" className="text-primary hover:underline underline-offset-4">Contact</Link>
          </div>
        </div>
      </div>
    </main>
  );
}
