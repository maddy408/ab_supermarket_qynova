// frontend/src/components/Footer.jsx
import React from 'react';
import { Phone, Mail, MessageSquare, MapPin, ShieldCheck } from 'lucide-react';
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
    <footer className="bg-[#173F35] text-white/85 border-t border-white/10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          
          {/* Column 1 - Brand Summary */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <BrandLogo size="md" />
              <div>
                <span className="text-xl font-black text-white tracking-tight">
                  {settings.business_name}
                </span>
                <p className="text-xs text-[#E56A22] font-semibold tracking-wider uppercase">
                  Pavoorchatram
                </p>
              </div>
            </div>

            <p className="text-white/75 text-sm leading-relaxed max-w-sm">
              Your neighbourhood shopping destination for groceries, packaged foods, dairy, snacks,
              beverages, personal care, home care, fashion accessories, toys, and storage utility products.
            </p>

            <div className="pt-1 flex items-center gap-3">
              <a
                href={`https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-[#E56A22] text-white flex items-center justify-center transition-all"
                title="Chat with us on WhatsApp"
              >
                <MessageSquare className="w-5 h-5" />
              </a>
              <a
                href={`tel:${settings.phone.replace(/[^0-9+]/g, '')}`}
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-[#E56A22] text-white flex items-center justify-center transition-all"
                title="Call AB Super Market"
              >
                <Phone className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${settings.email}`}
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-[#E56A22] text-white flex items-center justify-center transition-all"
                title="Email us"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Column 2 - Navigation Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#E56A22]">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/75 hover:text-[#E56A22] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Department Links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#E56A22]">
              Departments
            </h4>
            <ul className="space-y-2.5 text-sm">
              {departmentLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/75 hover:text-[#E56A22] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 - Official Store Contact & Location */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#E56A22]">
              Store Location &amp; Contact
            </h4>
            <div className="space-y-3 text-sm text-white/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E56A22] shrink-0 mt-1" />
                <span>{settings.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#E56A22] shrink-0" />
                <a href={`tel:${settings.phone.replace(/[^0-9+]/g, '')}`} className="hover:text-[#E56A22] transition-colors">
                  {settings.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#E56A22] shrink-0" />
                <a href={`mailto:${settings.email}`} className="hover:text-[#E56A22] transition-colors break-all">
                  {settings.email}
                </a>
              </div>
              <div className="pt-2 text-xs text-white/75 border-t border-white/10">
                <span className="font-semibold text-white">Proprietor: </span>
                {settings.owner_name}
              </div>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/75">
          <p>© {CURRENT_YEAR} {settings.business_name}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="/admin/login" className="hover:text-[#E56A22] flex items-center gap-1 transition-colors">
              <ShieldCheck className="w-3.5 h-3.5 text-[#E56A22]" />
              <span>Store Admin Portal</span>
            </a>
            <span>Pavoorchatram, Tamil Nadu</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
