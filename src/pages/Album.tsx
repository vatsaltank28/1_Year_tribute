import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Cat } from 'lucide-react';
import { mainPhotos, catPhotos, type Photo } from '../data/photos';

export default function Album() {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const [activeGallery, setActiveGallery] = useState<Photo[] | null>(null);

  const openLightbox = (index: number, gallery: Photo[]) => {
    setActiveGallery(gallery);
    setSelectedPhotoIndex(index);
  };

  const closeLightbox = () => {
    setSelectedPhotoIndex(null);
    setActiveGallery(null);
  };

  const nextPhoto = () => {
    if (selectedPhotoIndex !== null && activeGallery) {
      setSelectedPhotoIndex((selectedPhotoIndex + 1) % activeGallery.length);
    }
  };

  const prevPhoto = () => {
    if (selectedPhotoIndex !== null && activeGallery) {
      setSelectedPhotoIndex((selectedPhotoIndex - 1 + activeGallery.length) % activeGallery.length);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedPhotoIndex === null) return;
      if (e.key === 'ArrowRight') {
        if (selectedPhotoIndex !== null && activeGallery) {
          setSelectedPhotoIndex((selectedPhotoIndex + 1) % activeGallery.length);
        }
      }
      if (e.key === 'ArrowLeft') {
        if (selectedPhotoIndex !== null && activeGallery) {
          setSelectedPhotoIndex((selectedPhotoIndex - 1 + activeGallery.length) % activeGallery.length);
        }
      }
      if (e.key === 'Escape') closeLightbox();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPhotoIndex, activeGallery]);

  return (
    <div className="bg-gray-100 min-h-screen text-gray-900 pt-24 pb-32 px-4 relative overflow-hidden">

      {/* 11. Photo Gallery */}
      <div className="max-w-6xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl font-display font-black text-center mb-16 text-electric-purple"
        >
          The Album
        </motion.h1>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6 space-y-6">
          {mainPhotos.map((photo, i) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "50px" }}
              transition={{ delay: (i % 5) * 0.1, type: "spring", bounce: 0.4 }}
              whileHover={{ scale: 1.02, rotate: (i % 2 === 0 ? 1 : -1) * 2 }}
              className="break-inside-avoid cursor-pointer relative group"
              onClick={() => openLightbox(i, mainPhotos)}
            >
              <div className="bg-white p-3 shadow-lg border border-gray-200 transform transition-transform"
                   style={{ transform: `rotate(${(i % 3) * 2 - 2}deg)` }}>
                {/* Washi Tape */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 bg-hot-pink/40 -rotate-2 z-10" />

                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="w-full h-auto object-cover"
                />

                {photo.caption && (
                  <p className="font-body text-sm mt-3 text-gray-600 font-bold text-center">
                    {photo.caption}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bonus: The Cats Strip */}
        <div className="mt-32">
          <div className="flex items-center gap-4 mb-8 justify-center">
            <Cat className="text-hot-pink" size={32} />
            <h2 className="text-4xl font-display font-bold text-gray-800">Bonus: The Cats</h2>
            <Cat className="text-hot-pink" size={32} />
          </div>

          <div className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory px-4 scrollbar-hide">
            {catPhotos.map((cat, i) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex-none w-64 snap-center cursor-pointer"
                onClick={() => openLightbox(i, catPhotos)}
              >
                <div className="bg-white p-4 rounded-3xl shadow-xl border-4 border-black transform rotate-2">
                  <img src={cat.src} alt={cat.alt} className="w-full aspect-square object-cover rounded-xl mb-4" />
                  <p className="font-body text-center font-bold text-xl">{cat.caption}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 12. The Closing Letter */}
        <div className="mt-32 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white p-8 md:p-12 rounded-[3rem] shadow-2xl border-4 border-black text-lg font-body space-y-6"
          >
            <p>Okay, serious time for a second.</p>
            <p>
              I know we joke a lot, but I really meant it when I said your birthday message to me is something I'm going to hold onto for a long time. It was the kindest thing anyone has written for me.
            </p>
            <p>
              ...and that, Fatema, is exactly why you haven't gotten a legit MVP since. The universe had to balance it out. Sorry, I don't make the rules.
            </p>
            <p className="opacity-80">
              I know life's busier now. We don't talk every single day anymore, and that's okay. The fact that it's still steady, that we can just jump back into it without missing a beat — that means a lot. This year was just the loading screen.
            </p>
            <p className="text-2xl font-display font-bold text-center mt-12 text-lime-600">
              Without Mobile Legends, we'd never have met.
            </p>
            <div className="text-center pt-8 border-t-2 border-dashed border-gray-300">
              <p className="font-bold mb-4">GG WP. See you next match.</p>
              <div className="w-full bg-gray-200 h-6 rounded-full overflow-hidden border-2 border-black">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "15%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                  className="h-full bg-electric-purple flex items-center justify-end px-2"
                >
                  <span className="text-xs text-white font-mono animate-pulse">Year 2: Loading...</span>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>

      </div>

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {selectedPhotoIndex !== null && activeGallery && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-white hover:text-hot-pink transition-colors z-[110]"
            >
              <X size={40} />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); prevPhoto(); }}
              className="absolute left-6 text-white hover:text-hot-pink transition-colors z-[110] p-4 hidden md:block"
            >
              <ChevronLeft size={48} />
            </button>

            <motion.div
              key={selectedPhotoIndex}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={1}
              onDragEnd={(_, { offset }) => {
                const swipe = offset.x;
                if (swipe < -50) nextPhoto();
                else if (swipe > 50) prevPhoto();
              }}
              className="relative max-w-4xl max-h-[80vh] cursor-grab active:cursor-grabbing"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={activeGallery[selectedPhotoIndex].src}
                alt={activeGallery[selectedPhotoIndex].alt}
                className="max-w-full max-h-[80vh] object-contain rounded-xl shadow-2xl border-4 border-white"
              />
              {activeGallery[selectedPhotoIndex].caption && (
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 pt-12 rounded-b-xl text-center">
                  <p className="text-white font-body font-bold text-lg">
                    {activeGallery[selectedPhotoIndex].caption}
                  </p>
                </div>
              )}
            </motion.div>

            <button
              onClick={(e) => { e.stopPropagation(); nextPhoto(); }}
              className="absolute right-6 text-white hover:text-hot-pink transition-colors z-[110] p-4 hidden md:block"
            >
              <ChevronRight size={48} />
            </button>

            {/* Mobile swipe hint */}
            <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/50 font-body text-sm md:hidden pointer-events-none">
              Swipe to navigate
            </p>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
