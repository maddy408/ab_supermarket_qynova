// frontend/src/components/Hero.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Sparkles, Check, ShoppingCart } from 'lucide-react';
import { SparklesCore } from '@/components/ui/sparkles';
import { ShinyButton } from '@/components/ui/shiny-button';
import BrandLogo from './BrandLogo';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.08 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      id="home"
      className="relative bg-[#FFFFFF] text-[#35131D] overflow-hidden min-h-[calc(100vh-110px)] flex items-center border-b border-[#D7A64D]/30"
    >
      {/* Subtle Champagne Gold sparkle particles backdrop */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-40">
        <SparklesCore
          id="hero-sparkles"
          background="transparent"
          minSize={0.5}
          maxSize={1.5}
          particleDensity={28}
          speed={1.0}
          className="w-full h-full"
          particleColor="#E6A832"
        />
      </div>

      {/* Subtle warm gold radial glow */}
      <div className="absolute top-0 right-1/4 -translate-y-1/2 w-96 h-96 bg-[#E6A832]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 lg:py-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column - Hero Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-6 space-y-6"
          >
            {/* Eyebrow Badge */}
            <motion.div
              variants={itemVariants}
              className="gold-badge-shine inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-extrabold tracking-widest uppercase"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#FFF9DC]" />
              <span>YOUR NEIGHBOURHOOD SUPERMARKET</span>
            </motion.div>

            {/* Headings */}
            <motion.div variants={itemVariants} className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-black tracking-tight leading-[1.08] text-[#50091D]">
                Everything Your Home Needs.
              </h1>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-black tracking-tight text-gold-shine">
                Quality You Can Trust.
              </h2>
            </motion.div>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-[#35131D] text-base sm:text-lg leading-relaxed max-w-xl"
            >
              Discover groceries, everyday essentials and quality products at AB Super Market.
            </motion.p>

            {/* Quick FMCG & Lifestyle Highlights */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 gap-x-4 gap-y-2.5 pt-1 text-xs sm:text-sm font-semibold text-[#35131D]"
            >
              <div className="flex items-center gap-2.5">
                <span className="gold-check-circle w-4 h-4 rounded-full inline-flex items-center justify-center shrink-0">
                  <Check className="w-2.5 h-2.5 stroke-[3]" />
                </span>
                <span>Atta, Rice, Dal &amp; Oils</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="gold-check-circle w-4 h-4 rounded-full inline-flex items-center justify-center shrink-0">
                  <Check className="w-2.5 h-2.5 stroke-[3]" />
                </span>
                <span>Dairy, Biscuits &amp; Snacks</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="gold-check-circle w-4 h-4 rounded-full inline-flex items-center justify-center shrink-0">
                  <Check className="w-2.5 h-2.5 stroke-[3]" />
                </span>
                <span>Beverages &amp; Home Care</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="gold-check-circle w-4 h-4 rounded-full inline-flex items-center justify-center shrink-0">
                  <Check className="w-2.5 h-2.5 stroke-[3]" />
                </span>
                <span>Toys, Gifts &amp; Accessories</span>
              </div>
            </motion.div>

            {/* CTA Buttons (Primary Shining Gold, Secondary Burgundy + Gold border) */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 pt-3"
            >
              <ShinyButton href="#departments" className="px-8 py-4 text-base text-center group">
                <span>Explore Departments</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </ShinyButton>
              <motion.a
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#location"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-bold bg-[#50091D] text-[#FFF8ED] border border-[#E6A832] hover:bg-[#800F32] transition-colors shadow-md text-center"
              >
                <MapPin className="w-5 h-5 gold-icon-glow" />
                <span>Visit Our Store</span>
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right Column - Supermarket Aisle + Packaged Product Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
            className="lg:col-span-6 relative"
          >
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative"
            >
              {/* Main High-Res Bright Supermarket Showcase */}
              <div className="relative rounded-3xl overflow-hidden shadow-[0_20px_50px_-12px_rgba(217,146,29,0.28)] border-2 border-[#E6A832]/80 bg-[#FFFFFF] group">
                <img
                  src="/assets/images/hero-supermarket.jpg"
                  alt="AB Super Market bright aisles filled with packaged groceries, beverages, biscuits and snacks"
                  className="w-full h-[360px] sm:h-[460px] lg:h-[520px] object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#280610]/75 via-[#50091D]/10 to-transparent" />

                {/* Bottom Store Banner inside Hero Frame */}
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 p-3.5 sm:p-4 rounded-2xl bg-[#FFFFFF]/95 backdrop-blur-md border border-[#E6A832]/75 shadow-lg flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-[#50091D] text-[#FCE694] flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(230,168,50,0.45)]">
                      <ShoppingCart className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] text-[#800F32] font-extrabold uppercase tracking-wider truncate">
                        Complete Family Hypermarket
                      </p>
                      <p className="text-xs sm:text-sm font-bold text-[#35131D] truncate">
                        Groceries • Snacks • Home Care • Gifts &amp; Toys
                      </p>
                    </div>
                  </div>
                  <BrandLogo size="sm" />
                </div>
              </div>

              {/* Subtle Floating Product Basket Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-3.5 px-1">
                {[
                  { src: '/assets/images/departments/atta-rice-dal.jpg', label: 'Atta & Rice' },
                  { src: '/assets/images/departments/cooking-oils-ghee.jpg', label: 'Oils & Ghee' },
                  { src: '/assets/images/departments/chocolates-sweets.jpg', label: 'Sweets' },
                  { src: '/assets/images/departments/home-care.jpg', label: 'Home Care' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="bg-[#FFFFFF] rounded-2xl p-1.5 shadow-md border border-[#E6A832]/65 flex items-center gap-2"
                  >
                    <img
                      src={item.src}
                      alt={item.label}
                      className="w-10 h-10 rounded-xl object-cover shrink-0"
                    />
                    <span className="text-[11px] font-bold text-[#35131D] leading-tight pr-1">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Decorative soft gold glow behind hero frame */}
            <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-[#E6A832]/20 to-[#FCE694]/15 -z-10 blur-md" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
