import { useState, useRef, type FormEvent } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Mail,
  Phone,
  MessageCircle,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Clock,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { SERVICE_CATEGORIES, SITE_CONFIG } from '../data/siteData';
import { usePageSeo } from '../hooks/usePageSeo';

interface FormState {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  description: string;
  website: string; // Honeypot spam trap
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  service?: string;
  description?: string;
}

const BUDGET_OPTIONS = [
  'Prefer not to say',
  'Under $5,000',
  '$5,000 – $15,000',
  '$15,000 – $35,000',
  '$35,000 – $75,000',
  '$75,000+',
];

export function ContactPage() {
  usePageSeo({
    title: 'Contact Us | Get a Free Consultation – ROCKTECH',
    description:
      'Request a free software development consultation or quotation from ROCKTECH. Reach us via our secure form, WhatsApp, email, or phone.',
    path: '/contact',
  });

  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') || '';

  const [form, setForm] = useState<FormState>({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    service: initialService,
    budget: '',
    description: '',
    website: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const mountedAtRef = useRef<number>(Date.now());

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(
    `Hello ROCKTECH, my name is ${form.fullName || '[Your Name]'}. I would like to discuss ${
      form.service || 'a software project'
    }.`
  )}`;

  const validate = (): FormErrors => {
    const errs: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      errs.fullName = 'Please enter your full name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(form.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (form.phone.trim() && !/^[+\d()\s-]{7,22}$/.test(form.phone.trim())) {
      errs.phone = 'Please enter a valid phone number.';
    }
    if (!form.service.trim()) {
      errs.service = 'Please select the service you need.';
    }
    if (!form.description.trim() || form.description.trim().length < 15) {
      errs.description = 'Please share a brief project description (at least 15 characters).';
    }
    return errs;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatusMessage('');

    // Spam protection: honeypot field + minimum interaction timing
    if (form.website.trim().length > 0 || Date.now() - mountedAtRef.current < 1500) {
      setStatus('success');
      setStatusMessage('Thank you! Your inquiry has been received.');
      return;
    }

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setStatus('error');
      setStatusMessage('Please review the highlighted fields and try again.');
      return;
    }

    setStatus('submitting');

    try {
      const payload = {
        fullName: form.fullName.trim(),
        companyName: form.companyName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        service: form.service.trim(),
        budget: form.budget || 'Not specified',
        description: form.description.trim(),
        submittedAt: new Date().toISOString(),
        source: 'ROCKTECH Corporate Website',
      };

      if (SITE_CONFIG.contactEndpoint) {
        const res = await fetch(SITE_CONFIG.contactEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) {
          throw new Error('Submission endpoint returned an error.');
        }
        setStatus('success');
        setStatusMessage(
          'Thank you for reaching out! Your project inquiry has been submitted securely. Our team will respond within 1 business day.'
        );
      } else {
        // Safe local preview fallback when no backend/email webhook endpoint is configured yet
        await new Promise((resolve) => setTimeout(resolve, 650));
        setStatus('success');
        setStatusMessage(
          'Inquiry validated and captured in preview mode. Connect VITE_CONTACT_FORM_ENDPOINT in your environment variables to route live email notifications, or click WhatsApp / Email to contact us instantly.'
        );
      }

      setForm({
        fullName: '',
        companyName: '',
        email: '',
        phone: '',
        service: '',
        budget: '',
        description: '',
        website: '',
      });
      setErrors({});
    } catch {
      setStatus('error');
      setStatusMessage(
        `We could not send your inquiry right now. Please try again or reach us directly at ${SITE_CONFIG.email} or via WhatsApp.`
      );
    }
  };

  const inputClass = (hasError?: string) =>
    `w-full px-4 py-3 rounded-xl bg-[#090d13] border ${
      hasError ? 'border-rose-500/80' : 'border-white/12 focus:border-[#f8d30f]'
    } text-[14.5px] text-white placeholder:text-slate-500 focus:outline-none transition-colors`;

  return (
    <div className="bg-[#050608] text-white">
      <PageHero
        eyebrow="Contact Us"
        title="Have an Idea? Let's Build It Together."
        description="Tell us about your project, goals, and timeline. Request a free consultation, technical estimate, or architecture review."
      />

      <section className="py-16 sm:py-24 max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-9 rounded-3xl bg-[#0c1118] border border-white/[0.09] shadow-2xl">
              <div className="mb-7">
                <h2 className="text-2xl font-bold text-white mb-1.5">
                  Request a Free Consultation
                </h2>
                <p className="text-[14px] text-slate-400">
                  Fields marked with <span className="text-[#f8d30f]">*</span> are required. Your details are kept confidential.
                </p>
              </div>

              {status === 'success' && (
                <div
                  role="status"
                  className="mb-6 p-4 rounded-xl bg-emerald-500/12 border border-emerald-400/35 flex items-start gap-3 text-emerald-200 text-[14px]"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>{statusMessage}</div>
                </div>
              )}

              {status === 'error' && statusMessage && (
                <div
                  role="alert"
                  className="mb-6 p-4 rounded-xl bg-rose-500/12 border border-rose-400/35 flex items-start gap-3 text-rose-200 text-[14px]"
                >
                  <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  <div>{statusMessage}</div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Leave blank</label>
                  <input
                    id="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={(e) => setForm({ ...form, website: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="fullName" className="block text-[13px] font-semibold text-slate-200 mb-2">
                      Full Name <span className="text-[#f8d30f]">*</span>
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      placeholder="Alex Rivera"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className={inputClass(errors.fullName)}
                      required
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-[12px] text-rose-400">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="companyName" className="block text-[13px] font-semibold text-slate-200 mb-2">
                      Company Name
                    </label>
                    <input
                      id="companyName"
                      type="text"
                      placeholder="Acme Corporation"
                      value={form.companyName}
                      onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                      className={inputClass()}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="email" className="block text-[13px] font-semibold text-slate-200 mb-2">
                      Email Address <span className="text-[#f8d30f]">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder="alex@company.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className={inputClass(errors.email)}
                      required
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-[12px] text-rose-400">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-[13px] font-semibold text-slate-200 mb-2">
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className={inputClass(errors.phone)}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-[12px] text-rose-400">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="service" className="block text-[13px] font-semibold text-slate-200 mb-2">
                      Service Required <span className="text-[#f8d30f]">*</span>
                    </label>
                    <select
                      id="service"
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className={inputClass(errors.service)}
                      required
                    >
                      <option value="">Select a service...</option>
                      {SERVICE_CATEGORIES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      {initialService &&
                        !SERVICE_CATEGORIES.some((s) => s.title === initialService) && (
                          <option value={initialService}>{initialService}</option>
                        )}
                      <option value="Software Consulting & Discovery">
                        Software Consulting & Discovery
                      </option>
                    </select>
                    {errors.service && (
                      <p className="mt-1.5 text-[12px] text-rose-400">{errors.service}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="budget" className="block text-[13px] font-semibold text-slate-200 mb-2">
                      Project Budget <span className="text-slate-500 font-normal">(Optional)</span>
                    </label>
                    <select
                      id="budget"
                      value={form.budget}
                      onChange={(e) => setForm({ ...form, budget: e.target.value })}
                      className={inputClass()}
                    >
                      <option value="">Select estimated budget...</option>
                      {BUDGET_OPTIONS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="description" className="block text-[13px] font-semibold text-slate-200 mb-2">
                    Project Description <span className="text-[#f8d30f]">*</span>
                  </label>
                  <textarea
                    id="description"
                    rows={5}
                    placeholder="Share your goals, key features, target users, or preferred timeline..."
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className={inputClass(errors.description)}
                    required
                  />
                  {errors.description && (
                    <p className="mt-1.5 text-[12px] text-rose-400">{errors.description}</p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <div className="flex items-center gap-2 text-[12px] text-slate-400">
                    <ShieldCheck className="w-4 h-4 text-[#38a5ff] shrink-0" />
                    <span>Protected form with spam guard & validation.</span>
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#f8d30f] hover:bg-[#ffe138] disabled:opacity-60 text-[#050608] text-[14.5px] font-bold transition-all cursor-pointer"
                  >
                    {status === 'submitting' ? 'Sending...' : 'Submit Project Inquiry'}
                    <Send className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-[12px] text-slate-500 pt-1">
                  By submitting this form, you agree to our{' '}
                  <Link to="/privacy-policy" className="text-slate-300 underline hover:text-[#f8d30f]">
                    Privacy Policy
                  </Link>
                  .
                </p>
              </form>
            </div>
          </div>

          {/* Direct Contact Channels & Maps Slot */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-7 rounded-3xl bg-[#0c1118] border border-white/[0.09] space-y-6">
              <h3 className="text-xl font-bold text-white">Direct Contact Channels</h3>

              <div className="space-y-4">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.07] transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#006bc6]/20 text-[#38a5ff] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[12px] uppercase tracking-wider text-slate-400 font-semibold">
                      Business Email
                    </div>
                    <div className="text-[15px] font-semibold text-white mt-0.5">
                      {SITE_CONFIG.email}
                    </div>
                  </div>
                </a>

                <a
                  href={`tel:${SITE_CONFIG.phone.replace(/[^\d+]/g, '')}`}
                  className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.07] transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#006bc6]/20 text-[#38a5ff] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[12px] uppercase tracking-wider text-slate-400 font-semibold">
                      Phone Contact
                    </div>
                    <div className="text-[15px] font-semibold text-white mt-0.5">
                      {SITE_CONFIG.phone}
                    </div>
                  </div>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-4 rounded-xl bg-[#25D366]/10 hover:bg-[#25D366]/18 border border-[#25D366]/30 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#25D366]/20 text-[#25D366] flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[12px] uppercase tracking-wider text-emerald-300 font-semibold">
                      WhatsApp Instant Chat
                    </div>
                    <div className="text-[14.5px] font-semibold text-white mt-0.5">
                      Start a direct WhatsApp consultation →
                    </div>
                  </div>
                </a>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/[0.07]">
                  <div className="w-10 h-10 rounded-lg bg-white/[0.06] text-[#38a5ff] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[12px] uppercase tracking-wider text-slate-400 font-semibold">
                      Office Address
                    </div>
                    <div className="text-[14.5px] font-semibold text-white mt-0.5">
                      {SITE_CONFIG.officeAddress}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/[0.07]">
                  <div className="w-10 h-10 rounded-lg bg-white/[0.06] text-[#f8d30f] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[12px] uppercase tracking-wider text-slate-400 font-semibold">
                      Response Window
                    </div>
                    <div className="text-[14.5px] text-slate-200 mt-0.5">
                      Within 1 business day for consultations & quotes.
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps Integration Slot */}
            <div className="rounded-3xl overflow-hidden bg-[#0c1118] border border-white/[0.09]">
              {SITE_CONFIG.mapsEmbedUrl ? (
                <iframe
                  src={SITE_CONFIG.mapsEmbedUrl}
                  title="ROCKTECH Office Location"
                  className="w-full h-64 border-0 grayscale contrast-125 opacity-90"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="p-7 text-center space-y-3 bg-gradient-to-br from-[#0e1520] to-[#080c12]">
                  <div className="w-12 h-12 mx-auto rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center text-[#f8d30f]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <h4 className="text-[16px] font-bold text-white">Our Office</h4>
                  <p className="text-[14.5px] font-medium text-slate-200 max-w-xs mx-auto leading-relaxed">
                    {SITE_CONFIG.officeAddress}
                  </p>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      SITE_CONFIG.officeAddress
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-white/[0.08] hover:bg-[#f8d30f] hover:text-[#050608] border border-white/12 text-[13px] font-semibold text-white transition-colors"
                  >
                    Open in Google Maps
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

