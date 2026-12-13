const STEPS = [
  {
    number: '01',
    title: 'Browse or Share Your Outfit',
    description:
      'Explore sample dupatta styles or upload a photo of your outfit with your preferred colour.',
  },
  {
    number: '02',
    title: 'Boutique Review',
    description:
      'Our team reviews your reference to suggest matching dupattas or check custom dyeing feasibility.',
  },
  {
    number: '03',
    title: 'Confirm on WhatsApp',
    description:
      'Continue the conversation directly on WhatsApp to confirm options, availability, and next steps.',
  },
];

export function ProcessSection() {
  return (
    <section id="process" className="border-b border-[#E4DBD0] bg-[#FAF7F2] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#8F6E35]">
            How It Works
          </p>
          <h2 className="font-serif-display mt-2 text-3xl font-medium text-[#2A211F] sm:text-4xl">
            From Outfit Reference to the Right Drape
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="border border-[#E4DBD0] bg-[#EFEAE1]/45 p-6"
            >
              <span className="font-serif-display text-2xl font-semibold text-[#8F6E35]">
                {step.number}
              </span>
              <h3 className="font-serif-display mt-3 text-xl font-medium text-[#2A211F]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#544743]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
