// frontend/src/components/PopularShowcaseSection.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Store } from 'lucide-react';
import { departmentsData as fallbackDepartments } from '../data/departmentsData';
import { fetchDepartments } from '../services/api';
import { GlowCard } from '@/components/ui/spotlight-card';

const FEATURED_CODES = [
  'atta-rice-dal',
  'snacks-biscuits',
  'chocolates-sweets',
  'beverages',
  'dairy-products',
  'personal-care',
  'home-care',
  'cooking-oils-ghee',
  'beauty-accessories',
  'toys',
];

const PopularShowcaseSection = ({ onSelectCategory }) => {
  const [departments, setDepartments] = useState(fallbackDepartments);
  const API_HOST = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/api\/?$/, '');

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetchDepartments();
        if (res && res.success && res.data?.departments?.length > 0) {
          setDepartments(res.data.departments);
        }
      } catch {
        // Use fallback structured departments silently
      }
    };
    load();
  }, []);

  const showcaseItems = FEATURED_CODES.map((code) =>
    departments.find((d) => (d.code || d.id) === code)
  ).filter(Boolean);

  const resolveImageUrl = (dept) => {
    const raw = dept.image_url || dept.image || '';
    if (raw.startsWith('http://') || raw.startsWith('https://')) return raw;
    if (raw.startsWith('/uploads/')) return `${API_HOST}${raw}`;
    return raw;
  };

  return (
    <section className="py-16 lg:py-24 bg-[#EDF4EC]/60 border-b border-[#173F35]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12"
        >
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E56A22] text-white text-xs font-extrabold tracking-wider uppercase shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span>POPULAR AISLES</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#173F35] tracking-tight">
              Shopper Favourites Across the Store
            </h2>
            <p className="text-sm sm:text-base text-[#454B46] max-w-2xl">
              Quick highlights from our most visited supermarket aisles — from pantry staples and snacks to toys and beauty essentials.
            </p>
          </div>
          <a
            href="#departments"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#173F35] hover:text-[#E56A22] transition-colors shrink-0 group"
          >
            <span>View All {departments.length} Departments</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>

        {/* 10 Showcase Tiles (5 cols desktop, 3 tablet, 2 mobile) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
          {showcaseItems.map((dept, idx) => {
            const primarySrc = resolveImageUrl(dept);
            const localFallback = `/assets/images/departments/${dept.code || dept.id}.jpg`;

            return (
              <motion.div
                key={dept.code || dept.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: (idx % 5) * 0.05 }}
                whileHover={{ y: -5 }}
                onClick={() => onSelectCategory && onSelectCategory(dept)}
                className="cursor-pointer h-full"
              >
                <GlowCard
                  customSize
                  glowColor={idx % 2 === 0 ? 'green' : 'orange'}
                  className="group h-full overflow-hidden rounded-2xl"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F7F4EA] rounded-t-[inherit]">
                    <img
                      src={primarySrc}
                      alt={dept.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      loading="lazy"
                      onError={(e) => {
                        if (e.target.src !== localFallback && !e.target.src.endsWith(localFallback)) {
                          e.target.src = localFallback;
                        }
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#173F35]/70 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                    <span className="absolute bottom-2 left-2.5 text-[10px] font-bold text-white/95 flex items-center gap-1">
                      <Store className="w-3 h-3 text-[#E56A22]" />
                      {dept.tag}
                    </span>
                  </div>
                  <div className="p-3.5 flex items-center justify-between gap-2">
                    <h3 className="text-xs sm:text-sm font-black text-[#173F35] group-hover:text-[#E56A22] transition-colors line-clamp-1">
                      {dept.name}
                    </h3>
                    <ArrowRight className="w-3.5 h-3.5 text-[#E56A22] shrink-0 group-hover:translate-x-0.5 transition-transform" />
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

export default PopularShowcaseSection;
