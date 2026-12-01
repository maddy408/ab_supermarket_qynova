// frontend/src/pages/admin/AdminSettings.jsx
import React, { useState, useEffect } from 'react';
import {
  Settings,
  Save,
  CheckCircle2,
  AlertCircle,
  Building,
  User,
  MapPin,
  Phone,
  MessageSquare,
  Mail,
  Clock,
  Loader2,
  Globe,
} from 'lucide-react';
import { fetchPublicSettings, updateAdminSettings } from '../../services/api';
import { useSettings } from '../../context/SettingsContext';

const AdminSettings = () => {
  const { refreshSettings } = useSettings();

  const [formData, setFormData] = useState({
    business_name: '',
    owner_name: '',
    address: '',
    phone: '',
    whatsapp: '',
    email: '',
    opening_hours: '',
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const loadCurrentSettings = async () => {
      try {
        const res = await fetchPublicSettings();
        if (res && res.data) {
          setFormData({
            business_name: res.data.business_name || 'AB SUPER MARKET',
            owner_name: res.data.owner_name || 'A. BALA SUBRAMANIYAM',
            address: res.data.address || '10/717, Surandai Road, Pavoorchatram, Tamil Nadu, India.',
            phone: res.data.phone || '+91 97919 14224',
            whatsapp: res.data.whatsapp || '+91 97919 14224',
            email: res.data.email || 'absupermarket2011@gmail.com',
            opening_hours: res.data.opening_hours || 'Monday - Sunday: 7:00 AM - 10:00 PM',
          });
        }
      } catch (err) {
        setErrorMsg('Failed to load current business settings from database.');
      } finally {
        setLoading(false);
      }
    };

    loadCurrentSettings();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setSuccessMsg('');
    setErrorMsg('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSuccessMsg('');
    setErrorMsg('');

    try {
      const res = await updateAdminSettings(formData);
      if (res && res.success) {
        setSuccessMsg('Business settings successfully updated in MySQL database! Changes will reflect across the public website.');
        // Refresh context so public pages immediately update
        refreshSettings();
      }
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Error updating settings in database.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px] text-gray-400">
        <Loader2 className="w-6 h-6 animate-spin text-[#F45B1C] mr-2" />
        <span>Loading current settings...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl">
      
      {/* Header */}
      <div className="pb-4 border-b border-white/10">
        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          Business Contact Settings
        </h1>
        <p className="text-xs text-gray-400 mt-1">
          Centrally manage store details. Updates are stored in MySQL and immediately visible on the public website.
        </p>
      </div>

      {/* Success Notification */}
      {successMsg && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center gap-3 animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Error Notification */}
      {errorMsg && (
        <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-semibold flex items-center gap-3 animate-in fade-in">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Form */}
      <div className="bg-[#1F1F1F] rounded-3xl p-6 sm:p-8 border border-white/10 shadow-xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Business Name */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2">
                Business Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                  <Building className="w-4 h-4 text-[#F45B1C]" />
                </div>
                <input
                  type="text"
                  name="business_name"
                  value={formData.business_name}
                  onChange={handleChange}
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white text-sm font-medium focus:border-[#F45B1C] outline-none"
                />
              </div>
            </div>

            {/* Owner Name */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2">
                Owner / Proprietor Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                  <User className="w-4 h-4 text-[#F45B1C]" />
                </div>
                <input
                  type="text"
                  name="owner_name"
                  value={formData.owner_name}
                  onChange={handleChange}
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white text-sm font-medium focus:border-[#F45B1C] outline-none"
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2">
                Phone Number (Calls & Google Pay)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                  <Phone className="w-4 h-4 text-[#F45B1C]" />
                </div>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white text-sm font-medium focus:border-[#F45B1C] outline-none"
                />
              </div>
            </div>

            {/* WhatsApp */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2">
                WhatsApp Number
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                  <MessageSquare className="w-4 h-4 text-emerald-500" />
                </div>
                <input
                  type="text"
                  name="whatsapp"
                  value={formData.whatsapp}
                  onChange={handleChange}
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white text-sm font-medium focus:border-[#F45B1C] outline-none"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2">
                Official Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                  <Mail className="w-4 h-4 text-blue-400" />
                </div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white text-sm font-medium focus:border-[#F45B1C] outline-none"
                />
              </div>
            </div>

            {/* Opening Hours */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2">
                Opening Hours
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                  <Clock className="w-4 h-4 text-amber-400" />
                </div>
                <input
                  type="text"
                  name="opening_hours"
                  value={formData.opening_hours}
                  onChange={handleChange}
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white text-sm font-medium focus:border-[#F45B1C] outline-none"
                />
              </div>
            </div>

          </div>

          {/* Full Address */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2">
              Physical Business Address
            </label>
            <div className="relative">
              <div className="absolute top-3.5 left-3.5 pointer-events-none text-gray-400">
                <MapPin className="w-4 h-4 text-[#F45B1C]" />
              </div>
              <textarea
                name="address"
                rows={3}
                value={formData.address}
                onChange={handleChange}
                required
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white text-sm font-medium focus:border-[#F45B1C] outline-none resize-none"
              ></textarea>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-4 border-t border-white/10 flex items-center justify-between">
            <span className="text-xs text-gray-400 flex items-center gap-1.5">
              <Globe className="w-4 h-4 text-[#F45B1C]" />
              Syncs with public landing page
            </span>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold bg-[#F45B1C] text-white hover:bg-[#D94A10] disabled:bg-[#F45B1C]/50 transition-all shadow-md shadow-[#F45B1C]/30"
            >
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Saving to MySQL...</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Save Settings</span>
                </>
              )}
            </button>
          </div>

        </form>
      </div>

    </div>
  );
};

export default AdminSettings;
