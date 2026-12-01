// frontend/src/components/DepartmentsSection.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Store, Tag } from 'lucide-react';
import { departmentsData as fallbackDepartments, DEPARTMENT_GROUPS } from '../data/departmentsData';
import { fetchDepartments } from '../services/api';
import { GlowCard } from '@/components/ui/spotlight-card';

const DepartmentsSection = ({ onSelectCategory }) => {
  const [departments, setDepartments] = useState(fallbackDepartments);
  const [selectedGroup, setSelectedGroup] = useState('ALL');

  const API_HOST = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/api\/?$/, '');

  useEffect(() => {
    const loadDepartmentsFromBackend = async () => {
      try {
        const res = await fetchDepartments();
        if (res && res.success && res.data?.departments?.length > 0) {
          setDepartments(res.data.departments);
        }
      } catch (err) {
        console.warn('Backend departments API note:', err.message, '- Using local structured departments.');
      }
    };

    loadDepartmentsFromBackend();
  }, []);

  const filteredGroups = selectedGroup === 'ALL'
    ? DEPARTMENT_GROUPS
    : DEPARTMENT_GROUPS.filter((g) => g.id === selectedGroup);

  const resolveImageUrl = (dept) => {
    if (!dept) return '/assets/images/promo-banner.jpg';
    const raw = dept.image_url || dept.image || '';
    if (raw.startsWith('http://') || raw.startsWith('https://')) {
      return raw;
    }
    if (raw.startsWith('/uploads/')) {
      return `${API_HOST}${raw}`;
    }
    return raw;
  };

  return (
    <section
      id="departments"
      className="py-16 lg:py-24 bg-[#F7F4EA] relative overflow-hidden border-t border-[#173F35]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-3"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E56A22] text-white text-xs font-black tracking-wider uppercase shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>SUPERMARKET DEPARTMENTS</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#173F35] tracking-tight">
            Explore Our Departments
          </h2>

          <p className="text-base sm:text-lg font-bold text-[#E56A22] tracking-tight">
            Everything You Need, All Under One Roof.
          </p>

          <p className="text-[#454B46] text-sm sm:text-base leading-relaxed">
            Discover groceries, packaged foods, dairy, snacks, beverages, home care, personal care,
            fashion accessories, gifts, toys, and storage utility products at AB Super Market.
          </p>
        </motion.div>

        {/* Interactive Group Filter Tabs */}
        <div className="flex items-center justify-center mb-10 sm:mb-12 overflow-x-auto pb-2 scrollbar-none">
          <div className="inline-flex p-1.5 rounded-2xl bg-[#FFFFFF] border border-[#173F35]/10 gap-1 sm:gap-1.5 shadow-sm">
            <button
              onClick={() => setSelectedGroup('ALL')}
              className={`px-3.5 py-2 sm:px-4 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                selectedGroup === 'ALL'
                  ? 'bg-[#173F35] text-white shadow-md'
                  : 'text-[#454B46] hover:text-[#173F35] hover:bg-[#EDF4EC]'
              }`}
            >
              All ({departments.length})
            </button>
            {DEPARTMENT_GROUPS.map((grp) => (
              <button
                key={grp.id}
                onClick={() => setSelectedGroup(grp.id)}
                className={`px-3 py-2 sm:px-4 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                  selectedGroup === grp.id
                    ? 'bg-[#173F35] text-white shadow-md'
                    : 'text-[#454B46] hover:text-[#173F35] hover:bg-[#EDF4EC]'
                }`}
              >
                {grp.name}
              </button>
            ))}
          </div>
        </div>

        {/* Render By Department Groups */}
        <div className="space-y-12 sm:space-y-16">
          {filteredGroups.map((group) => {
            const groupCategories = departments.filter((item) => {
              const itemGroupId = item.group_id || item.groupId;
              const isActive = item.is_active === 1 || item.isActive === true;
              return itemGroupId === group.id && isActive;
            });

            if (groupCategories.length === 0) return null;

            return (
              <div key={group.id} className="space-y-5">
                
                {/* Group Heading Header */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-[#173F35]/15">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#E56A22]" />
                      <span className="text-[11px] font-black uppercase tracking-widest text-[#E56A22]">
                        {group.badge}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-black text-[#173F35] tracking-tight">
                      {group.name}
                    </h3>
                  </div>
                  <span className="text-xs font-bold text-[#2E7658] shrink-0">
                    {groupCategories.length} Aisles Available
                  </span>
                </div>

                {/* Responsive Category Grid: 5-6 Desktop, 3-4 Tablet, 2 Mobile */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-3.5 sm:gap-4">
                  {groupCategories.map((cat, idx) => {
                    const primarySrc = resolveImageUrl(cat);
                    const localFallback = `/assets/images/departments/${cat.code || cat.id}.jpg`;

                    return (
                      <motion.div
                        key={cat.id || cat.code}
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.35, delay: (idx % 6) * 0.04 }}
                        whileHover={{ y: -5 }}
                        onClick={() => onSelectCategory && onSelectCategory(cat)}
                        className="h-full cursor-pointer"
                      >
                        <GlowCard
                          customSize
                          glowColor={idx % 2 === 0 ? 'green' : 'orange'}
                          className="group h-full overflow-hidden flex flex-col rounded-2xl"
                        >
                          {/* Image Area (Consistent 4:3) */}
                          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EDF4EC] rounded-t-[inherit]">
                            <img
                              src={primarySrc}
                              alt={`${cat.name} available at AB Super Market`}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                              loading="lazy"
                              onError={(e) => {
                                if (e.target.src !== localFallback && !e.target.src.endsWith(localFallback)) {
                                  e.target.src = localFallback;
                                } else {
                                  e.target.onerror = null;
                                  e.target.src = '/assets/images/promo-banner.jpg';
                                }
                              }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#173F35]/65 via-transparent to-transparent opacity-55 group-hover:opacity-35 transition-opacity" />

                            {/* Compact Tag Pill */}
                            <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-[#FFFFFF]/95 backdrop-blur-sm text-[#173F35] text-[10px] font-bold shadow-sm flex items-center gap-1 max-w-[85%] truncate">
                              <Tag className="w-2.5 h-2.5 text-[#E56A22] shrink-0" />
                              <span className="truncate">{cat.tag}</span>
                            </div>
                          </div>

                          {/* Compact Card Content */}
                          <div className="p-3 sm:p-3.5 flex-1 flex flex-col justify-between">
                            <div>
                              <h4 className="text-xs sm:text-sm font-black text-[#173F35] tracking-tight group-hover:text-[#E56A22] transition-colors leading-snug line-clamp-2">
                                {cat.name}
                              </h4>
                              <p className="text-[#454B46] text-[11px] mt-1 leading-snug line-clamp-2">
                                {cat.description}
                              </p>
                            </div>

                            <div className="pt-2.5 mt-2.5 border-t border-[#173F35]/10 flex items-center justify-between text-[10px] font-bold">
                              <span className="text-[#2E7658] flex items-center gap-1">
                                <Store className="w-3 h-3" />
                                <span>In-Store</span>
                              </span>
                              <span className="text-[#E56A22] group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5">
                                <span>View</span>
                                <ArrowRight className="w-3 h-3" />
                              </span>
                            </div>
                          </div>
                        </GlowCard>
                      </motion.div>
                    );
                  })}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default DepartmentsSection;
