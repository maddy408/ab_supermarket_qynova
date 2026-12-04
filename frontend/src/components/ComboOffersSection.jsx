// frontend/src/components/ComboOffersSection.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ShoppingBag, ArrowRight, PackageCheck, CheckCircle2 } from 'lucide-react';
import { ShinyButton } from '@/components/ui/shiny-button';

const ComboOffersSection = () => {
  const highlights = [
    'Monthly Atta, Rice & Dal Pantry Packs',
    'Home Care & Cleaning Value Sets',
    'Family Snacks, Biscuits & Beverage Combos',
    'Festive Gift & Sweet Assortment Boxes',
  ];

  return (
    <section id="combo-offers" className="py-16 lg:py-24 bg-[#FFFFFF] border-y border-[#D7A64D]/25 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{ background: 'linear-gradient(135deg, #0B1A4A 0%, #0E225C 60%, #0B1A4A 100%)' }}
          className="relative rounded-3xl overflow-hidden text-[#FFF8ED] shadow-2xl border-2 border-[#E6A832]/80"
        >
          {/* Subtle decorative light accents */}
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#FCE694]/18 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#280610]/40 blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center p-8 sm:p-10 lg:p-14 relative z-10">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="gold-badge-shine inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-extrabold tracking-wider uppercase"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#FFF9DC]" />
                <span>IN-STORE COMBO OFFERS</span>
              </motion.div>

              <div className="space-y-3">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-[#FFF8ED]">
                  More Value.{' '}
                  <span className="text-gold-shine-bright">More Savings.</span>
                </h2>
                <p className="text-base sm:text-lg font-medium text-[#FCE694]">
                  Discover special combo offers on your everyday essentials.
                </p>
              </div>

              <p className="text-sm sm:text-base text-[#F3E4CC] leading-relaxed">
                At AB Super Market, we curate practical family combo bundles across pantry staples,
                cooking oils, beverages, biscuits, personal care, and household cleaning products —
                all available directly in our Pavoorchatram store.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {highlights.map((item, index) => (
                  <div key={index} className="flex items-start gap-2 text-xs sm:text-sm text-[#FFF8ED]">
                    <CheckCircle2 className="w-4 h-4 text-[#FCE694] gold-icon-glow shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-3">
                <ShinyButton
                  href="#departments"
                  className="px-7 py-3.5 text-sm text-center"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Explore Combo Aisles</span>
                </ShinyButton>
                <a
                  href="#location"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold bg-[#280610]/70 text-[#FFF8ED] border border-[#E6A832] hover:bg-[#0E225C] transition-all text-center"
                >
                  <span>Visit Our Store</span>
                  <ArrowRight className="w-4 h-4 gold-icon-glow" />
                </a>
              </div>
            </div>

            {/* Right Visual Product Composition */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-12 gap-4 items-center">
                <div className="col-span-7">
                  <div className="rounded-2xl sm:rounded-3xl overflow-hidden border-2 border-[#D7A64D]/60 shadow-2xl bg-[#FFF8ED] aspect-[4/3] group">
                    <img
                      src="/assets/images/departments/combo-offers.jpg"
                      alt="AB Super Market family grocery and household combo bundle"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className="col-span-5 space-y-4">
                  <div className="rounded-2xl overflow-hidden border-2 border-[#D7A64D]/45 shadow-xl aspect-[4/3] group">
                    <img
                      src="/assets/images/gallery-snacks.jpg"
                      alt="Assorted family snack and grocery bags at AB Super Market"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-4 rounded-2xl bg-[#280610]/65 backdrop-blur-md border border-[#D7A64D]/45 space-y-1">
                    <div className="flex items-center gap-1.5 text-[#D7A64D] text-xs font-extrabold uppercase tracking-wider">
                      <PackageCheck className="w-4 h-4" />
                      <span>Family Bundles</span>
                    </div>
                    <p className="text-xs text-[#F3E4CC] leading-snug">
                      Ask our billing desk for current in-store family &amp; festival packs.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ComboOffersSection;
