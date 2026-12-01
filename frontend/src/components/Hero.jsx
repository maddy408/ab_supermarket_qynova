// frontend/src/components/Hero.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Sparkles, CheckCircle2, ShoppingCart } from 'lucide-react';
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
      className="relative bg-gradient-to-br from-[#F7F4EA] via-[#EDF4EC] to-[#F7F4EA] text-[#454B46] overflow-hidden min-h-[calc(100vh-110px)] flex items-center"
    >
      {/* Subtle interactive sparkle particles backdrop */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-35">
        <SparklesCore
          id="hero-sparkles"
          background="transparent"
          minSize={0.5}
          maxSize={1.5}
          particleDensity={28}
          speed={1.0}
          className="w-full h-full"
          particleColor="#2E7658"
        />
      </div>

      {/* Subtle warm lighting glow */}
      <div className="absolute top-0 right-1/4 -translate-y-1/2 w-96 h-96 bg-[#E56A22]/10 rounded-full blur-3xl pointer-events-none" />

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
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E56A22] text-white text-xs font-bold tracking-widest uppercase shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>YOUR NEIGHBOURHOOD SUPERMARKET</span>
            </motion.div>

            {/* Headings */}
            <motion.div variants={itemVariants} className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-black tracking-tight leading-[1.08] text-[#173F35]">
                Everything Your Home Needs.
              </h1>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-black tracking-tight text-[#E56A22]">
                Quality You Can Trust.
              </h2>
            </motion.div>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-[#454B46] text-base sm:text-lg leading-relaxed max-w-xl"
            >
              Discover groceries, everyday essentials and quality products at AB Super Market.
            </motion.p>

            {/* Quick FMCG & Lifestyle Highlights (Zero vegetables/fruits) */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 gap-x-4 gap-y-2.5 pt-1 text-xs sm:text-sm font-semibold text-[#173F35]"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#E56A22] shrink-0" />
                <span>Atta, Rice, Dal &amp; Oils</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#E56A22] shrink-0" />
                <span>Dairy, Biscuits &amp; Snacks</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#E56A22] shrink-0" />
                <span>Beverages &amp; Home Care</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#E56A22] shrink-0" />
                <span>Toys, Gifts &amp; Accessories</span>
              </div>
            </motion.div>

            {/* CTA Buttons (Primary: Explore Departments, Secondary: Visit Our Store) */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 pt-3"
            >
              <ShinyButton href="#departments" className="px-8 py-4 text-base text-center group">
                <span>Explore Departments</span>
                <ArrowRight className="w-5 h-5 text-[#E56A22] group-hover:translate-x-1 transition-transform" />
              </ShinyButton>
              <motion.a
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#location"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-bold bg-[#FFFFFF] text-[#173F35] border border-[#173F35]/20 hover:bg-[#2E7658] hover:text-white hover:border-[#2E7658] transition-colors shadow-sm text-center"
              >
                <MapPin className="w-5 h-5 text-[#E56A22]" />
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
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-[#FFFFFF] bg-[#FFFFFF] group">
                <img
                  src="/assets/images/hero-supermarket.jpg"
                  alt="AB Super Market bright aisles filled with packaged groceries, beverages, biscuits and snacks"
                  className="w-full h-[360px] sm:h-[460px] lg:h-[520px] object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#173F35]/75 via-[#173F35]/10 to-transparent" />

                {/* Bottom Store Banner inside Hero Frame */}
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 p-3.5 sm:p-4 rounded-2xl bg-[#FFFFFF]/95 backdrop-blur-md border border-[#173F35]/10 shadow-lg flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-[#EDF4EC] text-[#173F35] flex items-center justify-center shrink-0">
                      <ShoppingCart className="w-5 h-5 text-[#E56A22]" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] text-[#E56A22] font-extrabold uppercase tracking-wider truncate">
                        Complete Family Hypermarket
                      </p>
                      <p className="text-xs sm:text-sm font-bold text-[#173F35] truncate">
                        Groceries • Snacks • Home Care • Gifts &amp; Toys
                      </p>
                    </div>
                  </div>
                  <BrandLogo size="sm" />
                </div>
              </div>

              {/* Subtle Floating Product Basket Strip (Desktop/Tablet) */}
              <div className="hidden sm:grid grid-cols-4 gap-2.5 mt-3.5 px-1">
                {[
                  { src: '/assets/images/departments/atta-rice-dal.jpg', label: 'Atta & Rice' },
                  { src: '/assets/images/departments/cooking-oils-ghee.jpg', label: 'Oils & Ghee' },
                  { src: '/assets/images/departments/chocolates-sweets.jpg', label: 'Sweets' },
                  { src: '/assets/images/departments/home-care.jpg', label: 'Home Care' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="bg-[#FFFFFF] rounded-2xl p-1.5 shadow-md border border-[#173F35]/10 flex items-center gap-2"
                  >
                    <img
                      src={item.src}
                      alt={item.label}
                      className="w-10 h-10 rounded-xl object-cover shrink-0"
                    />
                    <span className="text-[11px] font-bold text-[#173F35] leading-tight pr-1">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Decorative soft glow behind hero frame */}
            <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-[#2E7658]/15 to-[#E56A22]/10 -z-10 blur-md" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
