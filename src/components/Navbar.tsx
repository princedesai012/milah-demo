import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { getBrandName } from '../utils/whatsapp';

const NAV_LINKS = [
  { label: 'Collection', href: '#collection' },
  { label: 'Match My Outfit', href: '#match-outfit' },
  { label: 'Custom Dye', href: '#custom-dye' },
  { label: 'How It Works', href: '#process' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const brandName = getBrandName();

  return (
    <header className="sticky top-0 z-40 border-b border-[#E4DBD0] bg-[#FAF7F2]/95 backdrop-blur-sm">
      <div className="bg-[#5C1A24] px-4 py-1.5 text-center text-xs tracking-wide text-[#FAF7F2]">
        Boutique Demo Preview — Sample imagery &amp; placeholder catalogue for owner review
      </div>
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"
      >
        <a
          href="#"
          className="flex items-center gap-3 font-serif-display text-2xl font-semibold tracking-tight text-[#2A211F] transition-colors hover:text-[#5C1A24]"
        >
          <img
            src="/logo.jpg"
            alt={`${brandName} logo`}
            className="h-9 w-9 rounded-full border border-[#D4C7B8] object-cover"
          />
          <span>{brandName}</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#544743] transition-colors hover:text-[#5C1A24]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#whatsapp-cta"
            className="border border-[#5C1A24] bg-[#5C1A24] px-4 py-2 text-xs font-medium uppercase tracking-widest text-[#FAF7F2] transition-colors hover:bg-[#431119]"
          >
            WhatsApp Enquiry
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex items-center justify-center p-2 text-[#2A211F] hover:text-[#5C1A24] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {mobileOpen && (
        <div
          id="mobile-nav"
          className="border-t border-[#E4DBD0] bg-[#FAF7F2] px-4 pb-5 pt-3 md:hidden"
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-sm font-medium text-[#544743] hover:text-[#5C1A24]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#whatsapp-cta"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-block border border-[#5C1A24] bg-[#5C1A24] px-4 py-2.5 text-center text-xs font-medium uppercase tracking-widest text-[#FAF7F2]"
            >
              WhatsApp Enquiry
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
