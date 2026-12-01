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
          className="bg-[#FFF8ED]/70 rounded-3xl p-8 lg:p-12 border border-[#D7A64D]/50 shadow-sm"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-5 space-y-3">
              <span className="gold-badge-shine inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                Billing Convenience
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#50091D] tracking-tight">
                Convenient Payment Options
              </h2>
              <p className="text-[#35131D] text-sm leading-relaxed">
                Enjoy flexible payment methods at our checkout counters. We welcome direct UPI, Google Pay, and Cash for a fast and frictionless shopping experience.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              
              {/* Google Pay */}
              <GlowCard customSize glowColor="gold" className="p-5 h-full rounded-2xl">
                <div className="flex flex-col justify-between h-full">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#F3E4CC] text-[#50091D] border border-[#D7A64D]/45 flex items-center justify-center font-black text-sm mb-3">
                      <Smartphone className="w-5 h-5" />
                    </div>
                    <h3 className="font-black text-[#50091D] text-base">Google Pay</h3>
                    <p className="text-xs text-[#35131D] mt-1">Official linked mobile</p>
                  </div>
                  <div className="pt-3 mt-3 border-t border-[#D7A64D]/35 text-xs font-bold text-[#800F32]">
                    {settings.phone}
                  </div>
                </div>
              </GlowCard>

              {/* UPI */}
              <GlowCard customSize glowColor="wine" className="p-5 h-full rounded-2xl">
                <div className="flex flex-col justify-between h-full">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#800F32]/12 text-[#800F32] border border-[#D7A64D]/45 flex items-center justify-center font-black text-sm mb-3">
                      <CreditCard className="w-5 h-5" />
                    </div>
                    <h3 className="font-black text-[#50091D] text-base">All UPI Apps</h3>
                    <p className="text-xs text-[#35131D] mt-1">Instant digital scan &amp; pay</p>
                  </div>
                  <div className="pt-3 mt-3 border-t border-[#D7A64D]/35 text-xs font-semibold text-[#800F32] flex items-center gap-1">
                    <CheckCircle className="w-3.5 h-3.5 text-[#D7A64D]" />
                    <span>At all checkout desks</span>
                  </div>
                </div>
              </GlowCard>

              {/* Cash */}
              <GlowCard customSize glowColor="gold" className="p-5 h-full rounded-2xl">
                <div className="flex flex-col justify-between h-full">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#F3E4CC] text-[#50091D] border border-[#D7A64D]/45 flex items-center justify-center font-black text-sm mb-3">
                      <Banknote className="w-5 h-5" />
                    </div>
                    <h3 className="font-black text-[#50091D] text-base">Cash</h3>
                    <p className="text-xs text-[#35131D] mt-1">Traditional currency</p>
                  </div>
                  <div className="pt-3 mt-3 border-t border-[#D7A64D]/35 text-xs font-semibold text-[#35131D] flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#800F32]" />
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
