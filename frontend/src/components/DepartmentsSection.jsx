// frontend/src/components/DepartmentsSection.jsx
import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Store, Tag, ChevronLeft, ChevronRight } from 'lucide-react';
import { departmentsData as fallbackDepartments } from '../data/departmentsData';
import { fetchDepartments } from '../services/api';
import { GlowCard } from '@/components/ui/spotlight-card';
import { resolveDepartmentImage, handleDepartmentImageError } from '../utils/imageUrl';

const SCROLL_SPEED_PX_PER_SEC = 52;

const DepartmentsSection = ({ onSelectCategory }) => {
  const [departments, setDepartments] = useState(fallbackDepartments);
  const [isPaused, setIsPaused] = useState(false);
  const sliderRef = useRef(null);
  const scrollPosRef = useRef(0);

  useEffect(() => {
    const loadDepartmentsFromBackend = async () => {
      try {
        const res = await fetchDepartments();
        if (res && res.success && Array.isArray(res.data?.departments) && res.data.departments.length > 0) {
          setDepartments(res.data.departments);
        }
      } catch (err) {
        console.warn('Backend departments API note:', err.message, '- Using local structured departments.');
      }
    };

    loadDepartmentsFromBackend();
  }, []);

  const activeDepartments = departments.filter(
    (item) =>
      Number(item.is_active) === 1 ||
      item.is_active === true ||
      item.isActive === true
  );

  // Seamless auto-slide loop using fractional accumulator for 1x & HiDPI screens
  useEffect(() => {
    if (activeDepartments.length === 0) return undefined;

    let animationFrameId;
    let lastTime = performance.now();

    const step = (now) => {
      const deltaMs = Math.min(now - lastTime, 64);
      lastTime = now;

      const el = sliderRef.current;
      if (el && !isPaused) {
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0) {
          scrollPosRef.current += (deltaMs / 1000) * SCROLL_SPEED_PX_PER_SEC;
          if (scrollPosRef.current >= halfWidth) {
            scrollPosRef.current -= halfWidth;
          }
          el.scrollLeft = scrollPosRef.current;
        }
      } else if (el) {
        scrollPosRef.current = el.scrollLeft;
      }

      animationFrameId = requestAnimationFrame(step);
    };

    animationFrameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPaused, activeDepartments.length]);

  const handleManualSlide = (direction) => {
    const el = sliderRef.current;
    if (!el) return;
    const halfWidth = el.scrollWidth / 2;
    const stepAmount = 320 * direction;
    let nextScroll = el.scrollLeft + stepAmount;

    if (halfWidth > 0) {
      if (nextScroll < 0) nextScroll += halfWidth;
      if (nextScroll >= halfWidth) nextScroll -= halfWidth;
    }

    scrollPosRef.current = nextScroll;
    el.scrollTo({ left: nextScroll, behavior: 'smooth' });
  };

  // Duplicate active categories for seamless infinite auto-sliding
  const sliderItems = [...activeDepartments, ...activeDepartments];

  return (
    <section
      id="departments"
      className="py-16 lg:py-24 bg-[#FFFFFF] relative overflow-hidden border-t border-[#D7A64D]/25"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-8 sm:mb-10 space-y-3"
        >
          <div className="gold-badge-shine inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#FFF9DC]" />
            <span>SUPERMARKET DEPARTMENTS</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#50091D] tracking-tight">
            Explore Our Departments
          </h2>

          <p className="text-base sm:text-lg font-bold text-[#800F32] tracking-tight">
            Everything You Need, All Under One Roof.
          </p>

          <p className="text-[#35131D] text-sm sm:text-base leading-relaxed">
            Discover groceries, packaged foods, dairy, snacks, beverages, home care, personal care,
            fashion accessories, gifts, toys, and storage utility products at AB Super Market.
          </p>
        </motion.div>

        {/* Manual Slide Controls */}
        <div className="flex items-center justify-end gap-2.5 mb-5">
          <button
            type="button"
            onClick={() => handleManualSlide(-1)}
            aria-label="Slide categories left"
            className="w-10 h-10 rounded-full bg-[#FFFFFF] border border-[#E6A832]/65 text-[#50091D] hover:bg-[#50091D] hover:text-[#FCE694] shadow-sm flex items-center justify-center transition-all cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => handleManualSlide(1)}
            aria-label="Slide categories right"
            className="w-10 h-10 rounded-full bg-[#FFFFFF] border border-[#E6A832]/65 text-[#50091D] hover:bg-[#50091D] hover:text-[#FCE694] shadow-sm flex items-center justify-center transition-all cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Auto-Sliding Larger Category Cards Track */}
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
        >
          {/* Subtle Edge Fades */}
          <div className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#FFFFFF] to-transparent z-10" />
          <div className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#FFFFFF] to-transparent z-10" />

          <div
            ref={sliderRef}
            className="flex items-stretch gap-4 sm:gap-5 overflow-x-auto py-4 px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {sliderItems.map((cat, idx) => {
              const primarySrc = resolveDepartmentImage(cat);

              return (
                <div
                  key={`${cat.id || cat.code}-${idx}`}
                  onClick={() => onSelectCategory && onSelectCategory(cat)}
                  className="w-[235px] sm:w-[265px] md:w-[280px] lg:w-[295px] shrink-0 cursor-pointer transition-transform duration-300 hover:-translate-y-2"
                >
                  <GlowCard
                    customSize
                    glowColor={idx % 2 === 0 ? 'gold' : 'wine'}
                    className="group h-full overflow-hidden flex flex-col rounded-2xl transition-all duration-300 hover:shadow-[0_18px_36px_-10px_rgba(230,168,50,0.45)]"
                  >
                    {/* Image Area */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3E4CC] rounded-t-[inherit]">
                      <img
                        src={primarySrc}
                        alt={`${cat.name} available at AB Super Market`}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
                        decoding="async"
                        onError={(e) => handleDepartmentImageError(e, cat)}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#280610]/55 via-transparent to-transparent opacity-45 group-hover:opacity-25 transition-opacity duration-300" />

                      {/* Compact Tag Pill */}
                      <div className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#FFF8ED]/95 backdrop-blur-sm border border-[#E6A832]/65 text-[#000000] text-[11px] font-extrabold shadow-sm flex items-center gap-1 max-w-[85%] truncate">
                        <Tag className="w-3 h-3 text-[#800F32] shrink-0" />
                        <span className="truncate">{cat.tag}</span>
                      </div>
                    </div>

                    {/* Roomy Card Content */}
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="text-sm sm:text-base font-black text-[#000000] tracking-tight leading-snug line-clamp-2">
                          {cat.name}
                        </h4>
                        <p className="text-[#000000] font-bold text-xs mt-1.5 leading-snug line-clamp-2">
                          {cat.description}
                        </p>
                      </div>

                      <div className="pt-3 mt-3 border-t border-[#E6A832]/45 flex flex-col items-center justify-center gap-2 text-center">
                        <span className="inline-flex items-center justify-center gap-1 text-xs font-bold text-[#000000]">
                          <Store className="w-3.5 h-3.5 gold-icon-glow" />
                          <span>In-Store</span>
                        </span>
                        <span className="inline-flex items-center justify-center gap-1 px-4 py-1.5 rounded-full text-xs font-extrabold text-[#000000] bg-[#FFF8ED] border border-[#E6A832]/70 group-hover:bg-gradient-to-r group-hover:from-[#FCE79B] group-hover:to-[#E6A832] group-hover:shadow-[0_4px_14px_rgba(230,168,50,0.45)] transition-all duration-300">
                          <span>View</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                        </span>
                      </div>
                    </div>
                  </GlowCard>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default DepartmentsSection;
