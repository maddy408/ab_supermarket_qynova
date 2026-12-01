// frontend/src/components/Navbar.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Phone, MapPin, Store } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import { ShinyButton } from '@/components/ui/shiny-button';
import BrandLogo from './BrandLogo';

const navLinks = [
  { id: 'home', name: 'Home', href: '#home' },
  { id: 'about', name: 'About Us', href: '#about' },
  { id: 'departments', name: 'Departments', href: '#departments' },
  { id: 'why-us', name: 'Why Choose Us', href: '#why-us' },
  { id: 'gallery', name: 'Gallery', href: '#gallery' },
  { id: 'contact', name: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { settings } = useSettings();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const scrollPos = window.scrollY + 140;
      let current = 'home';
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollPos) {
          current = link.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top micro bar - White #FFFFFF with Burgundy accents */}
      <div className="bg-[#FFFFFF] text-[#35131D] text-xs py-2 px-4 border-b border-[#D7A64D]/30 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-[#35131D]">
              <MapPin className="w-3.5 h-3.5 text-[#800F32]" />
              Pavoorchatram, Tamil Nadu
            </span>
            <span className="flex items-center gap-1.5 text-[#35131D]">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              {settings.opening_hours}
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href={`tel:${settings.phone.replace(/[^0-9+]/g, '')}`}
              className="flex items-center gap-1.5 text-[#50091D] hover:text-[#800F32] font-semibold transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#800F32]" />
              {settings.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar - Clean White #FFFFFF */}
      <header
        className={`sticky top-0 z-50 w-full bg-[#FFFFFF]/95 backdrop-blur-md text-[#35131D] border-b border-[#D7A64D]/35 transition-all duration-300 ${
          scrolled ? 'shadow-[0_8px_28px_-8px_rgba(80,9,29,0.14)] py-2.5' : 'py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Existing Official AB Logo on Left */}
            <a href="#home" className="flex items-center gap-3 group">
              <BrandLogo
                size="md"
                className="group-hover:scale-105 transition-transform duration-300"
              />
              <div className="flex flex-col">
                <span className="text-lg sm:text-xl font-black tracking-tight leading-none text-[#50091D]">
                  AB SUPER MARKET
                </span>
                <span className="text-[10px] uppercase tracking-widest font-bold text-[#800F32] mt-0.5">
                  Pavoorchatram
                </span>
              </div>
            </a>

            {/* Desktop Horizontal Navigation */}
            <nav className="hidden lg:flex items-center gap-2">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => setActiveSection(link.id)}
                    className={`relative px-3.5 py-2 rounded-xl text-sm font-semibold tracking-wide transition-colors ${
                      isActive
                        ? 'bg-[#FFF8ED] text-[#50091D]'
                        : 'text-[#35131D] hover:text-[#800F32] hover:bg-[#FFF8ED]/70'
                    }`}
                  >
                    <span>{link.name}</span>
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-indicator"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute left-3 right-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-[#E6A832] via-[#FCE694] to-[#E6A832] shadow-[0_0_8px_rgba(230,168,50,0.65)]"
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Right Side Primary Gold CTA Button (#D7A64D bg / #280610 text) */}
            <div className="hidden lg:flex items-center gap-4">
              <ShinyButton href="#location" className="px-5 py-2.5 text-sm">
                <Store className="w-4 h-4" />
                <span>Find Our Store</span>
              </ShinyButton>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-[#50091D] hover:bg-[#FFF8ED] transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#FFFFFF] border-t border-[#D7A64D]/35 px-4 pt-3 pb-6 shadow-2xl">
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => {
                      setActiveSection(link.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`px-4 py-2.5 rounded-xl text-base font-semibold transition-colors flex items-center justify-between ${
                      isActive
                        ? 'bg-[#FFF8ED] text-[#50091D] border border-[#D7A64D]/50'
                        : 'text-[#35131D] hover:text-[#800F32] hover:bg-[#FFF8ED]/70'
                    }`}
                  >
                    <span>{link.name}</span>
                    {isActive && <span className="w-2 h-2 rounded-full bg-[#D7A64D]" />}
                  </a>
                );
              })}
              <div className="pt-4 mt-2 border-t border-[#E6A832]/35 flex flex-col gap-2">
                <a
                  href="#location"
                  onClick={() => setMobileMenuOpen(false)}
                  className="gold-btn-shine w-full flex items-center justify-center gap-2 py-3 rounded-xl font-extrabold text-center transition-all"
                >
                  <Store className="w-4 h-4" />
                  <span>Find Our Store</span>
                </a>
                <a
                  href={`tel:${settings.phone.replace(/[^0-9+]/g, '')}`}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-[#D7A64D]/60 text-[#50091D] text-sm font-semibold hover:bg-[#FFF8ED] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#800F32]" />
                  <span>Call: {settings.phone}</span>
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
};

export default Navbar;
