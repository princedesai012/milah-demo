import { ArrowRight, Palette, Sparkles } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-[#E4DBD0] bg-[#FAF7F2]">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-7">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-[#8F6E35]">
            Milah by Kolkata Shop
          </p>
          <h1 className="font-serif-display text-4xl font-medium leading-[1.12] tracking-tight text-[#2A211F] sm:text-5xl lg:text-[3.5rem]">
            Find the perfect dupatta for your outfit
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#544743] sm:text-lg">
            Explore curated dupatta styles, share a photo of your ensemble for personal
            matching suggestions, or enquire about custom dyeing — all connected directly
            to our boutique on WhatsApp.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#collection"
              className="inline-flex items-center gap-2 border border-[#5C1A24] bg-[#5C1A24] px-6 py-3 text-xs font-medium uppercase tracking-widest text-[#FAF7F2] transition-colors hover:bg-[#431119]"
            >
              Explore Dupattas
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="#match-outfit"
              className="inline-flex items-center gap-2 border border-[#2A211F] bg-transparent px-5 py-3 text-xs font-medium uppercase tracking-widest text-[#2A211F] transition-colors hover:bg-[#EFEAE1]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#8F6E35]" />
              Match My Outfit
            </a>
            <a
              href="#custom-dye"
              className="inline-flex items-center gap-2 border border-[#D4C7B8] bg-[#EFEAE1]/70 px-5 py-3 text-xs font-medium uppercase tracking-widest text-[#2A211F] transition-colors hover:border-[#8F6E35] hover:bg-[#EFEAE1]"
            >
              <Palette className="h-3.5 w-3.5 text-[#5C1A24]" />
              Custom Dye Request
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative border border-[#D9CEBF] bg-[#EFEAE1] p-4 sm:p-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#D4C7B8] bg-[#FAF7F2]">
              <img
                src="/dupattas/demo-2.jpg"
                alt="Sample deep burgundy heritage dupatta with antique gold border"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2A211F]/80 via-[#2A211F]/35 to-transparent p-5 text-[#FAF7F2]">
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#D8BE86]">
                  Sample Visual • Demo
                </p>
                <p className="font-serif-display mt-1 text-2xl italic">
                  Curated Drapes &amp; Custom Tones
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
