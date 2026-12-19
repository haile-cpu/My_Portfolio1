import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy, Download, FileText, X } from 'lucide-react';
import { SERVICES_LIST, SITE_PROFILE } from '../data/profile';
import { TECHNOLOGIES } from '../data/technologies';
import { generateCvPlainText } from '../utils/portfolio';
import { EASE_LUXURY } from '../utils/motion';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvModal({ open, onClose }: CvModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const coreSkills = TECHNOLOGIES.filter((t) => t.readiness === 'delivery-ready').map((t) => t.name);
  const learningSkills = TECHNOLOGIES.filter((t) => t.readiness === 'actively-learning').map((t) => t.name);

  const cvText = generateCvPlainText({
    name: SITE_PROFILE.name,
    roleLine: SITE_PROFILE.roleLine,
    positioning: SITE_PROFILE.positioning,
    email: SITE_PROFILE.contactEmail,
    coreSkills,
    learningSkills,
    services: SERVICES_LIST.map((s) => s.title),
  });

  const handleDownloadTemplate = () => {
    const blob = new Blob([cvText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Haile-Mariam-CV-Template.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(cvText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#08090D]/85 p-4 backdrop-blur-xl sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.3, ease: EASE_LUXURY }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-xl rounded-xl border border-white/[0.14] bg-[#10121A] shadow-[0_24px_80px_rgba(0,0,0,0.7)]"
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4">
              <div className="flex items-center gap-2.5 font-mono text-xs text-[#9699A8]">
                <FileText className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                <span>Curriculum Vitae</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close CV preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.12] bg-white/[0.045] text-[#F5F5F7] transition-colors hover:bg-white/10 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-5 p-6">
              <div>
                <h3
                  id="cv-modal-title"
                  className="font-display text-2xl font-semibold text-[#F5F5F7]"
                >
                  {SITE_PROFILE.name}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#9699A8]">
                  {SITE_PROFILE.roleLine}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#C7C9D6]">
                  {SITE_PROFILE.cvConfig.summary}
                </p>
              </div>

              <div className="space-y-3 rounded-lg border border-white/[0.08] bg-[#08090D]/75 p-4 text-xs">
                <div>
                  <span className="font-mono text-[#8B5CF6]">Core Capabilities</span>
                  <p className="mt-1 text-[#C7C9D6]">{coreSkills.join(' · ')}</p>
                </div>
                <div className="border-t border-white/[0.06] pt-3">
                  <span className="font-mono text-[#38BDF8]">Actively Expanding</span>
                  <p className="mt-1 text-[#9699A8]">{learningSkills.join(' · ')}</p>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-[#9699A8]">
                Place your finalized PDF resume in <code className="font-mono text-[#F5F5F7]">public/cv/</code> and
                update <code className="font-mono text-[#A78BFA]">SITE_PROFILE.cvConfig.pdfUrl</code> in{' '}
                <code className="font-mono text-[#F5F5F7]">src/data/profile.ts</code> to link directly to your PDF.
                Until then, you can download or copy this clean summary file.
              </p>

              <div className="flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-5">
                {SITE_PROFILE.cvConfig.pdfUrl ? (
                  <a
                    href={SITE_PROFILE.cvConfig.pdfUrl}
                    download
                    className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] px-4 py-2.5 text-xs font-medium text-[#F5F5F7]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download PDF CV</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={handleDownloadTemplate}
                    className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] px-4 py-2.5 text-xs font-medium text-[#F5F5F7] transition-all hover:brightness-110 cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download Summary (.txt)</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-white/[0.045] px-4 py-2.5 text-xs font-medium text-[#F5F5F7] transition-colors hover:bg-white/10 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                      <span>Copied Summary</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#9699A8]" aria-hidden="true" />
                      <span>Copy Text</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
