import { ArrowUp, Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { NAV_LINKS, SITE_PROFILE } from '../data/profile';
import { resolveExternalLink } from '../utils/portfolio';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getSocialIcon = (id: string) => {
    switch (id) {
      case 'email':
        return <Mail className="h-4 w-4" aria-hidden="true" />;
      case 'linkedin':
        return <Linkedin className="h-4 w-4" aria-hidden="true" />;
      case 'github':
        return <Github className="h-4 w-4" aria-hidden="true" />;
      case 'whatsapp':
        return <MessageCircle className="h-4 w-4" aria-hidden="true" />;
      default:
        return null;
    }
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#08090D]/90">
      <div className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          {/* Identity */}
          <div className="space-y-4 md:col-span-5">
            <div className="inline-flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/[0.14] bg-white/[0.045] font-mono text-xs font-semibold tracking-wider text-[#F5F5F7]">
                {SITE_PROFILE.monogram}
              </span>
              <span className="font-display text-lg font-semibold tracking-tight text-[#F5F5F7]">
                {SITE_PROFILE.name}
              </span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#9699A8]">
              {SITE_PROFILE.positioning}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs text-[#9699A8]">Navigation</h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="text-sm text-[#C7C9D6] transition-colors hover:text-[#F5F5F7]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs text-[#9699A8]">Connect</h3>
            <ul className="mt-4 space-y-2.5">
              {SITE_PROFILE.contactChannels.map((channel) => {
                const resolved = resolveExternalLink(channel.href, channel.label);
                return (
                  <li key={channel.id}>
                    {!resolved.isPlaceholder && resolved.href ? (
                      <a
                        href={resolved.href}
                        target={channel.id === 'email' ? undefined : '_blank'}
                        rel={channel.id === 'email' ? undefined : 'noopener noreferrer'}
                        className="inline-flex items-center gap-2.5 text-sm text-[#C7C9D6] transition-colors hover:text-[#F5F5F7]"
                      >
                        <span className="text-[#8B5CF6]">{getSocialIcon(channel.id)}</span>
                        <span>{channel.label}</span>
                      </a>
                    ) : (
                      <a
                        href="#contact"
                        className="inline-flex items-center gap-2.5 text-sm text-[#9699A8] transition-colors hover:text-[#F5F5F7]"
                      >
                        <span className="text-white/40">{getSocialIcon(channel.id)}</span>
                        <span>{channel.label} (Editable placeholder)</span>
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-[#9699A8]">
            © {currentYear} {SITE_PROFILE.name}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-white/[0.045] px-3.5 py-2 font-mono text-xs text-[#C7C9D6] transition-all duration-200 hover:-translate-y-0.5 hover:border-white/25 hover:text-[#F5F5F7] cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
