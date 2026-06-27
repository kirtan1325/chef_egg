import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { X, ZoomIn, Images, ChefHat, Star, Calendar } from 'lucide-react';

const CATEGORY_TABS = [
  { key: 'all', label: 'All Photos', emoji: '📸' },
  { key: 'food', label: 'Food', emoji: '🍳' },
  { key: 'ambiance', label: 'Ambiance', emoji: '✨' },
  { key: 'events', label: 'Events', emoji: '🎉' },
  { key: 'team', label: 'Our Team', emoji: '👨‍🍳' }
];

const Gallery = () => {
  const [photos, setPhotos] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxPhoto, setLightboxPhoto] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchPhotos = useCallback(async (category) => {
    setLoading(true);
    try {
      const params = category !== 'all' ? { category } : {};
      const { data } = await axios.get('/api/gallery', { params });
      setPhotos(data);
    } catch (err) {
      console.error('Failed to load gallery:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPhotos(activeCategory);
  }, [activeCategory, fetchPhotos]);

  // Close lightbox on ESC
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') setLightboxPhoto(null);
      if (e.key === 'ArrowRight' && lightboxPhoto) {
        const idx = photos.findIndex(p => p._id === lightboxPhoto._id);
        if (idx < photos.length - 1) setLightboxPhoto(photos[idx + 1]);
      }
      if (e.key === 'ArrowLeft' && lightboxPhoto) {
        const idx = photos.findIndex(p => p._id === lightboxPhoto._id);
        if (idx > 0) setLightboxPhoto(photos[idx - 1]);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxPhoto, photos]);

  return (
    <div className="bg-dark-obsidian min-h-screen text-gray-200">
      
      {/* Hero Header */}
      <div className="relative overflow-hidden py-20 px-4 text-center">
        {/* Gradient bg */}
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 via-transparent to-orange-500/5 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(250,204,21,0.08)_0%,transparent_70%)] pointer-events-none" />
        
        <div className="relative z-10 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-yellow-400/10 border border-yellow-400/20 rounded-full px-4 py-1.5 text-yellow-400 text-xs font-bold uppercase tracking-widest mb-4">
            <Images className="w-3.5 h-3.5" /> Photo Gallery
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white font-display mb-4 leading-tight">
            A Feast for the Eyes
          </h1>
          <p className="text-gray-400 text-sm leading-relaxed max-w-lg mx-auto">
            Explore the world of CHEF EGG — from artisan egg creations to the warm ambiance of our Bilimora kitchen.
          </p>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="sticky top-0 z-20 bg-dark-obsidian/90 backdrop-blur-md border-b border-white/5 py-3 px-4">
        <div className="max-w-6xl mx-auto flex items-center gap-2 overflow-x-auto scrollbar-none pb-1">
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveCategory(tab.key)}
              className={`flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all border ${
                activeCategory === tab.key
                  ? 'bg-yellow-400 text-black border-yellow-400 shadow-[0_0_15px_rgba(250,204,21,0.3)]'
                  : 'bg-white/5 text-gray-400 border-white/10 hover:border-yellow-400/50 hover:text-yellow-400'
              }`}
            >
              <span>{tab.emoji}</span>
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="max-w-6xl mx-auto px-4 py-10">
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="aspect-square rounded-2xl bg-white/5 animate-pulse"
                style={{ animationDelay: `${i * 80}ms` }}
              />
            ))}
          </div>
        ) : photos.length === 0 ? (
          <div className="text-center py-24 space-y-4">
            <div className="w-20 h-20 bg-yellow-400/10 rounded-full flex items-center justify-center mx-auto">
              <Images className="w-10 h-10 text-yellow-400/50" />
            </div>
            <p className="text-gray-500 font-bold">No photos in this category yet.</p>
            <p className="text-gray-600 text-sm">Check back soon — our kitchen is always busy! 🍳</p>
          </div>
        ) : (
          <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            {photos.map((photo, idx) => (
              <div
                key={photo._id}
                onClick={() => setLightboxPhoto(photo)}
                className="break-inside-avoid group relative rounded-2xl overflow-hidden cursor-pointer border border-white/5 hover:border-yellow-400/40 transition-all duration-300 hover:shadow-[0_0_20px_rgba(250,204,21,0.1)]"
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                <img
                  src={photo.imageUrl}
                  alt={photo.title}
                  className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  onError={(e) => {
                    e.target.src = `https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400&h=300&fit=crop&q=80`;
                  }}
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3">
                  <ZoomIn className="w-6 h-6 text-yellow-400 mb-2 mx-auto" />
                  <p className="text-white font-bold text-xs text-center line-clamp-1">{photo.title}</p>
                  {photo.caption && (
                    <p className="text-gray-300 text-[10px] text-center line-clamp-2 mt-0.5">{photo.caption}</p>
                  )}
                </div>

                {/* Category badge */}
                <div className="absolute top-2 left-2">
                  <span className="bg-black/60 backdrop-blur-sm text-yellow-400 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border border-yellow-400/20">
                    {photo.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Photo count */}
        {!loading && photos.length > 0 && (
          <p className="text-center text-gray-600 text-xs mt-10">
            Showing {photos.length} photo{photos.length !== 1 ? 's' : ''} • Use ← → arrow keys to navigate lightbox
          </p>
        )}
      </div>

      {/* Lightbox Modal */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="relative max-w-3xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              onClick={() => setLightboxPhoto(null)}
              className="absolute -top-10 right-0 text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Nav arrows */}
            {photos.findIndex(p => p._id === lightboxPhoto._id) > 0 && (
              <button
                onClick={() => {
                  const idx = photos.findIndex(p => p._id === lightboxPhoto._id);
                  setLightboxPhoto(photos[idx - 1]);
                }}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 text-gray-400 hover:text-yellow-400 transition-colors text-2xl font-bold hidden sm:block"
              >
                ←
              </button>
            )}
            {photos.findIndex(p => p._id === lightboxPhoto._id) < photos.length - 1 && (
              <button
                onClick={() => {
                  const idx = photos.findIndex(p => p._id === lightboxPhoto._id);
                  setLightboxPhoto(photos[idx + 1]);
                }}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 text-gray-400 hover:text-yellow-400 transition-colors text-2xl font-bold hidden sm:block"
              >
                →
              </button>
            )}

            {/* Image */}
            <img
              src={lightboxPhoto.imageUrl}
              alt={lightboxPhoto.title}
              className="w-full rounded-2xl border border-white/10 shadow-2xl object-contain max-h-[75vh]"
              onError={(e) => {
                e.target.src = `https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=800&h=600&fit=crop&q=80`;
              }}
            />

            {/* Caption */}
            <div className="mt-4 text-center space-y-1">
              <div className="flex items-center justify-center gap-2">
                <span className="text-yellow-400 text-[10px] font-bold uppercase bg-yellow-400/10 px-2 py-0.5 rounded-full border border-yellow-400/20">
                  {lightboxPhoto.category}
                </span>
              </div>
              <p className="text-white font-bold text-lg">{lightboxPhoto.title}</p>
              {lightboxPhoto.caption && (
                <p className="text-gray-400 text-sm max-w-lg mx-auto leading-relaxed">{lightboxPhoto.caption}</p>
              )}
              <p className="text-gray-600 text-xs">
                {photos.findIndex(p => p._id === lightboxPhoto._id) + 1} / {photos.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
