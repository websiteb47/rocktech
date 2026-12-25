import { PageHero } from '../components/PageHero';
import { SITE_CONFIG } from '../data/siteData';
import { usePageSeo } from '../hooks/usePageSeo';

export function TermsPage() {
  usePageSeo({
    title: 'Terms & Conditions | ROCKTECH',
    description: 'Terms and conditions governing use of the ROCKTECH corporate website and consultation inquiries.',
    path: '/terms-and-conditions',
  });

  return (
    <div className="bg-[#050608] text-white">
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        description="Effective Date: January 1, 2026 — Guidelines for accessing and using the ROCKTECH website."
      />

      <section className="py-16 sm:py-20 max-w-4xl mx-auto px-5 sm:px-6 lg:px-10 space-y-10 text-slate-300 text-[15px] leading-relaxed">
        <div className="space-y-3">
          <h2 className="text-xl font-bold text-white">1. Acceptance of Terms</h2>
          <p>
            By accessing or using this website, you agree to comply with these Terms & Conditions.
            If you disagree with any part of these terms, please refrain from using the website.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-bold text-white">2. Website Content & Proposals</h2>
          <p>
            Descriptions of services, solution blueprints, technology stacks, and portfolio
            showcases are provided for general informational purposes. Submitting a contact or
            quotation form does not constitute a binding contract; formal software engagements are
            governed by a mutually signed Statement of Work (SOW) or Master Services Agreement.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-bold text-white">3. Intellectual Property</h2>
          <p>
            The ROCKTECH name, logo, bespoke visuals, copy, layout, and source code presented on
            this website are protected by intellectual property laws and may not be reproduced,
            redistributed, or used commercially without written authorization.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-bold text-white">4. Acceptable Use</h2>
          <p>
            You agree not to submit unlawful, misleading, or malicious content through our forms,
            attempt unauthorized access to systems or APIs, or interfere with normal website
            availability.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-bold text-white">5. Limitation of Liability</h2>
          <p>
            While we strive to keep all content accurate and available, ROCKTECH makes no
            warranties regarding uninterrupted uptime or third-party links and is not liable for
            indirect damages resulting from use of this informational site.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-bold text-white">6. Contact</h2>
          <p>
            Questions regarding these terms may be sent to{' '}
            <a href={`mailto:${SITE_CONFIG.email}`} className="text-[#38a5ff] hover:text-[#f8d30f] underline">
              {SITE_CONFIG.email}
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}

