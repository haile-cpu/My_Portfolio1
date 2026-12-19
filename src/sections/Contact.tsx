import { type FormEvent, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Github,
  Info,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import { SERVICES_LIST, SITE_PROFILE, type ContactChannel } from '../data/profile';
import {
  buildInquiryPlainText,
  buildMailtoHref,
  resolveExternalLink,
  validateInquiryForm,
  type InquiryFormData,
} from '../utils/portfolio';
import { SectionHeading } from '../components/SectionHeading';
import { GlassCard } from '../components/GlassCard';
import { MagneticButton } from '../components/MagneticButton';
import { EASE_LUXURY } from '../utils/motion';

const INITIAL_FORM: InquiryFormData = {
  name: '',
  email: '',
  scope: SERVICES_LIST[0].title,
  message: '',
};

export function Contact() {
  const [formData, setFormData] = useState<InquiryFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof InquiryFormData, string>>>({});
  const [draftReady, setDraftReady] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [briefCopied, setBriefCopied] = useState(false);
  const [placeholderNotice, setPlaceholderNotice] = useState<ContactChannel | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_PROFILE.contactEmail);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      setEmailCopied(false);
    }
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildInquiryPlainText(formData));
      setBriefCopied(true);
      window.setTimeout(() => setBriefCopied(false), 2200);
    } catch {
      setBriefCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateInquiryForm(formData);
    setErrors(validation.errors);
    if (!validation.isValid) {
      setDraftReady(false);
      return;
    }
    setDraftReady(true);
  };

  const renderChannelIcon = (id: ContactChannel['id']) => {
    switch (id) {
      case 'email':
        return <Mail className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />;
      case 'linkedin':
        return <Linkedin className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />;
      case 'github':
        return <Github className="h-4 w-4 text-[#F5F5F7]" aria-hidden="true" />;
      case 'whatsapp':
        return <MessageCircle className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />;
    }
  };

  const mailtoDraftHref = buildMailtoHref(SITE_PROFILE.contactEmail, formData);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-16 border-t border-white/[0.06] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <SectionHeading
          index="06"
          eyebrow="Contact"
          title="Have an Idea? Let's Build Something Great."
          description="I'm open to freelance opportunities, collaborations, and interesting software projects."
          headingId="contact-heading"
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Direct Channels */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {SITE_PROFILE.contactChannels.map((channel) => {
              const resolved = resolveExternalLink(channel.href, channel.label);
              const isEmail = channel.id === 'email';

              return (
                <GlassCard
                  key={channel.id}
                  className="p-5"
                  spotlightTone={isEmail ? 'violet' : 'sky'}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.10] bg-white/[0.04]">
                        {renderChannelIcon(channel.id)}
                      </span>
                      <div className="min-w-0">
                        <div className="font-mono text-xs text-[#9699A8]">{channel.label}</div>
                        <div className="truncate text-sm font-medium text-[#F5F5F7]">
                          {channel.displayValue}
                        </div>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      {isEmail ? (
                        <>
                          <button
                            type="button"
                            onClick={handleCopyEmail}
                            aria-label="Copy email address"
                            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/[0.10] bg-white/[0.04] px-3 font-mono text-xs text-[#C7C9D6] transition-colors hover:border-white/25 hover:text-[#F5F5F7] cursor-pointer"
                          >
                            {emailCopied ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>

                          <a
                            href={resolved.href ?? `mailto:${SITE_PROFILE.contactEmail}`}
                            aria-label="Send email"
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#8B5CF6]/45 bg-[#8B5CF6]/15 text-[#F5F5F7] transition-colors hover:bg-[#8B5CF6]/30"
                          >
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </a>
                        </>
                      ) : !resolved.isPlaceholder && resolved.href ? (
                        <a
                          href={resolved.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${channel.label}`}
                          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/[0.12] bg-white/[0.045] px-3 font-mono text-xs text-[#F5F5F7] transition-colors hover:border-[#38BDF8]/50"
                        >
                          <span>Open</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setPlaceholderNotice(channel)}
                          aria-label={`${channel.label} placeholder link info`}
                          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/[0.10] bg-white/[0.03] px-3 font-mono text-xs text-[#9699A8] transition-colors hover:border-white/25 hover:text-[#F5F5F7] cursor-pointer"
                        >
                          <span>Configure</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                </GlassCard>
              );
            })}

            <AnimatePresence>
              {placeholderNotice ? (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: EASE_LUXURY }}
                  className="flex items-start gap-3 rounded-xl border border-white/[0.12] bg-[#10121A] p-4 text-xs leading-relaxed text-[#C7C9D6]"
                >
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                  <div className="flex-1">
                    <p className="font-medium text-[#F5F5F7]">
                      {placeholderNotice.label} is an editable placeholder
                    </p>
                    <p className="mt-1 text-[#9699A8]">{placeholderNotice.placeholderHint}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPlaceholderNotice(null)}
                    className="font-mono text-[11px] text-[#9699A8] hover:text-[#F5F5F7] cursor-pointer"
                  >
                    Dismiss
                  </button>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>

          {/* Right Column: Client-Side Project Brief Composer (No Backend Required) */}
          <div className="lg:col-span-7">
            <GlassCard className="p-6 sm:p-8" spotlightTone="violet" elevated>
              <div className="mb-6 flex items-center justify-between border-b border-white/[0.08] pb-4">
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#F5F5F7]">
                    Start a Project Brief
                  </h3>
                  <p className="mt-1 text-xs text-[#9699A8]">
                    Composes a structured email draft directly in your mail client—no backend required.
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block font-mono text-xs text-[#C7C9D6]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData((prev) => ({ ...prev, name: e.target.value }));
                        setDraftReady(false);
                      }}
                      placeholder="Alex Rivera"
                      aria-invalid={Boolean(errors.name)}
                      className="w-full rounded-lg border border-white/[0.12] bg-[#08090D]/80 px-4 py-3 text-sm text-[#F5F5F7] placeholder:text-[#9699A8]/55 transition-colors focus:border-[#8B5CF6] focus:outline-none"
                    />
                    {errors.name ? (
                      <p role="alert" className="mt-1.5 text-xs text-rose-400">
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block font-mono text-xs text-[#C7C9D6]"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData((prev) => ({ ...prev, email: e.target.value }));
                        setDraftReady(false);
                      }}
                      placeholder="alex@company.com"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full rounded-lg border border-white/[0.12] bg-[#08090D]/80 px-4 py-3 text-sm text-[#F5F5F7] placeholder:text-[#9699A8]/55 transition-colors focus:border-[#8B5CF6] focus:outline-none"
                    />
                    {errors.email ? (
                      <p role="alert" className="mt-1.5 text-xs text-rose-400">
                        {errors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-scope"
                    className="mb-2 block font-mono text-xs text-[#C7C9D6]"
                  >
                    Project Focus
                  </label>
                  <div className="relative">
                    <select
                      id="contact-scope"
                      name="scope"
                      value={formData.scope}
                      onChange={(e) => {
                        setFormData((prev) => ({ ...prev, scope: e.target.value }));
                        setDraftReady(false);
                      }}
                      className="w-full appearance-none rounded-lg border border-white/[0.12] bg-[#08090D]/90 py-3 pr-10 pl-4 text-sm text-[#F5F5F7] transition-colors focus:border-[#8B5CF6] focus:outline-none cursor-pointer"
                    >
                      {SERVICES_LIST.map((service) => (
                        <option key={service.id} value={service.title} className="bg-[#10121A]">
                          {service.title}
                        </option>
                      ))}
                      <option value="Collaboration / Other" className="bg-[#10121A]">
                        Collaboration / Other
                      </option>
                    </select>
                    <ChevronDown
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#9699A8]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block font-mono text-xs text-[#C7C9D6]"
                  >
                    Project Overview
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => {
                      setFormData((prev) => ({ ...prev, message: e.target.value }));
                      setDraftReady(false);
                    }}
                    placeholder="Share your goals, timeline, and what you are looking to build..."
                    aria-invalid={Boolean(errors.message)}
                    className="w-full resize-none rounded-lg border border-white/[0.12] bg-[#08090D]/80 px-4 py-3 text-sm text-[#F5F5F7] placeholder:text-[#9699A8]/55 transition-colors focus:border-[#8B5CF6] focus:outline-none"
                  />
                  {errors.message ? (
                    <p role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <MagneticButton type="submit" variant="primary">
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Prepare Email Brief</span>
                  </MagneticButton>
                </div>

                <AnimatePresence>
                  {draftReady ? (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.25, ease: EASE_LUXURY }}
                      className="rounded-xl border border-[#38BDF8]/35 bg-[#38BDF8]/[0.07] p-4"
                      data-testid="inquiry-ready-banner"
                    >
                      <p className="text-sm font-medium text-[#F5F5F7]">
                        Your project brief is ready to send.
                      </p>
                      <p className="mt-1 text-xs text-[#C7C9D6]">
                        Open it directly in your email app or copy the formatted brief to paste anywhere.
                      </p>
                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <a
                          href={mailtoDraftHref}
                          className="inline-flex items-center gap-2 rounded-lg bg-[#8B5CF6] px-4 py-2 text-xs font-medium text-[#F5F5F7] transition-colors hover:bg-[#7C3AED]"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Open in Mail App</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyBrief}
                          className="inline-flex items-center gap-2 rounded-lg border border-white/[0.16] bg-white/[0.06] px-4 py-2 text-xs font-medium text-[#F5F5F7] transition-colors hover:bg-white/10 cursor-pointer"
                        >
                          {briefCopied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                              <span>Brief Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Copy Brief</span>
                            </>
                          )}
                        </button>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </form>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
