// frontend/src/components/GallerySection.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, X, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

const galleryItems = [
  {
    id: 1,
    title: 'Modern Supermarket Aisles',
    category: 'Store Interior',
    image: '/assets/images/hero-supermarket.jpg',
    description: 'Bright overhead lighting and neatly stocked aisles for biscuits, snacks, and beverages.',
  },
  {
    id: 2,
    title: 'Dedicated Shelf Replenishment',
    category: 'Our Team',
    image: '/assets/images/about-supermarket.jpg',
    description: 'Courteous supermarket staff keeping snacks, instant noodles, and staples freshly stocked.',
  },
  {
    id: 3,
    title: 'Friendly Customer Assistance',
    category: 'Service',
    image: '/assets/images/gallery-friendly-service.jpg',
    description: 'Helpful in-store staff guiding families to sauces, condiments, and daily essentials.',
  },
  {
    id: 4,
    title: 'Breakfast, Tea & Coffee Aisle',
    category: 'Packaged Goods',
    image: '/assets/images/promo-banner.jpg',
    description: 'Dedicated shelves for breakfast cereals, biscuits, coffee, tea, and chilled dairy.',
  },
  {
    id: 5,
    title: 'Cooking Oils & Pantry Staples',
    category: 'Grocery Aisles',
    image: '/assets/images/gallery-interior.jpg',
    description: 'Organised racks of cooking oils, packaged sauces, flours, and everyday staples.',
  },
  {
    id: 6,
    title: 'Chilled Dairy & Beverages',
    category: 'Dairy Cooler',
    image: '/assets/images/gallery-dairy.jpg',
    description: 'Temperature-controlled coolers stocked with fresh milk cartons, yoghurt, and cold drinks.',
  },
  {
    id: 7,
    title: 'Noodles, Snacks & Savouries',
    category: 'Snacks & Instant Food',
    image: '/assets/images/gallery-exterior.jpg',
    description: 'Well-lit supermarket aisles packed with instant noodles, chips, and family savouries.',
  },
  {
    id: 8,
    title: 'Family Shopping Environment',
    category: 'Atmosphere',
    image: '/assets/images/gallery-shopping.jpg',
    description: 'Wide walkways designed for smooth trolley movement across cereals, drinks, and home goods.',
  },
];

const GallerySection = () => {
  const [activeImageIndex, setActiveImageIndex] = useState(null);

  const openLightbox = (index) => {
    setActiveImageIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setActiveImageIndex(null);
    document.body.style.overflow = 'auto';
  };

  const nextImage = (e) => {
    e.stopPropagation();
    setActiveImageIndex((prev) => (prev + 1) % galleryItems.length);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setActiveImageIndex((prev) => (prev - 1 + galleryItems.length) % galleryItems.length);
  };

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-[#FFFFFF] relative border-y border-[#D7A64D]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <div className="gold-badge-shine inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-extrabold tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#FFF9DC]" />
            <span>STORE TOUR &amp; ATMOSPHERE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0B1A4A] tracking-tight">
            Take a Visual Tour of AB Super Market
          </h2>
          <p className="text-[#000000] text-base sm:text-lg">
            A glimpse into our bright packaged-goods aisles, chilled dairy coolers, and welcoming shopping atmosphere.
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: (idx % 4) * 0.08 }}
              whileHover={{ y: -5 }}
              onClick={() => openLightbox(idx)}
              className="group relative h-72 rounded-3xl overflow-hidden cursor-pointer bg-[#F3E4CC] border border-[#D7A64D]/45 shadow-sm hover:shadow-2xl transition-shadow duration-300"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#280610]/92 via-[#0B1A4A]/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-[#FFF8ED]">
                <span className="text-xs uppercase tracking-wider font-bold text-[#FCE694]">
                  {item.category}
                </span>
                <h3 className="text-lg font-bold tracking-tight mt-1">{item.title}</h3>
                <div className="mt-3 flex items-center gap-2 text-xs text-[#FFF8ED]/90">
                  <Eye className="w-4 h-4 text-[#FCE694] gold-icon-glow" />
                  <span>Click to view full photo</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Interactive Lightbox Modal */}
      <AnimatePresence>
        {activeImageIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#280610]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            onClick={closeLightbox}
          >
            {/* Close button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-[#0B1A4A]/80 border border-[#D7A64D]/55 hover:bg-[#D7A64D] hover:text-[#280610] text-[#FFF8ED] flex items-center justify-center transition-colors z-50"
              aria-label="Close image modal"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Previous button */}
            <button
              onClick={prevImage}
              className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#0B1A4A]/80 border border-[#D7A64D]/55 hover:bg-[#0E225C] hover:border-[#F3D58A] text-[#FFF8ED] flex items-center justify-center transition-all z-50"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-7 h-7" />
            </button>

            {/* Next button */}
            <button
              onClick={nextImage}
              className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#0B1A4A]/80 border border-[#D7A64D]/55 hover:bg-[#0E225C] hover:border-[#F3D58A] text-[#FFF8ED] flex items-center justify-center transition-all z-50"
              aria-label="Next image"
            >
              <ChevronRight className="w-7 h-7" />
            </button>

            {/* Lightbox Content Container */}
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="max-w-4xl w-full bg-[#FFF8ED] rounded-3xl overflow-hidden border border-[#D7A64D]/60 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative max-h-[70vh] bg-[#280610] flex items-center justify-center overflow-hidden">
                <img
                  src={galleryItems[activeImageIndex].image}
                  alt={galleryItems[activeImageIndex].title}
                  className="max-h-[70vh] w-auto object-contain"
                />
              </div>
              <div className="p-6 bg-[#FFF8ED] text-[#000000] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <span className="text-xs uppercase font-extrabold tracking-widest text-[#0E225C]">
                    {galleryItems[activeImageIndex].category} • {activeImageIndex + 1} of {galleryItems.length}
                  </span>
                  <h3 className="text-xl font-bold mt-1 text-[#0B1A4A]">
                    {galleryItems[activeImageIndex].title}
                  </h3>
                  <p className="text-sm text-[#000000] mt-1 max-w-xl">
                    {galleryItems[activeImageIndex].description}
                  </p>
                </div>
                <span className="text-xs px-3 py-1.5 rounded-full bg-[#F3E4CC] border border-[#D7A64D]/50 text-[#0B1A4A] font-semibold shrink-0">
                  AB Super Market, Pavoorchatram
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GallerySection;
