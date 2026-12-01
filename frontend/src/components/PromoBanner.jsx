// frontend/src/components/PromoBanner.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, MapPin, Sparkles } from 'lucide-react';
import { SparklesCore } from '@/components/ui/sparkles';
import { ShinyButton } from '@/components/ui/shiny-button';

const PromoBanner = () => {
  return (
    <section className="relative bg-[#173F35] text-white py-20 lg:py-24 overflow-hidden">
      {/* Background Image with Deep Forest Overlay (Packaged Grocery Aisle) */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/images/promo-banner.jpg"
          alt="Well-stocked supermarket aisles at AB Super Market"
          className="w-full h-full object-cover object-center opacity-20"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#173F35] via-[#173F35]/90 to-[#173F35]/80" />
        <div className="absolute inset-0 pointer-events-none opacity-45">
          <SparklesCore
            id="promo-sparkles"
            background="transparent"
            minSize={0.4}
            maxSize={1.2}
            particleDensity={35}
            speed={1}
            className="w-full h-full"
            particleColor="#FFFFFF"
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E56A22] text-white text-xs font-extrabold tracking-wider uppercase shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>LOCAL CONVENIENCE</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white">
            Your Everyday Needs, <br className="hidden sm:inline" />
            <span className="text-[#E56A22]">All in One Place.</span>
          </h2>

          <p className="text-white/85 text-base sm:text-lg leading-relaxed max-w-2xl">
            Make every shopping visit simple and convenient with AB Super Market. We bring together
            pantry groceries, dairy &amp; breakfast favourites, snacks, personal care, toys, fashion
            accessories, and monthly combo packs under one welcoming roof.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <ShinyButton href="#location" variant="orange" className="px-8 py-4 text-base text-center">
              <MapPin className="w-5 h-5" />
              <span>Visit AB Super Market</span>
            </ShinyButton>
            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-bold bg-white/10 text-white border border-white/25 hover:bg-[#2E7658] hover:border-[#2E7658] transition-all text-center"
            >
              <ShoppingBag className="w-5 h-5 text-[#E56A22]" />
              <span>Store Enquiries</span>
            </motion.a>
          </div>

          <div className="pt-4 border-t border-white/15 flex flex-wrap items-center gap-6 text-xs text-white/80">
            <span>• 100% Genuine Branded Essentials</span>
            <span>• Clean &amp; Comfortable Shopping Aisles</span>
            <span>• Cash, Google Pay &amp; UPI Checkout</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PromoBanner;
