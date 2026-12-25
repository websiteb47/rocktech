import { PageHero } from '../components/PageHero';
import { SITE_CONFIG } from '../data/siteData';
import { usePageSeo } from '../hooks/usePageSeo';

export function PrivacyPolicyPage() {
  usePageSeo({
    title: 'Privacy Policy | ROCKTECH',
    description: 'Read how ROCKTECH collects, uses, stores, and protects your business inquiry and website usage data.',
    path: '/privacy-policy',
  });

  return (
    <div className="bg-[#050608] text-white">
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="Effective Date: January 1, 2026 — How ROCKTECH handles and safeguards information shared through our website."
      />

      <section className="py-16 sm:py-20 max-w-4xl mx-auto px-5 sm:px-6 lg:px-10 space-y-10 text-slate-300 text-[15px] leading-relaxed">
        <div className="space-y-3">
          <h2 className="text-xl font-bold text-white">1. Information We Collect</h2>
          <p>
            When you submit an inquiry or consultation request through our contact form, we may
            collect your full name, company name, email address, phone number, selected service,
            optional project budget range, and project description.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-bold text-white">2. How We Use Your Information</h2>
          <p>
            Information you provide is used strictly to respond to your inquiry, prepare requested
            proposals or technical consultations, improve service delivery, and maintain security
            against automated spam or abuse. We do not sell or rent your personal contact data to
            third parties.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-bold text-white">3. Analytics & Cookies</h2>
          <p>
            Our website may use essential technical storage and privacy-conscious analytics tools
            (such as Google Analytics, when configured) to understand aggregate traffic, page
            performance, and Core Web Vitals so we can continually improve visitor experience.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-bold text-white">4. Data Security</h2>
          <p>
            We apply industry-standard security controls including HTTPS transport encryption,
            strict input validation, anti-spam protection, environment-isolated secrets, and limited
            access controls for submitted inquiry data.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-bold text-white">5. Your Rights & Contact</h2>
          <p>
            You may request access to, correction of, or deletion of your submitted contact
            information at any time by emailing us at{' '}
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

