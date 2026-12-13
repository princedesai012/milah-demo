import { FormEvent, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { OutfitMatchPayload, UploadedImage } from '../types';
import { ImageUploader } from './ImageUploader';

interface OutfitMatchFormProps {
  onSubmitEnquiry: (payload: OutfitMatchPayload) => void;
}

export function OutfitMatchForm({ onSubmitEnquiry }: OutfitMatchFormProps) {
  const [image, setImage] = useState<UploadedImage | null>(null);
  const [preferredColour, setPreferredColour] = useState('');
  const [outfitDescription, setOutfitDescription] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [errors, setErrors] = useState<{
    preferredColour?: string;
    outfitDescription?: string;
  }>({});

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: { preferredColour?: string; outfitDescription?: string } = {};

    if (!preferredColour.trim()) {
      nextErrors.preferredColour = 'Please enter your preferred colour or tone.';
    }
    if (!outfitDescription.trim()) {
      nextErrors.outfitDescription =
        'Please describe your outfit or what kind of pairing you are looking for.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onSubmitEnquiry({
      preferredColour: preferredColour.trim(),
      outfitDescription: outfitDescription.trim(),
      customerName: customerName.trim(),
      contactInfo: contactInfo.trim(),
      hasImage: Boolean(image),
      imageName: image?.name,
    });
  };

  return (
    <section id="match-outfit" className="border-b border-[#E4DBD0] bg-[#EFEAE1]/55 py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#8F6E35]">
            Personal Styling
          </p>
          <h2 className="font-serif-display mt-2 text-3xl font-medium text-[#2A211F] sm:text-4xl">
            Match My Outfit
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#544743]">
            Share a photo of your kurta, lehenga, or saree along with your colour
            preference. Our team personally reviews your reference and suggests suitable
            dupatta options from our boutique.
          </p>
          <div className="mt-6 border-l-2 border-[#B6914B] pl-4 text-xs leading-relaxed text-[#6A5C57]">
            <p>
              <strong>Note:</strong> Suggestions are curated by our boutique team—not
              automated. Because browsers cannot attach local files directly into
              WhatsApp, you may need to attach your outfit photo in the WhatsApp chat
              after it opens.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="border border-[#D9CEBF] bg-[#FAF7F2] p-6 sm:p-8"
          >
            <div className="space-y-5">
              <ImageUploader
                id="match-outfit-image"
                label="Outfit Reference Photo (Optional)"
                value={image}
                onChange={setImage}
              />

              <div>
                <label
                  htmlFor="match-colour"
                  className="block text-xs font-medium uppercase tracking-wider text-[#2A211F]"
                >
                  Preferred Colour / Tone <span className="text-[#8B1E2B]">*</span>
                </label>
                <input
                  id="match-colour"
                  type="text"
                  value={preferredColour}
                  onChange={(e) => setPreferredColour(e.target.value)}
                  placeholder="e.g., Warm ivory, deep burgundy, antique gold"
                  className="mt-1.5 w-full border border-[#D4C7B8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#2A211F] placeholder:text-[#9A8C84] focus:border-[#5C1A24] focus:outline-none"
                />
                {errors.preferredColour && (
                  <p role="alert" className="mt-1 text-xs font-medium text-[#8B1E2B]">
                    {errors.preferredColour}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="match-description"
                  className="block text-xs font-medium uppercase tracking-wider text-[#2A211F]"
                >
                  Outfit &amp; Requirement Details <span className="text-[#8B1E2B]">*</span>
                </label>
                <textarea
                  id="match-description"
                  rows={3}
                  value={outfitDescription}
                  onChange={(e) => setOutfitDescription(e.target.value)}
                  placeholder="Describe your outfit colour, embroidery/border, or the occasion..."
                  className="mt-1.5 w-full border border-[#D4C7B8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#2A211F] placeholder:text-[#9A8C84] focus:border-[#5C1A24] focus:outline-none"
                />
                {errors.outfitDescription && (
                  <p role="alert" className="mt-1 text-xs font-medium text-[#8B1E2B]">
                    {errors.outfitDescription}
                  </p>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="match-name"
                    className="block text-xs font-medium uppercase tracking-wider text-[#2A211F]"
                  >
                    Your Name (Optional)
                  </label>
                  <input
                    id="match-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g., Ananya"
                    className="mt-1.5 w-full border border-[#D4C7B8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#2A211F] placeholder:text-[#9A8C84] focus:border-[#5C1A24] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="match-contact"
                    className="block text-xs font-medium uppercase tracking-wider text-[#2A211F]"
                  >
                    Phone / Contact (Optional)
                  </label>
                  <input
                    id="match-contact"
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
                className="inline-flex w-full items-center justify-center gap-2 bg-[#5C1A24] px-6 py-3.5 text-xs font-medium uppercase tracking-widest text-[#FAF7F2] transition-colors hover:bg-[#431119]"
              >
                <MessageCircle className="h-4 w-4" />
                Prepare WhatsApp Matching Enquiry
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
