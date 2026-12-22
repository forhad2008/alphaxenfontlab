import React, {useEffect, useState} from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  MessageCircle,
  Sparkles,
  Store,
} from 'lucide-react';
import {PageHeader, type PageId} from '../components/PageHeader';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  type FontProduct,
  FOUNDRY_BANNER,
  FOUNDRY_BEHANCE_URL,
  FOUNDRY_DIRECTOR,
  FOUNDRY_EMAIL,
  FOUNDRY_LOGO,
  FOUNDRY_NAME,
  FOUNDRY_TAGLINE,
  FOUNDRY_URL,
  WHATSAPP_NUMBER_DISPLAY,
} from '../data/foundryData';

interface ContactPageProps {
  fonts: FontProduct[];
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (page: PageId) => void;
  selectedFont: string;
  onChangeFont: (fontTitle: string) => void;
  formSubmitted: boolean;
  onSetFormSubmitted: (submitted: boolean) => void;
  initialClientName?: string;
}

export function ContactPage({
  fonts,
  isDark,
  onToggleTheme,
  onNavigate,
  selectedFont,
  onChangeFont,
  formSubmitted,
  onSetFormSubmitted,
  initialClientName = '',
}: ContactPageProps) {
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);

  const [clientName, setClientName] = useState(initialClientName);
  const [clientContact, setClientContact] = useState('');
  const [licenseScope, setLicenseScope] = useState<'Custom / Extended License' | 'Bespoke Typeface'>(
    initialClientName ? 'Bespoke Typeface' : 'Custom / Extended License',
  );
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (initialClientName) {
      setClientName(initialClientName);
      setLicenseScope('Bespoke Typeface');
    }
  }, [initialClientName]);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(WHATSAPP_NUMBER_DISPLAY);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2200);
    } catch {
      setCopiedPhone(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(FOUNDRY_EMAIL);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(FOUNDRY_URL);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2200);
    } catch {
      setCopiedUrl(false);
    }
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = clientName.trim();
    const cleanContact = clientContact.trim();

    if (cleanName.length < 2) {
      setFormError('Please enter your full name or studio name.');
      return;
    }
    if (cleanContact.length < 5) {
      setFormError('Please enter a valid email or WhatsApp number.');
      return;
    }

    setFormError('');
    onSetFormSubmitted(true);
  };

  const inquiryMessage = `Hi ${FOUNDRY_DIRECTOR} (${FOUNDRY_NAME}), I am ${
    clientName.trim() || 'a designer'
  } (${clientContact.trim() || 'contact'}). I am reaching out regarding "${selectedFont}" — ${licenseScope}.`;

  const inquirySubject = `${FOUNDRY_NAME} Inquiry — ${selectedFont} (${licenseScope})`;

  return (
    <main className="bg-[#fafaf9] text-[#0a0a0a] dark:bg-[#0c0c0e] dark:text-[#f5f5f4] transition-colors duration-300 px-5 sm:px-10 md:px-14 pb-20 sm:pb-28">
      <PageHeader
        kicker="05. Contact &amp; Custom Licensing"
        titlePrefix="Connect with"
        titleAccent="Alphaxen"
        titleSuffix="Font Lab"
        description="Need extended app/broadcast seats, custom glyph extensions, or a bespoke wordmark? Reach founder Abdullaha Forhad via email or WhatsApp, or buy instantly on MyFonts."
        isDark={isDark}
        onToggleTheme={onToggleTheme}
        onBackHome={() => onNavigate('home')}
      />

      <section className="max-w-6xl mx-auto pt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div className="relative pb-9">
            <div className="rounded-xl overflow-hidden border border-black/10 dark:border-white/10 bg-neutral-100 dark:bg-neutral-900">
              <img
                src={FOUNDRY_BANNER}
                alt={`${FOUNDRY_NAME} studio banner`}
                referrerPolicy="no-referrer"
                className="w-full h-36 sm:h-44 object-cover"
              />
            </div>
            <div className="absolute left-4 bottom-0 flex items-end gap-3.5">
              <img
                src={FOUNDRY_LOGO}
                alt={`${FOUNDRY_NAME} profile logo`}
                referrerPolicy="no-referrer"
                className="w-20 h-20 sm:w-22 sm:h-22 rounded-full object-cover border-4 border-[#fafaf9] dark:border-[#0c0c0e] shadow-md bg-neutral-900 shrink-0"
              />
              <div className="pb-1">
                <p className="font-playfair italic text-lg text-black dark:text-white leading-tight">
                  {FOUNDRY_NAME}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <Sparkles
              className="w-5 h-5 text-[#1d4ed8] dark:text-[#60a5fa] mt-0.5 shrink-0"
              aria-hidden="true"
            />
            <div>
              <p className="text-xs text-black/55 dark:text-white/55">Creative Director &amp; Founder</p>
              <p className="mt-1 text-base font-medium text-black dark:text-white">
                {FOUNDRY_DIRECTOR}
              </p>
              <p className="mt-0.5 text-sm text-black/70 dark:text-white/70">
                {FOUNDRY_TAGLINE}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 border-t border-black/10 dark:border-white/10 pt-6">
            <Mail
              className="w-5 h-5 text-[#1d4ed8] dark:text-[#60a5fa] mt-0.5 shrink-0"
              aria-hidden="true"
            />
            <div className="w-full">
              <p className="text-xs text-black/55 dark:text-white/55">Studio Email</p>
              <p className="mt-1 text-base sm:text-lg font-medium text-black dark:text-white break-all">
                {FOUNDRY_EMAIL}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                <a
                  href={buildMailtoUrl(inquirySubject, inquiryMessage)}
                  className="inline-flex items-center gap-2 bg-[#1d4ed8] hover:bg-[#1e40af] text-white text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Email Studio</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 border border-black/20 hover:bg-black/5 text-black dark:border-white/20 dark:hover:bg-white/10 dark:text-white text-xs sm:text-sm font-medium px-4 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-4 h-4 text-[#1d4ed8] dark:text-[#60a5fa]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3.5 border-t border-black/10 dark:border-white/10 pt-6">
            <MessageCircle
              className="w-5 h-5 text-[#1d4ed8] dark:text-[#60a5fa] mt-0.5 shrink-0"
              aria-hidden="true"
            />
            <div>
              <p className="text-xs text-black/55 dark:text-white/55">Direct WhatsApp</p>
              <p className="mt-1 text-lg font-medium text-black dark:text-white tabular-nums whitespace-nowrap">
                {WHATSAPP_NUMBER_DISPLAY}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <a
                  href={buildWhatsAppUrl(
                    `Hi ${FOUNDRY_NAME}, I would like to inquire about custom licensing.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#0a0a0a] hover:bg-[#1d4ed8] text-white dark:bg-white dark:text-[#0a0a0a] dark:hover:bg-[#2563eb] dark:hover:text-white text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Message on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="inline-flex items-center gap-2 border border-black/20 hover:bg-black/5 text-black dark:border-white/20 dark:hover:bg-white/10 dark:text-white text-xs sm:text-sm font-medium px-4 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedPhone ? (
                    <>
                      <Check className="w-4 h-4 text-[#1d4ed8] dark:text-[#60a5fa]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copy Number</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3.5 border-t border-black/10 dark:border-white/10 pt-6">
            <Store
              className="w-5 h-5 text-[#1d4ed8] dark:text-[#60a5fa] mt-0.5 shrink-0"
              aria-hidden="true"
            />
            <div className="w-full">
              <p className="text-xs text-black/55 dark:text-white/55">Official Store &amp; Portfolio</p>
              <p className="mt-1 text-base font-medium text-black dark:text-white">
                MyFonts &amp; Behance
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                <a
                  href={FOUNDRY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-black/20 hover:border-[#1d4ed8] hover:text-[#1d4ed8] text-black dark:border-white/20 dark:hover:border-[#60a5fa] dark:hover:text-[#60a5fa] dark:text-white text-xs font-medium px-4 py-2 rounded-full transition-colors whitespace-nowrap shrink-0"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#1d4ed8] dark:text-[#60a5fa]" aria-hidden="true" />
                  <span>MyFonts Store</span>
                </a>
                <a
                  href={FOUNDRY_BEHANCE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-black/20 hover:border-[#1d4ed8] hover:text-[#1d4ed8] text-black dark:border-white/20 dark:hover:border-[#60a5fa] dark:hover:text-[#60a5fa] dark:text-white text-xs font-medium px-4 py-2 rounded-full transition-colors whitespace-nowrap shrink-0"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#1d4ed8] dark:text-[#60a5fa]" aria-hidden="true" />
                  <span>Behance</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyUrl}
                  className="inline-flex items-center gap-1.5 border border-black/15 hover:bg-black/5 text-black/80 dark:border-white/15 dark:hover:bg-white/10 dark:text-white/80 text-xs font-medium px-3.5 py-2 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedUrl ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#1d4ed8] dark:text-[#60a5fa]" aria-hidden="true" />
                      <span>URL Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy Store URL</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-black/10 bg-white dark:border-white/10 dark:bg-[#121215] p-6 sm:p-9 transition-colors">
          <h2 className="text-2xl font-medium text-black dark:text-white">
            Custom Type &amp; Licensing Inquiry
          </h2>
          <p className="mt-1.5 text-sm text-black/70 dark:text-white/70">
            Select a typeface and license need below to prepare a direct WhatsApp or email brief for {FOUNDRY_DIRECTOR}.
          </p>

          {formSubmitted ? (
            <div className="mt-6 rounded-xl border border-black/10 bg-[#fafaf9] dark:border-white/10 dark:bg-white/[0.03] p-6">
              <div className="flex items-center gap-2.5 text-base font-medium text-black dark:text-white">
                <Check className="w-5 h-5 text-[#1d4ed8] dark:text-[#60a5fa]" aria-hidden="true" />
                <span>Inquiry Brief Ready</span>
              </div>
              <p className="mt-2 text-sm text-black/75 dark:text-white/75 leading-relaxed">
                Your message for <span className="text-black dark:text-white font-medium">{selectedFont}</span> ({licenseScope}) is ready to send via WhatsApp (
                <span className="text-black dark:text-white tabular-nums whitespace-nowrap">
                  {WHATSAPP_NUMBER_DISPLAY}
                </span>
                ) or email (
                <span className="text-black dark:text-white">{FOUNDRY_EMAIL}</span>).
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={buildWhatsAppUrl(inquiryMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#1d4ed8] hover:bg-[#1e40af] text-white text-sm font-medium px-6 py-3 rounded-full transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Send via WhatsApp</span>
                </a>
                <a
                  href={buildMailtoUrl(inquirySubject, inquiryMessage)}
                  className="inline-flex items-center gap-2 border border-black/20 hover:bg-black/5 text-black dark:border-white/20 dark:hover:bg-white/10 dark:text-white text-sm font-medium px-5 py-3 rounded-full transition-colors whitespace-nowrap shrink-0"
                >
                  <Mail className="w-4 h-4 text-[#1d4ed8] dark:text-[#60a5fa]" aria-hidden="true" />
                  <span>Send via Email</span>
                </a>
                <button
                  type="button"
                  onClick={() => onSetFormSubmitted(false)}
                  className="text-xs sm:text-sm font-medium text-black/65 hover:text-black dark:text-white/65 dark:hover:text-white underline underline-offset-4 cursor-pointer px-2"
                >
                  Edit Details
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleInquirySubmit} className="mt-6 space-y-5" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="client-name"
                    className="block text-xs font-medium text-black/75 dark:text-white/75 mb-2"
                  >
                    Your Name / Studio
                  </label>
                  <input
                    id="client-name"
                    type="text"
                    value={clientName}
                    onChange={(e) => {
                      setClientName(e.target.value);
                      if (formError) setFormError('');
                    }}
                    placeholder="Alex Morgan · Studio North"
                    className="w-full rounded-xl bg-[#fafaf9] border border-black/20 px-4 py-3 text-sm text-black placeholder:text-black/40 focus:outline-none focus:border-[#1d4ed8] dark:bg-white/[0.06] dark:border-white/20 dark:text-white dark:placeholder:text-white/40 dark:focus:border-[#60a5fa]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="client-contact"
                    className="block text-xs font-medium text-black/75 dark:text-white/75 mb-2"
                  >
                    Email or WhatsApp
                  </label>
                  <input
                    id="client-contact"
                    type="text"
                    value={clientContact}
                    onChange={(e) => {
                      setClientContact(e.target.value);
                      if (formError) setFormError('');
                    }}
                    placeholder="you@studio.com"
                    className="w-full rounded-xl bg-[#fafaf9] border border-black/20 px-4 py-3 text-sm text-black placeholder:text-black/40 focus:outline-none focus:border-[#1d4ed8] dark:bg-white/[0.06] dark:border-white/20 dark:text-white dark:placeholder:text-white/40 dark:focus:border-[#60a5fa]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="font-select"
                  className="block text-xs font-medium text-black/75 dark:text-white/75 mb-2"
                >
                  Select Typeface
                </label>
                <select
                  id="font-select"
                  value={selectedFont}
                  onChange={(e) => onChangeFont(e.target.value)}
                  className="w-full rounded-xl bg-[#fafaf9] border border-black/20 px-4 py-3 text-sm text-black focus:outline-none focus:border-[#1d4ed8] dark:bg-[#141418] dark:border-white/20 dark:text-white dark:focus:border-[#60a5fa]"
                >
                  {fonts.map((font) => (
                    <option key={font.id} value={font.title}>
                      {font.title} ({font.priceLabel} · {font.fontCount}{' '}
                      {font.fontCount === 1 ? 'style' : 'styles'})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="block text-xs font-medium text-black/75 dark:text-white/75 mb-2">
                  Project Scope
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {(['Custom / Extended License', 'Bespoke Typeface'] as const).map((scope) => {
                    const active = licenseScope === scope;
                    return (
                      <button
                        key={scope}
                        type="button"
                        onClick={() => setLicenseScope(scope)}
                        className={`px-4 py-3 rounded-xl border text-left text-sm transition-colors cursor-pointer ${
                          active
                            ? 'border-[#1d4ed8] bg-[#1d4ed8]/[0.08] text-black dark:border-[#60a5fa] dark:bg-[#60a5fa]/15 dark:text-white'
                            : 'border-black/15 bg-[#fafaf9] text-black/75 hover:bg-black/[0.03] dark:border-white/15 dark:bg-white/[0.03] dark:text-white/75 dark:hover:bg-white/[0.06]'
                        }`}
                      >
                        {scope}
                      </button>
                    );
                  })}
                </div>
              </div>

              {formError && (
                <p className="text-xs text-[#1d4ed8] dark:text-[#60a5fa]" role="alert">
                  {formError}
                </p>
              )}

              <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  className="bg-[#1d4ed8] hover:bg-[#1e40af] text-white text-sm font-medium px-7 py-3 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Prepare Inquiry Brief
                </button>
                <p className="text-xs text-black/55 dark:text-white/55">
                  {FOUNDRY_EMAIL} ·{' '}
                  <span className="whitespace-nowrap tabular-nums">{WHATSAPP_NUMBER_DISPLAY}</span>
                </p>
              </div>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
