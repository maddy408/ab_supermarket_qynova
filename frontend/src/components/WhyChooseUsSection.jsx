// frontend/src/components/WhyChooseUsSection.jsx
import React from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  ShieldCheck,
  ShoppingBasket,
  Layers,
  Clock,
  HeartHandshake,
  Store,
  Sparkles,
} from 'lucide-react';
import { GlowCard } from '@/components/ui/spotlight-card';

const benefits = [
  {
    icon: ShieldCheck,
    title: 'Quality Products',
    subtitle: 'Trusted Brands',
    description:
      'Carefully stocked pantry groceries, oils, snacks, dairy, and lifestyle accessories from dependable brands.',
  },
  {
    icon: ShoppingBasket,
    title: 'Everyday Essentials',
    subtitle: 'Complete Home Needs',
    description:
      'Atta, rice, dals, cooking oils, spices, beverages, and cleaning products ready for your daily kitchen routine.',
  },
  {
    icon: Layers,
    title: 'Wide Product Variety',
    subtitle: '22+ Aisles Under One Roof',
    description:
      'From breakfast spreads and chocolates to hair accessories, gifts, toys, and home storage utilities.',
  },
  {
    icon: Clock,
    title: 'Convenient Shopping',
    subtitle: 'Quick & Easy Aisles',
    description:
      'Well-organised shelves on Surandai Road, Pavoorchatram with smooth checkout via Cash, Google Pay & UPI.',
  },
  {
    icon: HeartHandshake,
    title: 'Friendly Customer Service',
    subtitle: 'Helpful Staff',
    description:
      'Courteous store team always ready to help families find products and assist with bulk or festive needs.',
  },
  {
    icon: Store,
    title: 'Trusted Neighbourhood Store',
    subtitle: 'Local Community First',
    description:
      'Serving Pavoorchatram households with warm hospitality and dependable everyday retail convenience.',
  },
];

const WhyChooseUsSection = () => {
  return (
    <section id="why-us" className="py-16 lg:py-24 bg-[#FFFFFF] relative border-t border-[#D7A64D]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3"
        >
          <div className="gold-badge-shine inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-extrabold tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#FFF9DC]" />
            <span>THE AB SUPER MARKET ADVANTAGE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#50091D] tracking-tight">
            Why Choose AB Super Market
          </h2>
          <p className="text-[#35131D] text-base sm:text-lg">
            Built on quality products, wide supermarket variety, and friendly neighbourhood service for every family in Pavoorchatram.
          </p>
        </motion.div>

        {/* 6 Cream Spotlight Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {benefits.map((benefit, idx) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: (idx % 3) * 0.08 }}
                whileHover={{ y: -6 }}
                className="h-full"
              >
                <GlowCard
                  customSize
                  glowColor={idx % 2 === 0 ? 'gold' : 'wine'}
                  className="p-7 h-full group"
                >
                  <div className="flex flex-col justify-between h-full">
                    <div>
                      <div className="w-13 h-13 rounded-2xl bg-[#F3E4CC] text-[#50091D] border border-[#D7A64D]/45 flex items-center justify-center mb-5 group-hover:bg-[#50091D] group-hover:text-[#F3D58A] transition-all duration-300 shadow-sm">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#800F32]">
                        {benefit.subtitle}
                      </span>
                      <h3 className="text-xl font-black text-[#50091D] tracking-tight mt-1 mb-2.5 group-hover:text-[#800F32] transition-colors">
                        {benefit.title}
                      </h3>
                      <p className="text-[#35131D] text-sm leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>

                    <div className="pt-5 mt-5 border-t border-[#E6A832]/40 flex items-center gap-2 text-xs font-bold text-[#50091D]">
                      <CheckCircle2 className="w-4 h-4 gold-icon-glow" />
                      <span>AB Super Market Pavoorchatram</span>
                    </div>
                  </div>
                </GlowCard>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUsSection;
