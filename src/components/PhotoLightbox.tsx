import React from 'react';
import { X, Download, Share2 } from 'lucide-react';

interface PhotoLightboxProps {
  imageUrl: string | null;
  onClose: () => void;
}

export const PhotoLightbox: React.FC<PhotoLightboxProps> = ({
  imageUrl,
  onClose
}) => {
  if (!imageUrl) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4">
      <div className="relative max-w-5xl max-h-[92vh] flex flex-col items-center">
        {/* Controls */}
        <div className="absolute top-2 right-2 flex items-center gap-2 z-10">
          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-black/60 text-white hover:bg-black/90 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <img
          src={imageUrl}
          alt="High resolution preview"
          referrerPolicy="no-referrer"
          className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl"
        />
      </div>
    </div>
  );
};
