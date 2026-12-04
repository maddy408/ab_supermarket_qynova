// frontend/src/components/TrustStrip.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Award, ShoppingBasket, PackageCheck, Smile } from 'lucide-react';

const TrustStrip = () => {
  const highlights = [
    {
      icon: Award,
      title: 'Quality Products',
      description: 'Trusted national and regional brands across every shelf.',
    },
    {
      icon: ShoppingBasket,
      title: 'Everyday Essentials',
      description: 'Complete range of atta, rice, oils, masalas, and cleaning goods.',
    },
    {
      icon: PackageCheck,
      title: '22+ Diverse Categories',
      description: 'From snacks, dairy & biscuits to toys, gifts, and beauty tools.',
    },
    {
      icon: Smile,
      title: 'Friendly Shopping Experience',
      description: 'Helpful staff, organised aisles, and quick family checkout.',
    },
  ];

  return (
    <section className="bg-[#FFFFFF] border-y border-[#D7A64D]/25 py-8 relative z-20 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -3 }}
                className="flex items-start gap-4 p-4 rounded-2xl hover:bg-[#F3E4CC] transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#F3E4CC] text-[#0B1A4A] border border-[#D7A64D]/45 flex items-center justify-center shrink-0 group-hover:bg-[#0B1A4A] group-hover:text-[#F3D58A] transition-all duration-300 shadow-sm">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-[#000000] tracking-tight group-hover:text-[#000000] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#000000] mt-1 leading-snug">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TrustStrip;
