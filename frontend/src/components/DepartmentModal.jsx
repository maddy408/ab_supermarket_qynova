// frontend/src/components/DepartmentModal.jsx
import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Store, MapPin, MessageSquare, Tag, CheckCircle2 } from 'lucide-react';
import { ShinyButton } from '@/components/ui/shiny-button';

const DepartmentModal = ({ department, onClose, onEnquire }) => {
  const API_HOST = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/api\/?$/, '');

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (department) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleEsc);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleEsc);
    };
  }, [department, onClose]);

  const resolveImage = (dept) => {
    if (!dept) return '/assets/images/promo-banner.jpg';
    const raw = dept.image_url || dept.image || '';
    if (raw.startsWith('http://') || raw.startsWith('https://')) return raw;
    if (raw.startsWith('/uploads/')) return `${API_HOST}${raw}`;
    return raw;
  };

  return (
    <AnimatePresence>
      {department && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#173F35]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0, y: 16 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FFFFFF] rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl border border-[#173F35]/15"
          >
            {/* Image Header */}
            <div className="relative h-60 sm:h-72 bg-[#EDF4EC]">
              <img
                src={resolveImage(department)}
                alt={department.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  const fallback = `/assets/images/departments/${department.code || department.id}.jpg`;
                  if (!e.target.src.endsWith(fallback)) {
                    e.target.src = fallback;
                  }
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#173F35]/80 via-transparent to-transparent" />

              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#FFFFFF]/90 hover:bg-[#E56A22] text-[#173F35] hover:text-white flex items-center justify-center transition-colors shadow-md cursor-pointer"
                aria-label="Close department details"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#E56A22] text-white text-xs font-bold uppercase tracking-wider shadow-sm">
                    <Tag className="w-3 h-3" />
                    {department.tag || 'Department'}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black text-white mt-2 tracking-tight">
                    {department.name}
                  </h3>
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8 space-y-5 bg-[#FFFFFF]">
              <div className="flex items-center justify-between text-xs font-bold text-[#2E7658] uppercase tracking-wider">
                <span className="flex items-center gap-1.5">
                  <Store className="w-4 h-4" />
                  {department.group_name || department.group || 'AB Super Market'}
                </span>
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" />
                  Available In-Store
                </span>
              </div>

              <p className="text-[#454B46] text-sm sm:text-base leading-relaxed">
                {department.description}
              </p>

              <div className="p-4 rounded-2xl bg-[#F7F4EA] border border-[#173F35]/10 text-xs text-[#454B46] space-y-1">
                <p className="font-bold text-[#173F35] flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#E56A22]" />
                  Visit This Aisle at AB Super Market
                </p>
                <p>10/717, Surandai Road, Pavoorchatram, Tamil Nadu, India.</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <ShinyButton
                  href="#contact"
                  onClick={() => {
                    onEnquire && onEnquire(`Enquiry: ${department.name}`);
                    onClose();
                  }}
                  className="flex-1 py-3.5 text-sm text-center"
                >
                  <MessageSquare className="w-4 h-4 text-[#E56A22]" />
                  <span>Enquire About This Aisle</span>
                </ShinyButton>
                <a
                  href="#location"
                  onClick={onClose}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-bold bg-[#EDF4EC] text-[#173F35] hover:bg-[#2E7658] hover:text-white transition-colors text-center"
                >
                  <MapPin className="w-4 h-4 text-[#E56A22]" />
                  <span>Store Directions</span>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default DepartmentModal;
