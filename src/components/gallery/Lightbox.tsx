import { useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Photo } from '../../types';

interface LightboxProps {
  photos: Photo[];
  currentIndex: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export const Lightbox = ({ photos, currentIndex, onClose, onNavigate }: LightboxProps) => {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((currentIndex + 1) % photos.length);
      if (e.key === 'ArrowLeft') onNavigate((currentIndex - 1 + photos.length) % photos.length);
    },
    [currentIndex, photos.length, onClose, onNavigate]
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [handleKeyDown]);

  if (!photos.length || currentIndex < 0 || currentIndex >= photos.length) return null;

  const currentPhoto = photos[currentIndex];

  const goNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    onNavigate((currentIndex + 1) % photos.length);
  };

  const goPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    onNavigate((currentIndex - 1 + photos.length) % photos.length);
  };

  return (
    <div 
      className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center backdrop-blur-md transition-opacity"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Image lightbox"
    >
      <button
        onClick={onClose}
        className="absolute top-6 right-6 text-white/50 hover:text-white p-2 transition-colors z-50 focus:outline-none focus:ring-2 focus:ring-white"
        aria-label="Close lightbox"
      >
        <X className="h-8 w-8" strokeWidth={1.5} />
      </button>

      {photos.length > 1 && (
        <button
          onClick={goPrev}
          className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-white/50 hover:text-white p-2 transition-colors z-50 group focus:outline-none focus:ring-2 focus:ring-white rounded-full"
          aria-label="Previous image"
        >
          <div className="bg-white/5 group-hover:bg-white/10 rounded-full p-3 md:p-4 backdrop-blur-md transition-all">
            <ChevronLeft className="h-8 w-8 md:h-10 md:w-10" strokeWidth={1.5} />
          </div>
        </button>
      )}

      {/* Enlarged image container */}
      <div className="relative w-full h-full p-4 md:p-12 lg:p-24 flex flex-col items-center justify-center">
        <img
          src={currentPhoto.url}
          alt={currentPhoto.title}
          className="w-full h-full object-contain select-none drop-shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        />
        <div className="absolute bottom-6 left-0 right-0 text-center text-white/90 font-light pointer-events-none">
          <p className="text-xl md:text-2xl tracking-wide drop-shadow-md">{currentPhoto.title}</p>
          <p className="text-sm text-white/60 mt-2 uppercase tracking-widest font-medium">
            {currentIndex + 1} / {photos.length}
          </p>
        </div>
      </div>

      {photos.length > 1 && (
        <button
          onClick={goNext}
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-white/50 hover:text-white p-2 transition-colors z-50 group focus:outline-none focus:ring-2 focus:ring-white rounded-full"
          aria-label="Next image"
        >
          <div className="bg-white/5 group-hover:bg-white/10 rounded-full p-3 md:p-4 backdrop-blur-md transition-all">
            <ChevronRight className="h-8 w-8 md:h-10 md:w-10" strokeWidth={1.5} />
          </div>
        </button>
      )}
    </div>
  );
};
