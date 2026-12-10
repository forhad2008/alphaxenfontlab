import React, { useState } from 'react';
import { Mail, MessageCircle, ArrowUpRight, Copy, Check } from 'lucide-react';
import { DESIGNER_PROFILE, FOUNDRY_COLLECTION_URL } from '../data/typefacesData';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Typeface Licensing & Inquiries');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'whatsapp' | null>(null);

  const handleCopy = (value: string, field: 'email' | 'whatsapp') => {
    navigator.clipboard.writeText(value);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`[Alphaxen Font Lab] ${topic} — ${name || 'Inquiry'}`);
    const body = encodeURIComponent(
      `Name: ${name}\nReply Email: ${email}\nTopic: ${topic}\n\nMessage:\n${message}`
    );
    return `mailto:${DESIGNER_PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const buildWhatsAppHref = () => {
    const text = encodeURIComponent(
      `Hello Abdullaha Forhad,\n\nTopic: ${topic}\nName: ${name || 'Not specified'}\nEmail: ${email || 'Not specified'}\n\n${message || 'I would like to discuss a typography project or licensing inquiry.'}`
    );
    return `${DESIGNER_PROFILE.whatsappUrl}?text=${text}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="py-14 sm:py-24 border-b border-white/10 bg-[#04030a] relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-start">
          {/* Left Column: Heading & Verified Contact Channels */}
          <div className="lg:col-span-5 space-y-6 sm:space-y-8">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.1em] text-[#a5b4fc] mb-2 sm:mb-3">
                07 · Direct Inquiries
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-4xl lg:text-[2.75rem] leading-[1.1] sm:leading-[1.06] tracking-[-0.025em] text-white text-balance">
                Let&apos;s Create Something Distinctive.
              </h2>
              <p className="mt-3 sm:mt-4 text-xs sm:text-base text-slate-300 leading-relaxed">
                For typeface inquiries, creative collaborations, licensing discussions, and
                professional opportunities, feel free to get in touch.
              </p>
            </div>

            {/* Clean Hairline Contact Channels */}
            <div className="border-t border-white/10 divide-y divide-white/10">
              <div className="py-3.5 sm:py-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <span className="block text-[10px] sm:text-[11px] font-mono text-slate-400">Email</span>
                  <a
                    href={`mailto:${DESIGNER_PROFILE.email}`}
                    className="mt-0.5 sm:mt-1 inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-white hover:text-[#93c5fd] transition-colors truncate"
                  >
                    <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 text-[#60a5fa]" aria-hidden="true" />
                    <span className="truncate">{DESIGNER_PROFILE.email}</span>
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(DESIGNER_PROFILE.email, 'email')}
                  aria-label="Copy email address"
                  className="p-2 sm:p-2.5 rounded-xl border border-white/12 bg-[#07060f] hover:border-[#3b82f6]/55 text-slate-300 hover:text-white transition-colors cursor-pointer shrink-0 min-h-[40px] min-w-[40px] flex items-center justify-center"
                >
                  {copiedField === 'email' ? (
                    <Check className="w-4 h-4 text-[#93c5fd]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="py-3.5 sm:py-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <span className="block text-[10px] sm:text-[11px] font-mono text-slate-400">WhatsApp Direct</span>
                  <a
                    href={DESIGNER_PROFILE.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 sm:mt-1 inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-white hover:text-[#93c5fd] transition-colors tabular-nums"
                  >
                    <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 text-[#a5b4fc]" aria-hidden="true" />
                    <span>{DESIGNER_PROFILE.whatsappDisplay}</span>
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('+8801342900364', 'whatsapp')}
                  aria-label="Copy WhatsApp number"
                  className="p-2 sm:p-2.5 rounded-xl border border-white/12 bg-[#07060f] hover:border-[#3b82f6]/55 text-slate-300 hover:text-white transition-colors cursor-pointer shrink-0 min-h-[40px] min-w-[40px] flex items-center justify-center"
                >
                  {copiedField === 'whatsapp' ? (
                    <Check className="w-4 h-4 text-[#93c5fd]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="py-3.5 sm:py-4">
                <span className="block text-[10px] sm:text-[11px] font-mono text-slate-400">
                  Foundry Storefront &amp; Commercial Licensing
                </span>
                <a
                  href={FOUNDRY_COLLECTION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 sm:mt-1 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-white hover:text-[#93c5fd] transition-colors"
                >
                  <span>Alphaxen Font Lab on MyFonts</span>
                  <ArrowUpRight className="w-4 h-4 text-[#93c5fd]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Architectural Inquiry Composer */}
          <div className="lg:col-span-7">
            <div className="bg-[#07060f] border border-white/10 rounded-2xl p-5 sm:p-8 lg:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.7)]">
              {submitted ? (
                <div className="py-4 sm:py-6 space-y-5 sm:space-y-6">
                  <p className="text-xs font-mono uppercase tracking-[0.1em] text-[#a5b4fc]">
                    Inquiry Prepared
                  </p>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
                    Choose how to send your message to Abdullaha Forhad
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-lg leading-relaxed">
                    Your inquiry details are formatted and ready. Continue directly via email or
                    WhatsApp to start the conversation.
                  </p>
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl text-sm neu-3d-btn-primary min-h-[46px]"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Open Email Client</span>
                    </a>
                    <a
                      href={buildWhatsAppHref()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl text-sm font-semibold text-white border border-white/15 bg-white/[0.03] hover:border-[#3b82f6]/60 transition-colors min-h-[46px]"
                    >
                      <MessageCircle className="w-4 h-4 text-[#a5b4fc]" aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-4 py-3 text-xs sm:text-sm font-medium text-slate-400 hover:text-white transition-colors cursor-pointer text-center"
                    >
                      Edit Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-xs font-mono text-slate-300 mb-1.5 sm:mb-2"
                      >
                        Your Name *
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full name or studio"
                        className="w-full px-3.5 sm:px-4 py-3 rounded-xl text-base sm:text-sm bg-[#04030a] border border-white/12 focus:border-[#3b82f6] focus:outline-none text-white placeholder-slate-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block text-xs font-mono text-slate-300 mb-1.5 sm:mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@studio.com"
                        className="w-full px-3.5 sm:px-4 py-3 rounded-xl text-base sm:text-sm bg-[#04030a] border border-white/12 focus:border-[#3b82f6] focus:outline-none text-white placeholder-slate-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-topic"
                      className="block text-xs font-mono text-slate-300 mb-1.5 sm:mb-2"
                    >
                      Subject
                    </label>
                    <select
                      id="inquiry-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full px-3.5 sm:px-4 py-3 rounded-xl text-base sm:text-sm bg-[#04030a] border border-white/12 focus:border-[#3b82f6] focus:outline-none text-white transition-colors"
                    >
                      <option value="Typeface Licensing & Inquiries">
                        Typeface Licensing &amp; Inquiries
                      </option>
                      <option value="Custom Typeface Commission">Custom Typeface Commission</option>
                      <option value="Future Game Graphics & Branding">
                        Future Game Graphics &amp; Smart Branding
                      </option>
                      <option value="Unique Presentations & Direction">
                        Unique Presentations &amp; Creative Direction
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="block text-xs font-mono text-slate-300 mb-1.5 sm:mb-2"
                    >
                      Project or Licensing Details *
                    </label>
                    <textarea
                      id="inquiry-message"
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your project scope, typeface interest, or collaboration details..."
                      className="w-full px-3.5 sm:px-4 py-3 rounded-xl text-base sm:text-sm bg-[#04030a] border border-white/12 focus:border-[#3b82f6] focus:outline-none text-white placeholder-slate-500 resize-none transition-colors"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                    <button
                      type="submit"
                      className="w-full sm:w-auto px-6 py-3.5 rounded-2xl text-sm neu-3d-btn-primary whitespace-nowrap shrink-0 min-h-[48px] inline-flex items-center justify-center"
                    >
                      Prepare Inquiry
                    </button>
                    <a
                      href={buildWhatsAppHref()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl text-sm font-semibold text-white border border-white/15 bg-white/[0.03] hover:border-[#3b82f6]/60 transition-colors whitespace-nowrap shrink-0 min-h-[48px]"
                    >
                      <MessageCircle className="w-4 h-4 text-[#a5b4fc]" aria-hidden="true" />
                      <span>Message on WhatsApp</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
