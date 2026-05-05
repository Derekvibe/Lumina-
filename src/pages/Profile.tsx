import { useState, useMemo, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Lock, Image as ImageIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import db from '../data/db.json';
import { useAuth } from '../context/AuthContext';
import { PhotoGrid } from '../components/gallery/PhotoGrid';
import { Lightbox } from '../components/gallery/Lightbox';
import type { User, Photo } from '../types';
import { cn } from '../utils/cn';

export const Profile = () => {
  const { id } = useParams<{ id: string }>();
  const { isAuthenticated, openLoginModal } = useAuth();
  
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setCurrentPage(1);
  }, [isAuthenticated]);

  const user = useMemo(() => db.users.find((u) => u.id === id) as User | undefined, [id]);
  const allPhotos = useMemo(() => db.photos.filter((p) => p.userId === id) as Photo[], [id]);

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] px-4">
        <h2 className="text-2xl font-light text-slate-900 mb-4">Profile not found</h2>
        <Link to="/" className="text-slate-500 hover:text-slate-800 flex items-center transition-colors">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Return to directory
        </Link>
      </div>
    );
  }

  const itemsPerPage = 5;
  const totalPages = isAuthenticated ? Math.ceil(allPhotos.length / itemsPerPage) : 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  
  const visiblePhotos = isAuthenticated 
    ? allPhotos.slice(startIndex, startIndex + itemsPerPage)
    : allPhotos.slice(0, 3);

  const hiddenCount = allPhotos.length - 3; 

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <Link to="/" className="inline-flex items-center text-sm font-medium text-slate-400 hover:text-slate-700 mb-12 transition-colors">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Directory
      </Link>

      <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-20">
        <div className="relative">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-40 h-40 rounded-full object-cover shadow-sm"
          />
          <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-full"></div>
        </div>
        <div className="text-center md:text-left flex-1">
          <h1 className="text-4xl font-light text-slate-900 tracking-tight">{user.name}</h1>
          <div className="flex items-center justify-center md:justify-start mt-3 text-slate-500 font-light">
            <MapPin className="h-4 w-4 mr-1.5" />
            <span className="text-lg">{user.location}</span>
          </div>
          <p className="mt-6 text-slate-600 max-w-2xl text-lg font-light leading-relaxed">{user.bio}</p>
        </div>
        <div className="hidden md:flex flex-col items-center justify-center px-8 py-6 bg-slate-50 rounded-2xl">
          <ImageIcon className="h-6 w-6 text-slate-400 mb-2" />
          <span className="text-3xl font-light text-slate-900">{allPhotos.length}</span>
          <span className="text-xs uppercase tracking-widest text-slate-500 mt-1">Works</span>
        </div>
      </div>

      <div className="mb-8 flex justify-between items-end border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-2xl font-light text-slate-900 tracking-tight">Portfolio</h2>
          {!isAuthenticated && hiddenCount > 0 && (
            <p className="mt-1 text-sm text-slate-500 font-light">
              Viewing 3 of {allPhotos.length} images.
            </p>
          )}
        </div>
      </div>

      <PhotoGrid 
        photos={visiblePhotos} 
        onPhotoClick={(idx) => setLightboxIndex(isAuthenticated ? startIndex + idx : idx)} 
      />

      {isAuthenticated && totalPages > 1 && (
        <div className="mt-16 flex justify-center items-center space-x-2">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="p-2 rounded-full border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            aria-label="Previous page"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          
          <div className="flex space-x-1">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={cn(
                  "w-10 h-10 rounded-full text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2",
                  currentPage === i + 1 
                    ? "bg-slate-900 text-white" 
                    : "text-slate-600 hover:bg-slate-100"
                )}
                aria-label={`Page ${i + 1}`}
                aria-current={currentPage === i + 1 ? "page" : undefined}
              >
                {i + 1}
              </button>
            ))}
          </div>

          <button
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="p-2 rounded-full border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            aria-label="Next page"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}

      {!isAuthenticated && hiddenCount > 0 && (
        <div className="mt-12 text-center py-16 px-4 bg-slate-50 rounded-2xl border border-slate-100">
          <Lock className="h-8 w-8 mx-auto text-slate-300 mb-4" strokeWidth={1.5} />
          <h3 className="text-xl font-light text-slate-900 mb-2">Unlock Full Portfolio</h3>
          <p className="text-slate-500 mb-6 font-light max-w-md mx-auto">
            Sign in to view the remaining {hiddenCount} high-resolution photographs from {user.name}'s collection.
          </p>
          <button 
            onClick={openLoginModal}
            className="inline-flex items-center justify-center px-6 py-2.5 border border-transparent text-sm font-medium rounded-full text-white bg-slate-900 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900 transition-colors"
          >
            Sign In to Continue
          </button>
        </div>
      )}

      {lightboxIndex !== null && (
        <Lightbox
          photos={isAuthenticated ? allPhotos : visiblePhotos}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </div>
  );
};
