import { Clock, MapPin, Phone } from 'lucide-react';
import { getBrandName } from '../utils/whatsapp';

const BRANCHES = [
  {
    name: 'Milah — Adajan',
    location: 'Adajan, Surat (Exact address to be added)',
    phone: '99047 63060',
  },
  {
    name: 'Milah — Vesu',
    location: 'Vesu, Surat (Exact address to be added)',
    phone: '91574 95029',
  },
];

export function Footer() {
  const brandName = getBrandName();

  return (
    <footer className="border-t border-[#E4DBD0] bg-[#EFEAE1]/60 py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <img
                src="/logo.jpg"
                alt={`${brandName} logo`}
                className="h-10 w-10 rounded-full border border-[#D4C7B8] object-cover"
              />
              <p className="font-serif-display text-xl font-medium text-[#2A211F]">
                {brandName}
              </p>
            </div>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#6A5C57]">
              Demo website for owner review. Sample items and placeholder visuals are
              shown until approved boutique photography is provided.
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs text-[#544743]">
              <Clock className="h-3.5 w-3.5 text-[#8F6E35]" />
              <span>Opening Hours: To be confirmed by boutique</span>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 md:col-span-7">
            {BRANCHES.map((branch) => (
              <div
                key={branch.name}
                className="border border-[#D9CEBF] bg-[#FAF7F2]/80 p-4 text-xs"
              >
                <p className="font-serif-display text-base font-medium text-[#2A211F]">
                  {branch.name}
                </p>
                <div className="mt-2 flex items-start gap-2 text-[#544743]">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8F6E35]" />
                  <span>{branch.location}</span>
                </div>
                <div className="mt-1.5 flex items-center gap-2 text-[#544743]">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#8F6E35]" />
                  <span>{branch.phone}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#D9CEBF] pt-6 text-xs text-[#6A5C57] sm:flex-row sm:items-center">
          <p>
            {brandName} — Boutique Demo Preview
          </p>
          <div className="flex flex-wrap gap-5">
            <a href="#collection" className="hover:text-[#5C1A24]">
              Collection
            </a>
            <a href="#match-outfit" className="hover:text-[#5C1A24]">
              Match My Outfit
            </a>
            <a href="#custom-dye" className="hover:text-[#5C1A24]">
              Custom Dye
            </a>
            <a href="#process" className="hover:text-[#5C1A24]">
              How It Works
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
