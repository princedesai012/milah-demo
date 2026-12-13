import { MessageCircle } from 'lucide-react';
import { getBrandName } from '../utils/whatsapp';

interface WhatsAppCTAProps {
  onGeneralEnquiry: () => void;
}

export function WhatsAppCTA({ onGeneralEnquiry }: WhatsAppCTAProps) {
  const brandName = getBrandName();

  return (
    <section id="whatsapp-cta" className="bg-[#5C1A24] py-16 text-[#FAF7F2] sm:py-20">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#D8BE86]">
          Direct Boutique Assistance
        </p>
        <h2 className="font-serif-display mt-3 text-3xl font-medium sm:text-4xl">
          Ready to Find Your Dupatta?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#EFEAE1]/90 sm:text-base">
          Start a conversation with {brandName} on WhatsApp for dupatta recommendations,
          pairing advice, or custom dyeing enquiries.
        </p>
        <div className="mt-8">
          <button
            type="button"
            onClick={onGeneralEnquiry}
            className="inline-flex items-center gap-2.5 border border-[#FAF7F2] bg-[#FAF7F2] px-7 py-3.5 text-xs font-medium uppercase tracking-widest text-[#5C1A24] transition-colors hover:bg-[#EFEAE1]"
          >
            <MessageCircle className="h-4 w-4" />
            Start WhatsApp Enquiry
          </button>
        </div>
      </div>
    </section>
  );
}
