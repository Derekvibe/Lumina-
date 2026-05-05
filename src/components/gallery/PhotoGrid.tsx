import type { Photo } from '../../types';

interface PhotoGridProps {
  photos: Photo[];
  onPhotoClick: (index: number) => void;
}

export const PhotoGrid = ({ photos, onPhotoClick }: PhotoGridProps) => {
  if (photos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-slate-400 font-light">
        <p>No works available.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-1">
      {photos.map((photo, index) => (
        <div
          key={photo.id}
          className="group relative aspect-square overflow-hidden bg-slate-100 cursor-pointer"
          onClick={() => onPhotoClick(index)}
        >
          <img
            src={photo.url}
            alt={photo.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500 flex flex-col justify-end p-6">
            <h4 className="text-white font-medium tracking-wide opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
              {photo.title}
            </h4>
          </div>
        </div>
      ))}
    </div>
  );
};
