// frontend/src/components/AboutSection.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, User, Sparkles, Clock, Phone } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import { ShinyButton } from '@/components/ui/shiny-button';

const AboutSection = () => {
  const { settings } = useSettings();

  return (
    <section id="about" className="py-20 lg:py-28 bg-[#FFFFFF] relative overflow-hidden border-t border-[#E6A832]/30">
      {/* Decorative accent element */}
      <div className="absolute top-12 left-0 w-2 h-24 bg-gradient-to-b from-[#FCE694] via-[#E6A832] to-[#B97410] rounded-r-full shadow-[0_0_12px_rgba(230,168,50,0.6)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column - Supermarket Staff & Packaged Aisles */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-[#FFFFFF] ring-1 ring-[#D7A64D]/45 group">
              <img
                src="/assets/images/about-supermarket.jpg"
                alt="AB Super Market store team organising packaged groceries and snacks aisles"
                className="w-full h-[440px] sm:h-[500px] object-cover object-top group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#280610]/70 via-transparent to-transparent" />
              
              {/* Overlay card */}
              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-[#FFFFFF]/95 backdrop-blur-md shadow-lg border border-[#D7A64D]/55 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0E225C]">Store Ownership</span>
                  <h4 className="text-base font-extrabold text-[#0B1A4A]">{settings.owner_name}</h4>
                  <p className="text-xs text-[#000000]">{settings.business_name}</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-[#FFF8ED] text-[#0B1A4A] border border-[#D7A64D]/45 flex items-center justify-center font-bold">
                  <User className="w-6 h-6" />
                </div>
              </div>
            </div>

            {/* Subtle warm corner accent */}
            <div className="absolute -bottom-4 -left-4 w-28 h-28 bg-[#D7A64D]/15 rounded-3xl -z-10 blur-xl" />
          </motion.div>

          {/* Right Column - Text & Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="gold-badge-shine inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-extrabold tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5 text-[#FFF9DC]" />
              <span>ABOUT AB SUPER MARKET</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0B1A4A] tracking-tight leading-tight">
              Your Neighbourhood Shopping Destination
            </h2>

            <p className="text-[#000000] text-base sm:text-lg leading-relaxed">
              AB Super Market is your local hypermarket for everyday family shopping in
              Pavoorchatram. From atta, rice, masalas, oils, dairy, snacks and home care to fashion
              accessories, gifts, toys and storage utility items, every shelf is curated for easy,
              pleasant family shopping.
            </p>

            {/* Key Information Cards (White #FFFFFF) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#D7A64D]/50 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-2 text-[#0E225C] mb-1">
                  <User className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">Business Owner</span>
                </div>
                <p className="font-bold text-[#0B1A4A] text-base">{settings.owner_name}</p>
                <p className="text-xs text-[#000000] mt-0.5">{settings.business_name}</p>
                {settings.owner_phone && (
                  <a
                    href={`tel:${settings.owner_phone.replace(/[^0-9+]/g, '')}`}
                    className="inline-block text-xs font-bold text-[#0E225C] hover:underline mt-1"
                  >
                    {settings.owner_phone}
                  </a>
                )}
              </div>

              <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#D7A64D]/50 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-2 text-[#0E225C] mb-1">
                  <Clock className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">Store Timings</span>
                </div>
                <p className="font-bold text-[#0B1A4A] text-base">7:00 AM – 10:00 PM</p>
                <p className="text-xs text-[#0E225C] font-semibold mt-0.5">Open All 7 Days</p>
              </div>
            </div>

            {/* Address box */}
            <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#D7A64D]/50 shadow-sm flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#FFF8ED] text-[#0B1A4A] border border-[#D7A64D]/45 flex items-center justify-center shrink-0 mt-0.5">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#0E225C]">Store Address</span>
                <p className="text-sm font-semibold text-[#000000] mt-0.5">{settings.address}</p>
              </div>
            </div>

            {/* Direct action buttons */}
            <div className="flex items-center gap-4 pt-2">
              <ShinyButton href="#contact" className="px-6 py-3 text-sm">
                <span>Get in Touch</span>
              </ShinyButton>
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                href={`tel:${settings.phone.replace(/[^0-9+]/g, '')}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold bg-[#0B1A4A] text-[#FFF8ED] border border-[#E6A832] hover:bg-[#0E225C] transition-all"
              >
                <Phone className="w-4 h-4 gold-icon-glow" />
                <span>Call Store</span>
              </motion.a>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;
