import { useRef, useState } from 'react';
import { ImagePlus, RefreshCw, Trash2 } from 'lucide-react';
import { UploadedImage } from '../types';

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

interface ImageUploaderProps {
  id: string;
  label: string;
  helperText?: string;
  value: UploadedImage | null;
  onChange: (image: UploadedImage | null) => void;
  error?: string;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function ImageUploader({
  id,
  label,
  helperText = 'JPG, PNG, or WebP up to 5 MB. Your image stays in your browser.',
  value,
  onChange,
  error: externalError,
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [localError, setLocalError] = useState<string>('');

  const handleFileSelect = (file: File | undefined) => {
    setLocalError('');
    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      setLocalError('Please upload a JPG, PNG, or WebP image.');
      return;
    }

    if (file.size > MAX_SIZE_BYTES) {
      setLocalError('Image must be 5 MB or smaller.');
      return;
    }

    if (value?.previewUrl) {
      URL.revokeObjectURL(value.previewUrl);
    }

    const previewUrl = URL.createObjectURL(file);
    onChange({
      file,
      previewUrl,
      name: file.name,
      sizeLabel: formatBytes(file.size),
    });
  };

  const handleRemove = () => {
    setLocalError('');
    if (value?.previewUrl) {
      URL.revokeObjectURL(value.previewUrl);
    }
    if (inputRef.current) {
      inputRef.current.value = '';
    }
    onChange(null);
  };

  const displayError = localError || externalError;

  return (
    <div>
      <label
        htmlFor={id}
        className="block text-xs font-medium uppercase tracking-wider text-[#2A211F]"
      >
        {label}
      </label>
      <p className="mt-1 text-xs text-[#6A5C57]">{helperText}</p>

      <input
        ref={inputRef}
        id={id}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={(e) => handleFileSelect(e.target.files?.[0])}
        className="sr-only"
      />

      {!value ? (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="mt-2.5 flex w-full flex-col items-center justify-center border border-dashed border-[#C7B9A7] bg-[#FAF7F2] px-4 py-7 text-center transition-colors hover:border-[#5C1A24] hover:bg-[#EFEAE1]/60"
        >
          <ImagePlus className="h-6 w-6 text-[#8F6E35]" />
          <span className="mt-2 text-sm font-medium text-[#2A211F]">
            Upload outfit reference photo
          </span>
          <span className="mt-0.5 text-xs text-[#6A5C57]">
            Click to choose a file from your device
          </span>
        </button>
      ) : (
        <div className="mt-2.5 border border-[#D4C7B8] bg-[#FAF7F2] p-3">
          <div className="flex items-start gap-4">
            <img
              src={value.previewUrl}
              alt={`Preview of ${value.name}`}
              className="h-24 w-20 shrink-0 border border-[#E4DBD0] object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-[#2A211F]">
                {value.name}
              </p>
              <p className="mt-0.5 text-xs text-[#6A5C57]">{value.sizeLabel}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => inputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 border border-[#D4C7B8] px-2.5 py-1 text-xs font-medium text-[#2A211F] transition-colors hover:border-[#5C1A24] hover:text-[#5C1A24]"
                >
                  <RefreshCw className="h-3 w-3" />
                  Replace
                </button>
                <button
                  type="button"
                  onClick={handleRemove}
                  className="inline-flex items-center gap-1.5 border border-[#D4C7B8] px-2.5 py-1 text-xs font-medium text-[#7A202E] transition-colors hover:border-[#7A202E] hover:bg-[#7A202E]/5"
                >
                  <Trash2 className="h-3 w-3" />
                  Remove
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {displayError && (
        <p role="alert" className="mt-1.5 text-xs font-medium text-[#8B1E2B]">
          {displayError}
        </p>
      )}
    </div>
  );
}
