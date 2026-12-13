import { useState } from 'react';
import { CollectionGrid } from './components/CollectionGrid';
import { CustomDyeForm } from './components/CustomDyeForm';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { OutfitMatchForm } from './components/OutfitMatchForm';
import { ProcessSection } from './components/ProcessSection';
import { WhatsAppCTA } from './components/WhatsAppCTA';
import { WhatsAppPreviewModal } from './components/WhatsAppPreviewModal';
import { CustomDyePayload, DupattaItem, OutfitMatchPayload } from './types';
import {
  formatCustomDyeMessage,
  formatOutfitMatchMessage,
  formatProductEnquiryMessage,
  formatShortlistEnquiryMessage,
  getBrandName,
} from './utils/whatsapp';

export function App() {
  const [modalState, setModalState] = useState<{
    message: string | null;
    hasImageNote: boolean;
  }>({
    message: null,
    hasImageNote: false,
  });

  const handleProductEnquiry = (product: DupattaItem) => {
    setModalState({
      message: formatProductEnquiryMessage(product),
      hasImageNote: false,
    });
  };

  const handleShortlistEnquiry = (products: DupattaItem[]) => {
    setModalState({
      message: formatShortlistEnquiryMessage(products),
      hasImageNote: false,
    });
  };

  const handleOutfitMatch = (payload: OutfitMatchPayload) => {
    setModalState({
      message: formatOutfitMatchMessage(payload),
      hasImageNote: payload.hasImage,
    });
  };

  const handleCustomDye = (payload: CustomDyePayload) => {
    setModalState({
      message: formatCustomDyeMessage(payload),
      hasImageNote: payload.hasImage,
    });
  };

  const handleGeneralEnquiry = () => {
    const brand = getBrandName();
    setModalState({
      message: `Hello ${brand},\nI would like to enquire about dupattas and custom dyeing options.`,
      hasImageNote: false,
    });
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2A211F]">
      <Navbar />
      <main>
        <HeroSection />
        <CollectionGrid
          onEnquireProduct={handleProductEnquiry}
          onEnquireShortlist={handleShortlistEnquiry}
        />
        <OutfitMatchForm onSubmitEnquiry={handleOutfitMatch} />
        <CustomDyeForm onSubmitEnquiry={handleCustomDye} />
        <ProcessSection />
        <WhatsAppCTA onGeneralEnquiry={handleGeneralEnquiry} />
      </main>
      <Footer />

      <WhatsAppPreviewModal
        message={modalState.message}
        hasImageNote={modalState.hasImageNote}
        onClose={() => setModalState({ message: null, hasImageNote: false })}
      />
    </div>
  );
}

export default App;
