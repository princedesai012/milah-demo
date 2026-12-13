import { useEffect, useState } from 'react';
import { AlertTriangle, Check, Copy, ExternalLink, X } from 'lucide-react';
import {
  BOUTIQUE_BRANCHES,
  BranchKey,
  buildWhatsAppUrl,
  getConfiguredWhatsAppNumber,
} from '../utils/whatsapp';

interface WhatsAppPreviewModalProps {
  message: string | null;
  hasImageNote?: boolean;
  onClose: () => void;
}

export function WhatsAppPreviewModal({
  message,
  hasImageNote = false,
  onClose,
}: WhatsAppPreviewModalProps) {
  const [copied, setCopied] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState<BranchKey>('adajan');

  useEffect(() => {
    if (!message) return;
    setCopied(false);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [message, onClose]);

  if (!message) return null;

  const configuredNumber = getConfiguredWhatsAppNumber(selectedBranch);
  const whatsappUrl = buildWhatsAppUrl(message, selectedBranch);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A211F]/60 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="whatsapp-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg border border-[#D4C7B8] bg-[#FAF7F2] p-6 shadow-xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close WhatsApp enquiry preview"
          className="absolute right-4 top-4 border border-[#D4C7B8] p-1.5 text-[#544743] transition-colors hover:border-[#5C1A24] hover:text-[#5C1A24]"
        >
          <X className="h-4 w-4" />
        </button>

        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#8F6E35]">
          WhatsApp Enquiry Preview
        </p>
        <h2
          id="whatsapp-modal-title"
          className="font-serif-display mt-1.5 text-2xl font-medium text-[#2A211F]"
        >
          Review Your Message
        </h2>

        <div className="mt-4">
          <span className="block text-[11px] font-medium uppercase tracking-wider text-[#6A5C57]">
            Select Boutique Branch
          </span>
          <div className="mt-1.5 grid grid-cols-2 gap-2" role="group" aria-label="Select boutique branch">
            {BOUTIQUE_BRANCHES.map((branch) => {
              const active = selectedBranch === branch.key;
              return (
                <button
                  key={branch.key}
                  type="button"
                  onClick={() => setSelectedBranch(branch.key)}
                  aria-pressed={active}
                  className={`border px-3 py-2 text-xs font-medium transition-colors ${
                    active
                      ? 'border-[#5C1A24] bg-[#5C1A24] text-[#FAF7F2]'
                      : 'border-[#D4C7B8] bg-[#FAF7F2] text-[#544743] hover:border-[#8F6E35]'
                  }`}
                >
                  {branch.label}
                </button>
              );
            })}
          </div>
        </div>

        {!configuredNumber && (
          <div className="mt-4 flex items-start gap-3 border border-[#C8A464] bg-[#F5EDE0] p-3.5 text-xs leading-relaxed text-[#544743]">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#8F6E35]" />
            <div>
              <p className="font-semibold text-[#2A211F]">
                WhatsApp Number Not Configured (Demo Mode)
              </p>
              <p className="mt-0.5">
                Set <code className="bg-[#EFEAE1] px-1 py-0.5">VITE_WHATSAPP_NUMBER</code>{' '}
                in <code className="bg-[#EFEAE1] px-1 py-0.5">.env</code> to enable
                direct WhatsApp launch. No message has been sent.
              </p>
            </div>
          </div>
        )}

        {hasImageNote && (
          <p className="mt-3 text-xs leading-relaxed text-[#544743]">
            Note: Your outfit photo stays on your device. Please attach it manually in
            WhatsApp after opening the chat.
          </p>
        )}

        <div className="mt-4 border border-[#D4C7B8] bg-[#EFEAE1]/60 p-4">
          <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#2A211F]">
            {message}
          </pre>
        </div>

        <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
          {whatsappUrl ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 bg-[#5C1A24] px-5 py-3 text-xs font-medium uppercase tracking-widest text-[#FAF7F2] transition-colors hover:bg-[#431119]"
            >
              Open in WhatsApp
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ) : (
            <button
              type="button"
              disabled
              className="inline-flex flex-1 cursor-not-allowed items-center justify-center bg-[#C7B9A7] px-5 py-3 text-xs font-medium uppercase tracking-widest text-[#FAF7F2]"
            >
              WhatsApp Not Configured
            </button>
          )}

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center gap-1.5 border border-[#D4C7B8] px-4 py-3 text-xs font-medium uppercase tracking-wider text-[#2A211F] transition-colors hover:border-[#5C1A24]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#1F4A3C]" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy Text
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
