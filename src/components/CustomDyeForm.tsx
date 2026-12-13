import { FormEvent, useEffect, useState } from 'react';
import { Check, MessageCircle, Pipette } from 'lucide-react';
import { CustomDyePayload, UploadedImage } from '../types';
import { extractColorsFromImage } from '../utils/colorExtractor';
import { ImageUploader } from './ImageUploader';

interface CustomDyeFormProps {
  onSubmitEnquiry: (payload: CustomDyePayload) => void;
}

const SHADE_SWATCHES = [
  { name: 'Deep Burgundy', hex: '#5C1A24' },
  { name: 'Antique Gold', hex: '#C7A96B' },
  { name: 'Dusty Rose', hex: '#C99694' },
  { name: 'Emerald', hex: '#1F4A3C' },
  { name: 'Warm Ivory', hex: '#F3ECE0' },
  { name: 'Muted Sage', hex: '#8E9B87' },
  { name: 'Ochre Mustard', hex: '#B98732' },
  { name: 'Midnight Blue', hex: '#1E2D45' },
] as const;

const DYE_STYLES = [
  'Solid / Single Tone',
  'Ombre / Shaded',
  'Border Contrast',
  'Not Sure — Need Advice',
] as const;

const TIMELINES = [
  'Flexible / No Rush',
  'Within 2–3 Weeks',
  'Urgent (Event Soon)',
] as const;

