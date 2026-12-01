// frontend/src/components/FloatingWhatsApp.jsx
import React, { useState } from 'react';
import { MessageSquare } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';

const FloatingWhatsApp = () => {
  const { settings } = useSettings();
  const [showTooltip, setShowTooltip] = useState(false);

  const cleanNumber = settings.whatsapp ? settings.whatsapp.replace(/[^0-9]/g, '') : '919791914224';
  const whatsappUrl = `https://wa.me/${cleanNumber}?text=Hello%20AB%20Super%20Market,%20I%20would%20like%20to%20enquire%20about%20products%20and%20store%20timings.`;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
      {/* Tooltip */}
      {showTooltip && (
        <div className="hidden sm:block px-3 py-1.5 rounded-xl bg-gray-900 text-white text-xs font-semibold shadow-lg whitespace-nowrap animate-in fade-in slide-in-from-right-2">
          Chat with us on WhatsApp
        </div>
      )}

      {/* Floating Action Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className="relative w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 group"
        aria-label="Chat with AB Super Market on WhatsApp"
      >
        {/* Subtle Radar Pulse Ping */}
        <span className="absolute -inset-1 rounded-full bg-[#25D366] opacity-30 animate-ping pointer-events-none group-hover:hidden"></span>
        
        {/* WhatsApp Icon */}
        <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.698c.97.53 1.838.813 2.796.813h.005c3.18 0 5.767-2.586 5.768-5.766 0-3.18-2.587-5.766-5.773-5.766zm3.376 8.21c-.14.394-.816.746-1.127.786-.312.04-.687.06-2.122-.533-1.603-.663-2.617-2.29-2.7-2.399-.083-.11-.649-.864-.649-1.648 0-.784.41-1.17.555-1.328.146-.159.319-.199.426-.199.106 0 .213 0 .307.006.1.006.234-.038.366.279.14.339.479 1.17.521 1.256.042.086.07.186.012.3-.058.115-.088.187-.174.288-.087.102-.183.228-.261.306-.089.088-.182.184-.078.362.103.178.46 1.157 1.348 1.95.888.794 1.637 1.039 1.87 1.137.234.098.371.082.508-.076.137-.158.59-.687.747-.923.158-.236.315-.198.53-.119.215.079 1.365.644 1.599.762.234.118.39.176.447.275.057.098.057.57-.083.964z"/>
        </svg>
      </a>
    </div>
  );
};

export default FloatingWhatsApp;
