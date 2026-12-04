// frontend/src/components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MessageSquare, MapPin } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import BrandLogo from './BrandLogo';

const CURRENT_YEAR = new Date().getFullYear();

const Footer = () => {
  const { settings } = useSettings();

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Departments', href: '#departments' },
    { name: 'Combo Offers', href: '#combo-offers' },
    { name: 'About Us', href: '#about' },
    { name: 'Why Choose Us', href: '#why-us' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  const departmentLinks = [
    { name: 'Atta, Rice & Dal', href: '#departments' },
    { name: 'Cooking Oils & Ghee', href: '#departments' },
    { name: 'Masalas & Spices', href: '#departments' },
    { name: 'Dairy & Breakfast', href: '#departments' },
    { name: 'Snacks & Biscuits', href: '#departments' },
    { name: 'Home & Personal Care', href: '#departments' },
    { name: 'Toys, Gifts & Fashion', href: '#departments' },
  ];

  return (
    <footer className="bg-[#061133] text-[#F3E4CC] border-t border-[#D7A64D]/35 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#D7A64D]/25">
          
          {/* Column 1 - Brand Summary */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <BrandLogo size="md" />
              <div>
                <span className="text-xl font-black text-[#FFF8ED] tracking-tight">
                  {settings.business_name}
                </span>
                <p className="text-xs text-[#FCE694] font-semibold tracking-wider uppercase">
                  Pavoorchatram
                </p>
              </div>
            </div>

            <p className="text-[#F3E4CC]/85 text-sm leading-relaxed max-w-sm">
              Your neighbourhood shopping destination for groceries, packaged foods, dairy, snacks,
              beverages, personal care, home care, fashion accessories, toys, and storage utility products.
            </p>

            <div className="pt-1 flex items-center gap-3">
              <a
                href={`https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl gold-btn-shine text-[#061133] flex items-center justify-center transition-all shadow-[0_0_16px_rgba(230,168,50,0.45)] hover:shadow-[0_0_22px_rgba(252,230,148,0.8)] hover:scale-105"
                title="Chat with us on WhatsApp"
              >
                <MessageSquare className="w-5 h-5" />
              </a>
              <a
                href={`tel:${settings.phone.replace(/[^0-9+]/g, '')}`}
                className="w-10 h-10 rounded-xl gold-btn-shine text-[#061133] flex items-center justify-center transition-all shadow-[0_0_16px_rgba(230,168,50,0.45)] hover:shadow-[0_0_22px_rgba(252,230,148,0.8)] hover:scale-105"
                title="Call AB Super Market"
              >
                <Phone className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${settings.email}`}
                className="w-10 h-10 rounded-xl gold-btn-shine text-[#061133] flex items-center justify-center transition-all shadow-[0_0_16px_rgba(230,168,50,0.45)] hover:shadow-[0_0_22px_rgba(252,230,148,0.8)] hover:scale-105"
                title="Email us"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Column 2 - Navigation Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#FCE694]">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-[#F3E4CC]/85 hover:text-[#FCE694] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Department Links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#FCE694]">
              Departments
            </h4>
            <ul className="space-y-2.5 text-sm">
              {departmentLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-[#F3E4CC]/85 hover:text-[#FCE694] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 - Official Store Contact & Location */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#FCE694]">
              Store Location &amp; Contact
            </h4>
            <div className="space-y-3 text-sm text-[#F3E4CC]/90">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 gold-icon-glow shrink-0 mt-1" />
                <span>{settings.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 gold-icon-glow shrink-0" />
                <a href={`tel:${settings.phone.replace(/[^0-9+]/g, '')}`} className="hover:text-[#FCE694] transition-colors">
                  {settings.phone}
                </a>
              </div>
              {settings.owner_phone && (
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 gold-icon-glow shrink-0" />
                  <a href={`tel:${settings.owner_phone.replace(/[^0-9+]/g, '')}`} className="hover:text-[#FCE694] transition-colors">
                    {settings.owner_phone} (Owner)
                  </a>
                </div>
              )}
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 gold-icon-glow shrink-0" />
                <a href={`mailto:${settings.email}`} className="hover:text-[#FCE694] transition-colors break-all">
                  {settings.email}
                </a>
              </div>
              <div className="pt-2 text-xs text-[#F3E4CC]/80 border-t border-[#E6A832]/30">
                <span className="font-semibold text-[#FFF8ED]">Proprietor: </span>
                {settings.owner_name}
              </div>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[#BFAE9D]">
          <p>© {CURRENT_YEAR} {settings.business_name}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>Pavoorchatram, Tamil Nadu</span>
            <Link to="/admin" className="text-[#FCE694]/80 hover:text-[#FCE694] underline transition-colors">
              Admin Login
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