export function CustomDyeForm({ onSubmitEnquiry }: CustomDyeFormProps) {
  const [image, setImage] = useState<UploadedImage | null>(null);
  const [extractedColors, setExtractedColors] = useState<string[]>([]);
  const [desiredColour, setDesiredColour] = useState('');
  const [selectedSwatchHex, setSelectedSwatchHex] = useState<string | null>(null);
  const [customPickerHex, setCustomPickerHex] = useState('#5C1A24');
  const [dyeStyle, setDyeStyle] = useState<string>(DYE_STYLES[0]);
  const [timeline, setTimeline] = useState<string>(TIMELINES[0]);
  const [notes, setNotes] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!image?.previewUrl) {
      setExtractedColors([]);
      return;
    }
    let cancelled = false;
    extractColorsFromImage(image.previewUrl, 5).then((colors) => {
      if (!cancelled) {
        setExtractedColors(colors);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [image?.previewUrl]);

  const handleSelectSwatch = (name: string, hex: string) => {
    setDesiredColour(name);
    setSelectedSwatchHex(hex);
    setCustomPickerHex(hex);
    setError('');
  };

  const handleCustomPickerChange = (hex: string) => {
    setCustomPickerHex(hex);
    setSelectedSwatchHex(hex);
    setDesiredColour(`Custom shade (${hex.toUpperCase()})`);
    setError('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!desiredColour.trim()) {
      setError('Please select a shade or enter your desired colour.');
      return;
    }
    setError('');

    onSubmitEnquiry({
      desiredColour: desiredColour.trim(),
      dyeStyle,
      timeline,
      notes: notes.trim(),
      customerName: customerName.trim(),
      contactInfo: contactInfo.trim(),
      hasImage: Boolean(image),
      imageName: image?.name,
    });
  };

  return (
    <section id="custom-dye" className="border-b border-[#E4DBD0] bg-[#FAF7F2] py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#8F6E35]">
            Bespoke Shade Enquiry
          </p>
          <h2 className="font-serif-display mt-2 text-3xl font-medium text-[#2A211F] sm:text-4xl">
            Custom Dye Request
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#544743]">
            Looking for a specific shade to match your outfit? Pick a reference tone or
            describe your colour, choose a dyeing style, and our boutique will review
            whether custom dyeing can be arranged.
          </p>
          <div className="mt-6 border border-[#E4DBD0] bg-[#EFEAE1]/60 p-4 text-xs leading-relaxed text-[#544743]">
            <p className="font-medium text-[#2A211F]">Subject to Confirmation</p>
            <p className="mt-1">
              All custom dyeing requests are subject to the shop&apos;s confirmation,
              base-material suitability, and feasibility. Exact shade reproduction
              cannot be guaranteed without reviewing your reference.
            </p>
          </div>

          <div className="mt-6 border border-[#D9CEBF] bg-[#FAF7F2] p-4">
            <p className="text-[11px] font-medium uppercase tracking-widest text-[#8F6E35]">
              Live Shade Preview (Approximate)
            </p>
            <div className="mt-3 flex items-center gap-4">
              <div
                className="relative h-24 w-20 shrink-0 overflow-hidden border border-[#D4C7B8]"
                style={{
                  background:
                    dyeStyle === 'Ombre / Shaded'
                      ? `linear-gradient(180deg, ${selectedSwatchHex || customPickerHex} 0%, #FAF7F2 100%)`
                      : selectedSwatchHex || customPickerHex,
                }}
              >
                <div
                  className="absolute inset-x-0 bottom-0 h-4 border-t border-[#B6914B]/70"
                  style={{
                    background:
                      dyeStyle === 'Border Contrast'
                        ? '#B6914B'
                        : 'repeating-linear-gradient(90deg, #B6914B55 0px, #B6914B55 4px, transparent 4px, transparent 8px)',
                  }}
                />
              </div>
              <div className="min-w-0 text-xs">
                <p className="font-serif-display text-base font-medium text-[#2A211F]">
                  {desiredColour.trim() || 'Select or pick a shade'}
                </p>
                <p className="mt-1 text-[#544743]">Style: {dyeStyle}</p>
                <p className="mt-0.5 text-[#6A5C57]">Timeline: {timeline}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="border border-[#D9CEBF] bg-[#EFEAE1]/40 p-6 sm:p-8"
          >
            <div className="space-y-6">
              <ImageUploader
                id="custom-dye-image"
                label="Outfit or Shade Reference Photo (Optional)"
                value={image}
                onChange={setImage}
              />

              {extractedColors.length > 0 && (
                <div className="border border-[#D4C7B8] bg-[#FAF7F2] p-3.5">
                  <span className="block text-xs font-medium uppercase tracking-wider text-[#2A211F]">
                    Extracted from Your Photo (Click to Select)
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2.5">
                    {extractedColors.map((hex) => {
                      const isSelected =
                        selectedSwatchHex?.toLowerCase() === hex.toLowerCase();
                      return (
                        <button
                          key={hex}
                          type="button"
                          onClick={() =>
                            handleSelectSwatch(`Photo shade (${hex.toUpperCase()})`, hex)
                          }
                          aria-label={`Select extracted colour ${hex}`}
                          aria-pressed={isSelected}
                          className={`flex items-center gap-2 border px-2.5 py-1.5 text-xs transition-colors ${
                            isSelected
                              ? 'border-[#5C1A24] bg-[#EFEAE1] font-medium text-[#2A211F]'
                              : 'border-[#D4C7B8] bg-[#FAF7F2] text-[#544743] hover:border-[#8F6E35]'
                          }`}
                        >
                          <span
                            className="h-4 w-4 border border-[#2A211F]/15"
                            style={{ backgroundColor: hex }}
                          />
                          <span>{hex.toUpperCase()}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div>
                <span className="block text-xs font-medium uppercase tracking-wider text-[#2A211F]">
                  Quick Shade Reference (Optional)
                </span>
                <div className="mt-2 grid grid-cols-4 gap-2 sm:grid-cols-8">
                  {SHADE_SWATCHES.map((swatch) => {
                    const isSelected = desiredColour.toLowerCase() === swatch.name.toLowerCase();
                    return (
                      <button
                        key={swatch.name}
                        type="button"
                        onClick={() => handleSelectSwatch(swatch.name, swatch.hex)}
                        title={swatch.name}
                        aria-label={`Select ${swatch.name}`}
                        aria-pressed={isSelected}
                        className={`group flex flex-col items-center border p-1.5 transition-colors ${
                          isSelected
                            ? 'border-[#5C1A24] bg-[#FAF7F2]'
                            : 'border-[#D4C7B8] bg-[#FAF7F2]/70 hover:border-[#8F6E35]'
                        }`}
                      >
                        <span
                          className="flex h-7 w-full items-center justify-center border border-[#2A211F]/10"
                          style={{ backgroundColor: swatch.hex }}
                        >
                          {isSelected && (
                            <Check
                              className={`h-3.5 w-3.5 ${
                                swatch.hex === '#F3ECE0' ? 'text-[#2A211F]' : 'text-[#FAF7F2]'
                              }`}
                            />
                          )}
                        </span>
                        <span className="mt-1 line-clamp-1 text-[10px] text-[#544743]">
                          {swatch.name.split(' ')[0]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="dye-colour"
                  className="block text-xs font-medium uppercase tracking-wider text-[#2A211F]"
                >
                  Desired Colour / Shade <span className="text-[#8B1E2B]">*</span>
                </label>
                <div className="mt-1.5 flex items-center gap-2.5">
                  <label
                    htmlFor="dye-color-picker"
                    title="Pick any custom colour"
                    className="relative flex h-10 w-12 shrink-0 cursor-pointer items-center justify-center border border-[#D4C7B8] bg-[#FAF7F2] transition-colors hover:border-[#5C1A24]"
                    style={{ backgroundColor: selectedSwatchHex || customPickerHex }}
                  >
                    <span className="rounded-full bg-[#2A211F]/55 p-1 text-[#FAF7F2]">
                      <Pipette className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <input
                      id="dye-color-picker"
                      type="color"
                      value={customPickerHex}
                      onChange={(e) => handleCustomPickerChange(e.target.value)}
                      aria-label="Custom colour picker"
                      className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                    />
                  </label>
                  <input
                    id="dye-colour"
                    type="text"
                    value={desiredColour}
                    onChange={(e) => {
                      setDesiredColour(e.target.value);
                      setSelectedSwatchHex(null);
                    }}
                    placeholder="e.g., Dusty mauve, deep maroon, soft sage"
                    className="w-full border border-[#D4C7B8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#2A211F] placeholder:text-[#9A8C84] focus:border-[#5C1A24] focus:outline-none"
                  />
                </div>
                {error && (
                  <p role="alert" className="mt-1 text-xs font-medium text-[#8B1E2B]">
                    {error}
                  </p>
                )}
              </div>

              <div>
                <span className="block text-xs font-medium uppercase tracking-wider text-[#2A211F]">
                  Dyeing Style Preference
                </span>
                <div
                  className="mt-2 flex flex-wrap gap-2"
                  role="group"
                  aria-label="Dyeing style preference"
                >
                  {DYE_STYLES.map((style) => {
                    const active = dyeStyle === style;
                    return (
                      <button
                        key={style}
                        type="button"
                        onClick={() => setDyeStyle(style)}
                        aria-pressed={active}
                        className={`border px-3 py-1.5 text-xs font-medium transition-colors ${
                          active
                            ? 'border-[#5C1A24] bg-[#5C1A24] text-[#FAF7F2]'
                            : 'border-[#D4C7B8] bg-[#FAF7F2] text-[#544743] hover:border-[#8F6E35]'
                        }`}
                      >
                        {style}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="dye-timeline"
                  className="block text-xs font-medium uppercase tracking-wider text-[#2A211F]"
                >
                  Occasion Timeline
                </label>
                <select
                  id="dye-timeline"
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="mt-1.5 w-full border border-[#D4C7B8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#2A211F] focus:border-[#5C1A24] focus:outline-none"
                >
                  {TIMELINES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="dye-notes"
                  className="block text-xs font-medium uppercase tracking-wider text-[#2A211F]"
                >
                  Additional Notes (Optional)
                </label>
                <textarea
                  id="dye-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any border preference, outfit details, or special instructions..."
                  className="mt-1.5 w-full border border-[#D4C7B8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#2A211F] placeholder:text-[#9A8C84] focus:border-[#5C1A24] focus:outline-none"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="dye-name"
                    className="block text-xs font-medium uppercase tracking-wider text-[#2A211F]"
                  >
                    Your Name (Optional)
                  </label>
                  <input
                    id="dye-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g., Riya"
                    className="mt-1.5 w-full border border-[#D4C7B8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#2A211F] placeholder:text-[#9A8C84] focus:border-[#5C1A24] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="dye-contact"
                    className="block text-xs font-medium uppercase tracking-wider text-[#2A211F]"
                  >
                    Phone / Contact (Optional)
                  </label>
                  <input
                    id="dye-contact"
                    type="text"
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    placeholder="Optional callback number"
                    className="mt-1.5 w-full border border-[#D4C7B8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#2A211F] placeholder:text-[#9A8C84] focus:border-[#5C1A24] focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 border border-[#2A211F] bg-[#2A211F] px-6 py-3.5 text-xs font-medium uppercase tracking-widest text-[#FAF7F2] transition-colors hover:bg-[#5C1A24] hover:border-[#5C1A24]"
              >
                <MessageCircle className="h-4 w-4" />
                Prepare Custom Dye Enquiry
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
