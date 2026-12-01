// frontend/src/components/Navbar.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Phone, MapPin, Store, ShieldCheck } from 'lucide-react';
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

      // Update active nav item based on scroll position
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
      {/* Top micro bar for quick business contact */}
      <div className="bg-[#173F35] text-white/90 text-xs py-2 px-4 border-b border-white/10 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#E56A22]" />
              Pavoorchatram, Tamil Nadu
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              {settings.opening_hours}
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href={`tel:${settings.phone.replace(/[^0-9+]/g, '')}`}
              className="flex items-center gap-1.5 hover:text-[#E56A22] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#E56A22]" />
              {settings.phone}
            </a>
            <a
              href="/admin/login"
              className="flex items-center gap-1 text-white/80 hover:text-white transition-colors"
              title="Store Administrator Portal"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#E56A22]" />
              Staff Login
            </a>
          </div>
        </div>
      </div>

      {/* Main White Sticky Navigation Header (#FFFFFF) */}
      <header
        className={`sticky top-0 z-50 bg-[#FFFFFF]/95 backdrop-blur-md text-[#173F35] border-b border-[#173F35]/10 transition-all duration-300 ${
          scrolled ? 'shadow-md py-2.5' : 'py-3.5'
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
                <span className="text-lg sm:text-xl font-black tracking-tight leading-none text-[#173F35]">
                  AB SUPER MARKET
                </span>
                <span className="text-[10px] uppercase tracking-widest font-bold text-[#E56A22] mt-0.5">
                  Pavoorchatram
                </span>
              </div>
            </a>

            {/* Desktop Horizontal Navigation with Orange Active Link Indicator */}
            <nav className="hidden lg:flex items-center gap-7">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => setActiveSection(link.id)}
                    className={`relative py-1.5 text-sm font-semibold tracking-wide transition-colors ${
                      isActive ? 'text-[#E56A22]' : 'text-[#454B46] hover:text-[#173F35]'
                    }`}
                  >
                    <span>{link.name}</span>
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-indicator"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-[#E56A22]"
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Right Side Orange CTA Button ("Find Our Store") */}
            <div className="hidden lg:flex items-center gap-4">
              <ShinyButton href="#location" variant="orange" className="px-5 py-2.5 text-sm">
                <Store className="w-4 h-4" />
                <span>Find Our Store</span>
              </ShinyButton>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-[#173F35] hover:bg-[#EDF4EC] transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#FFFFFF] border-t border-[#173F35]/10 px-4 pt-3 pb-6 shadow-lg">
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
                        ? 'bg-[#EDF4EC] text-[#E56A22]'
                        : 'text-[#173F35] hover:text-[#E56A22] hover:bg-[#F7F4EA]'
                    }`}
                  >
                    <span>{link.name}</span>
                    {isActive && <span className="w-2 h-2 rounded-full bg-[#E56A22]" />}
                  </a>
                );
              })}
              <div className="pt-4 mt-2 border-t border-[#173F35]/10 flex flex-col gap-2">
                <a
                  href="#location"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#E56A22] hover:bg-[#2E7658] text-white font-bold text-center shadow-md transition-colors"
                >
                  <Store className="w-4 h-4" />
                  <span>Find Our Store</span>
                </a>
                <a
                  href={`tel:${settings.phone.replace(/[^0-9+]/g, '')}`}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-[#173F35]/20 text-[#173F35] text-sm font-semibold hover:border-[#2E7658] hover:text-[#2E7658] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#E56A22]" />
                  <span>Call: {settings.phone}</span>
                </a>
                <a
                  href="/admin/login"
                  className="text-xs text-center text-[#454B46] hover:text-[#173F35] pt-2 flex items-center justify-center gap-1 font-semibold"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-[#E56A22]" />
                  <span>Staff / Admin Login</span>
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
