interface DupattaArtworkProps {
  name: string;
  swatchHex: string;
  accentHex?: string;
  styleTag: string;
  imageUrl?: string;
}

export function DupattaArtwork({
  name,
  swatchHex,
  imageUrl,
}: DupattaArtworkProps) {
  return (
    <div
      className="relative aspect-[4/5] w-full overflow-hidden border border-[#E4DBD0]"
      style={{ backgroundColor: swatchHex }}
    >
      {imageUrl && (
        <img
          src={imageUrl}
          alt={`Sample ${name}`}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      )}

      {/* Sample badge */}
      <span className="absolute left-3 top-3 bg-[#FAF7F2]/90 px-2 py-0.5 text-[10px] font-medium uppercase tracking-widest text-[#544743]">
        Sample / Demo
      </span>
    </div>
  );
}
