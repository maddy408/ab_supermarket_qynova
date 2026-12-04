// frontend/src/components/DepartmentModal.jsx
import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Store, MapPin, Phone, Tag, CheckCircle2 } from 'lucide-react';
import { ShinyButton } from '@/components/ui/shiny-button';
import { resolveDepartmentImage, handleDepartmentImageError } from '../utils/imageUrl';

const DepartmentModal = ({ department, onClose }) => {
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

  return (
    <AnimatePresence>
      {department && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#280610]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0, y: 16 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FFF8ED] rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl border-2 border-[#D7A64D]/60"
          >
            {/* Image Header */}
            <div className="relative h-60 sm:h-72 bg-[#F3E4CC]">
              <img
                src={resolveDepartmentImage(department)}
                alt={department.name}
                className="w-full h-full object-cover"
                onError={(e) => handleDepartmentImageError(e, department)}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#280610]/90 via-transparent to-transparent" />

              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#FFF8ED]/95 hover:bg-[#D7A64D] text-[#0B1A4A] hover:text-[#280610] flex items-center justify-center transition-colors shadow-md cursor-pointer"
                aria-label="Close department details"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3">
                <div>
                  <span className="gold-badge-shine inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider">
                    <Tag className="w-3 h-3 text-[#FFF9DC]" />
                    {department.tag || 'Department'}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black text-[#FFF8ED] mt-2 tracking-tight">
                    {department.name}
                  </h3>
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8 space-y-5 bg-[#FFF8ED]">
              <div className="flex items-center justify-between text-xs font-bold text-[#0E225C] uppercase tracking-wider">
                <span className="flex items-center gap-1.5">
                  <Store className="w-4 h-4 text-[#0B1A4A]" />
                  {department.group_name || department.group || 'AB Super Market'}
                </span>
                <span className="flex items-center gap-1 text-emerald-700">
                  <CheckCircle2 className="w-4 h-4" />
                  Available In-Store
                </span>
              </div>

              <p className="text-[#000000] text-sm sm:text-base leading-relaxed">
                {department.description}
              </p>

              <div className="p-4 rounded-2xl bg-[#F3E4CC] border border-[#D7A64D]/45 text-xs text-[#000000] space-y-1">
                <p className="font-bold text-[#0B1A4A] flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#0E225C]" />
                  Visit This Aisle at AB Super Market
                </p>
                <p>10/717, Surandai Road, Pavoorchatram, Tamil Nadu, India.</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <ShinyButton
                  href="#contact"
                  onClick={onClose}
                  className="flex-1 py-3.5 text-sm text-center"
                >
                  <Phone className="w-4 h-4" />
                  <span>Contact Our Store</span>
                </ShinyButton>
                <a
                  href="#location"
                  onClick={onClose}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-bold bg-[#0B1A4A] text-[#FFF8ED] border border-[#E6A832] hover:bg-[#0E225C] transition-colors text-center"
                >
                  <MapPin className="w-4 h-4 gold-icon-glow" />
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
