// frontend/src/components/ContactSection.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MessageSquare, MapPin, Clock, Store, Sparkles, Navigation } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import { ShinyButton } from '@/components/ui/shiny-button';

const ContactSection = () => {
  const { settings } = useSettings();
  const cleanPhone = settings.phone ? settings.phone.replace(/[^0-9+]/g, '') : '+919791914224';
  const cleanOwnerPhone = settings.owner_phone ? settings.owner_phone.replace(/[^0-9+]/g, '') : '+919486285457';
  const cleanWhatsapp = settings.whatsapp ? settings.whatsapp.replace(/[^0-9]/g, '') : '919791914224';
  const storeCoords = `${settings.latitude || '8.916881'},${settings.longitude || '77.381744'}`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${storeCoords}`;

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#FFFFFF] text-[#000000] relative overflow-hidden">
      {/* Subtle decorative glow */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#D7A64D]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <div className="gold-badge-shine inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-extrabold tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#FFF9DC]" />
            <span>CONTACT OUR STORE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#000000] tracking-tight">
            We'd Love to Welcome You!
          </h2>
          <p className="text-[#000000] text-base sm:text-lg">
            Reach our store directly by phone, WhatsApp, or email, or visit us on Surandai Road in Pavoorchatram.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

          {/* Left Column - Direct Contact Cards */}
          <div className="lg:col-span-6 space-y-6 flex flex-col">
            <div className="space-y-3">
              <span className="text-xs uppercase tracking-widest font-extrabold text-[#000000]">
                DIRECT STORE CONNECT
              </span>
              <h3 className="text-3xl font-black text-[#000000] tracking-tight">
                {settings.business_name}
              </h3>
              <p className="text-[#000000] text-sm leading-relaxed">
                Connect directly with store management for product stock details, family festive packs, or store hours.
              </p>
            </div>

            <div className="space-y-4">
              {/* Phone Action */}
              <a
                href={`tel:${cleanPhone}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-[#FFFFFF] border border-[#D7A64D]/50 hover:border-[#0E225C] shadow-sm hover:shadow-md transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#0B1A4A] text-[#F3D58A] border border-[#D7A64D]/45 flex items-center justify-center shrink-0 group-hover:bg-[#0E225C] group-hover:scale-105 transition-all shadow-sm">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs text-[#000000]/75 uppercase font-semibold">Call Store Directly</span>
                  <p className="text-base font-bold text-[#000000] group-hover:text-[#0E225C] transition-colors">
                    {settings.phone}
                  </p>
                </div>
              </a>

              {/* Owner Personal Phone Action */}
              <a
                href={`tel:${cleanOwnerPhone}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-[#FFFFFF] border border-[#D7A64D]/50 hover:border-[#0E225C] shadow-sm hover:shadow-md transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#0B1A4A] text-[#F3D58A] border border-[#D7A64D]/45 flex items-center justify-center shrink-0 group-hover:bg-[#0E225C] group-hover:scale-105 transition-all shadow-sm">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs text-[#000000]/75 uppercase font-semibold">Owner Personal ({settings.owner_name})</span>
                  <p className="text-base font-bold text-[#000000] group-hover:text-[#0E225C] transition-colors">
                    {settings.owner_phone}
                  </p>
                </div>
              </a>

              {/* WhatsApp Action */}
              <a
                href={`https://wa.me/${cleanWhatsapp}?text=Hello%20AB%20Super%20Market,%20I%20would%20like%20information%20about%20your%20store.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-[#FFFFFF] border border-[#D7A64D]/50 hover:border-[#0E225C] shadow-sm hover:shadow-md transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#0E225C] text-[#FFF8ED] border border-[#D7A64D]/45 flex items-center justify-center shrink-0 group-hover:bg-[#0B1A4A] group-hover:scale-105 transition-all shadow-sm">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs text-[#000000]/75 uppercase font-semibold">WhatsApp Message</span>
                  <p className="text-base font-bold text-[#000000] group-hover:text-[#0E225C] transition-colors">
                    {settings.whatsapp}
                  </p>
                </div>
              </a>

              {/* Email Action */}
              <a
                href={`mailto:${settings.email}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6A832]/55 hover:border-[#E6A832] shadow-sm hover:shadow-md transition-all group"
              >
                <div className="gold-btn-shine w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="overflow-hidden">
                  <span className="text-xs text-[#000000]/75 uppercase font-semibold">Official Email</span>
                  <p className="text-base font-bold text-[#000000] group-hover:text-[#0E225C] transition-colors truncate">
                    {settings.email}
                  </p>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column - Display-Only Store Visit Card */}
          <div className="lg:col-span-6 bg-[#FFFFFF] text-[#000000] rounded-3xl p-7 sm:p-9 shadow-xl border border-[#D7A64D]/55 flex flex-col space-y-5">
            <div className="space-y-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#0E225C]">
                  Visit Our Store
                </span>
                <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-[#000000] mt-1">
                  Pavoorchatram Store Details
                </h3>
                <p className="text-xs sm:text-sm text-[#000000] mt-1">
                  Walk in any day of the week for groceries, snacks, dairy, personal care, gifts, toys, and home essentials.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FFF8ED]/75 border border-[#D7A64D]/45 flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#FFFFFF] border border-[#D7A64D]/45 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#0E225C]" />
                </div>
                <div>
                  <span className="text-xs uppercase font-bold text-[#0E225C]">Store Address</span>
                  <p className="text-sm font-bold text-[#000000] mt-0.5 leading-snug">
                    {settings.address}
                  </p>
                  <p className="text-xs text-[#000000]/80 mt-1">Proprietor: {settings.owner_name}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#FFF8ED]/75 border border-[#D7A64D]/45 flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#FFFFFF] border border-[#D7A64D]/45 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-[#0E225C]" />
                </div>
                <div>
                  <span className="text-xs uppercase font-bold text-[#0E225C]">Opening Hours</span>
                  <p className="text-sm font-bold text-[#000000] mt-0.5">
                    {settings.opening_hours}
                  </p>
                  <p className="text-xs text-[#0E225C] font-semibold mt-0.5">Open all 7 days a week</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#FFF8ED]/75 border border-[#D7A64D]/45 flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#FFFFFF] border border-[#D7A64D]/45 flex items-center justify-center shrink-0">
                  <Store className="w-5 h-5 text-[#0E225C]" />
                </div>
                <div>
                  <span className="text-xs uppercase font-bold text-[#0E225C]">Store Category</span>
                  <p className="text-sm font-semibold text-[#000000] mt-0.5">
                    {settings.category}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <ShinyButton
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 px-6 py-3.5 text-sm text-center"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Directions</span>
              </ShinyButton>
              <a
                href={`tel:${cleanPhone}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-bold bg-[#0B1A4A] text-[#FFF8ED] border border-[#E6A832] hover:bg-[#0E225C] transition-all text-center"
              >
                <Phone className="w-4 h-4 gold-icon-glow" />
                <span>Call Now</span>
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default ContactSection;
