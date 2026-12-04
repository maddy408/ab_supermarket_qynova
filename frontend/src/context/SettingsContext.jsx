// frontend/src/context/SettingsContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import { fetchPublicSettings } from '../services/api';

const defaultSettings = {
  business_name: 'AB SUPER MARKET',
  owner_name: 'A. BALA SUBRAMANIAM',
  address: '10/717, Surandai Road, Pavoorchatram - 627808, Tamil Nadu, India.',
  phone: '+91 97919 14224',
  owner_phone: '+91 94862 85457',
  whatsapp: '+91 97919 14224',
  email: 'absupermarket2011@gmail.com',
  category: 'Supermarket / Hypermarket / Grocery and Household Retail',
  opening_hours: 'Monday - Sunday: 7:00 AM - 10:00 PM',
  google_maps_url: 'https://maps.google.com/?q=8.916881,77.381744',
  latitude: '8.916881',
  longitude: '77.381744',
  weekly_holiday: 'None (Open all 7 days)',
  facebook_url: '',
  instagram_url: '',
  youtube_url: '',
  hero_image: '/hero-cart.jpg',
  updated_at: '',
};

const SettingsContext = createContext({
  settings: defaultSettings,
  loading: true,
  refreshSettings: () => {},
});

export const SettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState(defaultSettings);
  const [loading, setLoading] = useState(true);

  const loadSettings = async () => {
    try {
      const res = await fetchPublicSettings();
      if (res && res.data) {
        setSettings({ ...defaultSettings, ...res.data });
      }
    } catch (err) {
      console.warn('Using default business settings (backend unreachable or initial load):', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSettings();
  }, []);

  return (
    <SettingsContext.Provider value={{ settings, loading, refreshSettings: loadSettings }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => useContext(SettingsContext);
