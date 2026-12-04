// frontend/src/components/PaymentOptionsSection.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Banknote, Smartphone, CheckCircle, ShieldCheck } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import { GlowCard } from '@/components/ui/spotlight-card';

const PaymentOptionsSection = () => {
  const { settings } = useSettings();

  return (
    <section className="py-16 bg-[#FFFFFF] border-y border-[#D7A64D]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden bg-gradient-to-br from-[#0B1A4A] via-[#122B6B] to-[#0E225C] rounded-3xl p-8 lg:p-12 border-2 border-[#D7A64D]/70 shadow-[0_20px_50px_rgba(11,26,74,0.22)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            
            <div className="lg:col-span-5 space-y-4">
              <span className="gold-badge-shine inline-block px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider shadow-md">
                Billing Convenience
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight leading-tight">
                Convenient <span className="text-[#FCE694]">Payment Options</span>
              </h2>
              <p className="text-white/90 text-sm sm:text-base leading-relaxed font-medium">
                Enjoy flexible payment methods at our checkout counters. We welcome direct UPI, Google Pay, and Cash for a fast and frictionless shopping experience.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
              
              {/* Google Pay */}
              <GlowCard customSize glowColor="gold" className="p-6 h-full rounded-2xl bg-white border-2 border-[#D7A64D]/60 shadow-[0_12px_30px_rgba(0,0,0,0.18)] hover:-translate-y-1.5 hover:border-[#FCE694] hover:shadow-[0_18px_36px_rgba(230,168,50,0.35)] transition-all duration-300">
                <div className="flex flex-col justify-between h-full">
                  <div>
                    <div className="w-12 h-12 rounded-2xl gold-btn-shine text-[#0B1A4A] flex items-center justify-center font-black mb-4 shadow-md">
                      <Smartphone className="w-6 h-6" />
                    </div>
                    <h3 className="font-black text-[#000000] text-lg">Google Pay</h3>
                    <p className="text-xs font-semibold text-[#0B1A4A]/75 mt-1">Official linked mobile</p>
                  </div>
                  <div className="pt-3.5 mt-4 border-t border-[#D7A64D]/40 text-xs font-extrabold text-[#000000]">
                    {settings.phone}
                  </div>
                </div>
              </GlowCard>

              {/* UPI */}
              <GlowCard customSize glowColor="wine" className="p-6 h-full rounded-2xl bg-white border-2 border-[#D7A64D]/60 shadow-[0_12px_30px_rgba(0,0,0,0.18)] hover:-translate-y-1.5 hover:border-[#FCE694] hover:shadow-[0_18px_36px_rgba(230,168,50,0.35)] transition-all duration-300">
                <div className="flex flex-col justify-between h-full">
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-[#0B1A4A] text-[#FCE694] border border-[#D7A64D]/50 flex items-center justify-center font-black mb-4 shadow-md">
                      <CreditCard className="w-6 h-6" />
                    </div>
                    <h3 className="font-black text-[#000000] text-lg">All UPI Apps</h3>
                    <p className="text-xs font-semibold text-[#0B1A4A]/75 mt-1">Instant digital scan &amp; pay</p>
                  </div>
                  <div className="pt-3.5 mt-4 border-t border-[#D7A64D]/40 text-xs font-extrabold text-[#000000] flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4 text-[#D7A64D]" />
                    <span>At all checkout desks</span>
                  </div>
                </div>
              </GlowCard>

              {/* Cash */}
              <GlowCard customSize glowColor="gold" className="p-6 h-full rounded-2xl bg-white border-2 border-[#D7A64D]/60 shadow-[0_12px_30px_rgba(0,0,0,0.18)] hover:-translate-y-1.5 hover:border-[#FCE694] hover:shadow-[0_18px_36px_rgba(230,168,50,0.35)] transition-all duration-300">
                <div className="flex flex-col justify-between h-full">
                  <div>
                    <div className="w-12 h-12 rounded-2xl gold-btn-shine text-[#0B1A4A] flex items-center justify-center font-black mb-4 shadow-md">
                      <Banknote className="w-6 h-6" />
                    </div>
                    <h3 className="font-black text-[#000000] text-lg">Cash</h3>
                    <p className="text-xs font-semibold text-[#0B1A4A]/75 mt-1">Traditional currency</p>
                  </div>
                  <div className="pt-3.5 mt-4 border-t border-[#D7A64D]/40 text-xs font-extrabold text-[#0B1A4A] flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#0E225C]" />
                    <span>Immediate printed receipt</span>
                  </div>
                </div>
              </GlowCard>

            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PaymentOptionsSection;
