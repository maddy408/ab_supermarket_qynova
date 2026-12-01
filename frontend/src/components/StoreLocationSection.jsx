// frontend/src/components/StoreLocationSection.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Phone, Clock, Store, ExternalLink } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import { ShinyButton } from '@/components/ui/shiny-button';
import BrandLogo from './BrandLogo';

const StoreLocationSection = () => {
  const { settings } = useSettings();

  const encodedAddress = encodeURIComponent(settings.address);
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodedAddress}`;
  const embedMapUrl = `https://maps.google.com/maps?q=${encodedAddress}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <section id="location" className="py-20 lg:py-28 bg-[#F7F4EA] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E56A22] text-white text-xs font-extrabold tracking-wider uppercase shadow-sm">
            <Store className="w-3.5 h-3.5" />
            <span>STORE LOCATION &amp; DIRECTIONS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#173F35] tracking-tight">
            Visit AB Super Market
          </h2>
          <p className="text-[#454B46] text-base sm:text-lg">
            Easily accessible on the main Surandai Road in Pavoorchatram, with convenient customer parking and welcoming staff.
          </p>
        </motion.div>

        {/* Location Card & Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Store Info White Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 bg-[#FFFFFF] rounded-3xl p-8 lg:p-10 border border-[#173F35]/10 shadow-md flex flex-col justify-between"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <BrandLogo size="lg" />
                <div>
                  <h3 className="text-2xl font-black text-[#173F35] tracking-tight">
                    {settings.business_name}
                  </h3>
                  <p className="text-xs text-[#E56A22] font-bold uppercase tracking-wider">
                    Pavoorchatram, Tenkasi District
                  </p>
                </div>
              </div>

              {/* Verified Address */}
              <div className="p-4 rounded-2xl bg-[#EDF4EC]/70 border border-[#173F35]/10 space-y-1">
                <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#454B46]">
                  <MapPin className="w-4 h-4 text-[#E56A22]" />
                  <span>Physical Address</span>
                </div>
                <p className="text-base font-bold text-[#173F35] leading-snug">
                  {settings.address}
                </p>
              </div>

              {/* Operating Hours */}
              <div className="p-4 rounded-2xl bg-[#EDF4EC]/70 border border-[#173F35]/10 space-y-1">
                <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#454B46]">
                  <Clock className="w-4 h-4 text-[#E56A22]" />
                  <span>Store Hours</span>
                </div>
                <p className="text-base font-bold text-[#173F35]">
                  {settings.opening_hours}
                </p>
                <span className="text-xs text-[#2E7658] font-semibold inline-block">
                  ● Open 7 days a week, including holidays
                </span>
              </div>

              {/* Owner Info */}
              <div className="text-sm text-[#454B46]">
                <span className="font-semibold text-[#173F35]">Proprietor: </span>
                {settings.owner_name}
              </div>
            </div>

            {/* Direct action buttons */}
            <div className="pt-8 space-y-3">
              <ShinyButton
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full px-6 py-4 text-sm text-center"
              >
                <Navigation className="w-4 h-4 text-[#E56A22]" />
                <span>Get Driving Directions</span>
                <ExternalLink className="w-3.5 h-3.5 ml-1 opacity-75" />
              </ShinyButton>

              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={`tel:${settings.phone.replace(/[^0-9+]/g, '')}`}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-bold bg-[#FFFFFF] text-[#173F35] border border-[#173F35]/20 hover:border-[#2E7658] hover:text-[#2E7658] transition-all text-center text-sm"
              >
                <Phone className="w-4 h-4 text-[#E56A22]" />
                <span>Call: {settings.phone}</span>
              </motion.a>
            </div>
          </motion.div>

          {/* Interactive Map Embed */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7 rounded-3xl overflow-hidden border-4 border-[#FFFFFF] shadow-md bg-[#EDF4EC] min-h-[380px] relative"
          >
            <iframe
              title="AB Super Market Store Location Map"
              src={embedMapUrl}
              className="w-full h-full min-h-[380px] border-0"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            
            {/* Overlay pill */}
            <div className="absolute top-4 left-4 bg-[#FFFFFF]/95 backdrop-blur-md px-4 py-2 rounded-2xl shadow-md border border-[#173F35]/10 text-xs font-bold text-[#173F35] flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E56A22] animate-ping" />
              AB SUPER MARKET – Pavoorchatram
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default StoreLocationSection;
