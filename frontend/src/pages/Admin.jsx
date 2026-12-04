import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Lock,
  LogOut,
  Save,
  Upload,
  Trash2,
  Plus,
  Store,
  Image as ImageIcon,
  Layers,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import {
  adminLogin,
  adminChangePassword,
  adminUpdateSettings,
  adminUploadImage,
  fetchGallery,
  adminAddGalleryImage,
  adminDeleteGalleryImage,
  fetchDepartments,
  adminCreateDepartment,
  adminUpdateDepartment,
  adminDeleteDepartment,
} from '../services/api';

const Admin = () => {
  const { settings, refreshSettings } = useSettings();
  const [token, setToken] = useState(() => localStorage.getItem('ab_admin_token') || '');
  const [email, setEmail] = useState('admin@absupermarket.com');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState('store');
  const [statusMsg, setStatusMsg] = useState({ type: '', text: '' });

  // Store Settings Form
  const [form, setForm] = useState({ ...settings });
  const [savingSettings, setSavingSettings] = useState(false);

  // Change Password
  const [newPassword, setNewPassword] = useState('');
  const [changingPass, setChangingPass] = useState(false);

  // Gallery State
  const [gallery, setGallery] = useState([]);
  const [galleryTitle, setGalleryTitle] = useState('');
  const [uploadingGallery, setUploadingGallery] = useState(false);

  // Departments State
  const [departments, setDepartments] = useState([]);
  const [newDept, setNewDept] = useState({ name: '', category_group: 'Groceries', description: '', image_url: '' });
  const [uploadingDeptImg, setUploadingDeptImg] = useState(false);

  useEffect(() => {
    setForm({ ...settings });
  }, [settings]);

  useEffect(() => {
    if (token) {
      loadGallery();
      loadDepartments();
    }
  }, [token]);

  const showStatus = (type, text) => {
    setStatusMsg({ type, text });
    setTimeout(() => setStatusMsg({ type: '', text: '' }), 4000);
  };

  const loadGallery = async () => {
    try {
      const res = await fetchGallery();
      const list = Array.isArray(res?.data) ? res.data : [];
      setGallery(list);
    } catch {
      // ignore if backend offline
    }
  };

  const loadDepartments = async () => {
    try {
      const res = await fetchDepartments('ALL');
      const list = Array.isArray(res?.data)
        ? res.data
        : Array.isArray(res?.data?.departments)
        ? res.data.departments
        : [];
      setDepartments(list);
    } catch {
      // ignore if backend offline
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    setLoggingIn(true);
    try {
      const res = await adminLogin(email, password);
      if (res?.data?.token) {
        localStorage.setItem('ab_admin_token', res.data.token);
        setToken(res.data.token);
      }
    } catch (err) {
      setAuthError(err?.response?.data?.message || 'Invalid credentials or backend offline.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('ab_admin_token');
    setToken('');
  };

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    setSavingSettings(true);
    try {
      await adminUpdateSettings(form);
      await refreshSettings();
      showStatus('success', 'Store details & location saved!');
    } catch (err) {
      showStatus('error', err?.response?.data?.message || 'Failed to save settings.');
    } finally {
      setSavingSettings(false);
    }
  };

  const handleHeroUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const res = await adminUploadImage(file, 'general');
      const url = res?.data?.url;
      if (url) {
        const updated = { ...form, hero_image: url };
        setForm(updated);
        await adminUpdateSettings({ hero_image: url });
        await refreshSettings();
        showStatus('success', 'Hero banner image updated!');
      }
    } catch {
      showStatus('error', 'Failed to upload hero image.');
    }
  };

  const handleGalleryUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingGallery(true);
    try {
      const res = await adminUploadImage(file, 'general');
      const url = res?.data?.url;
      if (url) {
        await adminAddGalleryImage(galleryTitle || file.name.replace(/\.[^/.]+$/, ''), url);
        setGalleryTitle('');
        await loadGallery();
        showStatus('success', 'Gallery image added!');
      }
    } catch {
      showStatus('error', 'Failed to upload gallery image.');
    } finally {
      setUploadingGallery(false);
    }
  };

  const handleDeleteGallery = async (id) => {
    try {
      await adminDeleteGalleryImage(id);
      await loadGallery();
      showStatus('success', 'Gallery image removed.');
    } catch {
      showStatus('error', 'Failed to delete gallery image.');
    }
  };

  const handleNewDeptImage = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingDeptImg(true);
    try {
      const res = await adminUploadImage(file, 'departments');
      if (res?.data?.url) {
        setNewDept((prev) => ({ ...prev, image_url: res.data.url }));
      }
    } catch {
      showStatus('error', 'Failed to upload department image.');
    } finally {
      setUploadingDeptImg(false);
    }
  };

  const handleCreateDept = async (e) => {
    e.preventDefault();
    if (!newDept.name.trim()) return;
    try {
      await adminCreateDepartment(newDept);
      setNewDept({ name: '', category_group: 'Groceries', description: '', image_url: '' });
      await loadDepartments();
      showStatus('success', 'Department added!');
    } catch {
      showStatus('error', 'Failed to create department.');
    }
  };

  const handleUpdateDeptImage = async (id, file) => {
    if (!file) return;
    try {
      const res = await adminUploadImage(file, 'departments');
      if (res?.data?.url) {
        await adminUpdateDepartment(id, { image_url: res.data.url });
        await loadDepartments();
        showStatus('success', 'Department image updated!');
      }
    } catch {
      showStatus('error', 'Failed to update department image.');
    }
  };

  const handleDeleteDept = async (id) => {
    try {
      await adminDeleteDepartment(id);
      await loadDepartments();
      showStatus('success', 'Department deleted.');
    } catch {
      showStatus('error', 'Failed to delete department.');
    }
  };

  if (!token) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#061133] via-[#0B1A4A] to-[#122B6B] flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-3xl p-8 shadow-2xl border-2 border-[#D7A64D]/60">
          <div className="text-center mb-6">
            <div className="w-14 h-14 rounded-2xl gold-btn-shine text-[#0B1A4A] flex items-center justify-center mx-auto mb-3 shadow-md">
              <Lock className="w-7 h-7" />
            </div>
            <h1 className="text-2xl font-black text-[#0B1A4A]">AB Super Market Admin</h1>
            <p className="text-xs text-[#000000]/70 mt-1">Sign in to manage store details, images &amp; departments</p>
          </div>

          {authError && (
            <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-[#0B1A4A] mb-1">Admin Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-2.5 rounded-xl border border-[#D7A64D]/50 text-sm text-[#000000] focus:outline-none focus:border-[#0B1A4A]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-[#0B1A4A] mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Enter password"
                className="w-full px-4 py-2.5 rounded-xl border border-[#D7A64D]/50 text-sm text-[#000000] focus:outline-none focus:border-[#0B1A4A]"
              />
            </div>
            <button
              type="submit"
              disabled={loggingIn}
              className="w-full py-3 rounded-xl bg-[#0B1A4A] text-[#FCE694] font-bold text-sm hover:bg-[#122B6B] transition-colors cursor-pointer"
            >
              {loggingIn ? 'Signing in...' : 'Sign In to Admin Panel'}
            </button>
          </form>

          <div className="mt-5 text-center">
            <Link to="/" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B1A4A] hover:underline">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#000000]">
      {/* Top Bar */}
      <header className="bg-[#0B1A4A] text-white border-b-2 border-[#D7A64D]/60 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-black text-lg text-[#FCE694]">AB Super Market</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-white/10 text-white/90 font-semibold">Admin Panel</span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/" className="text-xs font-bold text-[#FCE694] hover:underline flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" /> View Site
            </Link>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" /> Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {statusMsg.text && (
          <div
            className={`mb-6 p-3.5 rounded-xl text-sm font-bold flex items-center gap-2 ${
              statusMsg.type === 'success'
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                : 'bg-red-50 text-red-800 border border-red-200'
            }`}
          >
            {statusMsg.type === 'success' ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
            <span>{statusMsg.text}</span>
          </div>
        )}

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => setActiveTab('store')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold cursor-pointer transition-all ${
              activeTab === 'store' ? 'bg-[#0B1A4A] text-[#FCE694]' : 'bg-white text-[#0B1A4A] border border-[#D7A64D]/40'
            }`}
          >
            <Store className="w-4 h-4" /> Store Details &amp; Location
          </button>
          <button
            onClick={() => setActiveTab('images')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold cursor-pointer transition-all ${
              activeTab === 'images' ? 'bg-[#0B1A4A] text-[#FCE694]' : 'bg-white text-[#0B1A4A] border border-[#D7A64D]/40'
            }`}
          >
            <ImageIcon className="w-4 h-4" /> Hero &amp; Gallery Images
          </button>
          <button
            onClick={() => setActiveTab('departments')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold cursor-pointer transition-all ${
              activeTab === 'departments' ? 'bg-[#0B1A4A] text-[#FCE694]' : 'bg-white text-[#0B1A4A] border border-[#D7A64D]/40'
            }`}
          >
            <Layers className="w-4 h-4" /> Departments ({departments.length})
          </button>
          <button
            onClick={() => setActiveTab('password')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold cursor-pointer transition-all ${
              activeTab === 'password' ? 'bg-[#0B1A4A] text-[#FCE694]' : 'bg-white text-[#0B1A4A] border border-[#D7A64D]/40'
            }`}
          >
            <Lock className="w-4 h-4" /> Change Password
          </button>
        </div>

        {/* Tab 1: Store Details & Location */}
        {activeTab === 'store' && (
          <form onSubmit={handleSaveSettings} className="bg-white rounded-2xl p-6 sm:p-8 border border-[#D7A64D]/40 shadow-sm space-y-5">
            <h2 className="text-xl font-black text-[#0B1A4A]">Edit Store Details, Mobile Numbers &amp; Location</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold uppercase text-[#0B1A4A] mb-1">Business Name</label>
                <input
                  type="text"
                  value={form.business_name || ''}
                  onChange={(e) => setForm({ ...form, business_name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-[#0B1A4A] mb-1">Owner Name</label>
                <input
                  type="text"
                  value={form.owner_name || ''}
                  onChange={(e) => setForm({ ...form, owner_name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-[#0B1A4A] mb-1">Store Phone</label>
                <input
                  type="text"
                  value={form.phone || ''}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-[#0B1A4A] mb-1">Owner Personal Mobile</label>
                <input
                  type="text"
                  value={form.owner_phone || ''}
                  onChange={(e) => setForm({ ...form, owner_phone: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-[#0B1A4A] mb-1">WhatsApp Number</label>
                <input
                  type="text"
                  value={form.whatsapp || ''}
                  onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-[#0B1A4A] mb-1">Official Email</label>
                <input
                  type="email"
                  value={form.email || ''}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-bold uppercase text-[#0B1A4A] mb-1">Store Address (with Pincode)</label>
                <input
                  type="text"
                  value={form.address || ''}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-[#0B1A4A] mb-1">Opening Hours</label>
                <input
                  type="text"
                  value={form.opening_hours || ''}
                  onChange={(e) => setForm({ ...form, opening_hours: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-[#0B1A4A] mb-1">Google Maps Location URL</label>
                <input
                  type="text"
                  value={form.google_maps_url || ''}
                  onChange={(e) => setForm({ ...form, google_maps_url: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-[#0B1A4A] mb-1">Latitude</label>
                <input
                  type="text"
                  value={form.latitude || ''}
                  onChange={(e) => setForm({ ...form, latitude: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-[#0B1A4A] mb-1">Longitude</label>
                <input
                  type="text"
                  value={form.longitude || ''}
                  onChange={(e) => setForm({ ...form, longitude: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-[#0B1A4A] mb-1">Weekly Holiday</label>
                <input
                  type="text"
                  value={form.weekly_holiday || ''}
                  onChange={(e) => setForm({ ...form, weekly_holiday: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-[#0B1A4A] mb-1">Facebook URL (Optional)</label>
                <input
                  type="text"
                  value={form.facebook_url || ''}
                  onChange={(e) => setForm({ ...form, facebook_url: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-[#0B1A4A] mb-1">Instagram URL (Optional)</label>
                <input
                  type="text"
                  value={form.instagram_url || ''}
                  onChange={(e) => setForm({ ...form, instagram_url: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-bold uppercase text-[#0B1A4A] mb-1">Live Map Preview ({form.latitude || '8.916881'}, {form.longitude || '77.381744'})</label>
                <iframe
                  title="Map Preview"
                  src={`https://maps.google.com/maps?q=${form.latitude || '8.916881'},${form.longitude || '77.381744'}&t=&z=17&ie=UTF8&iwloc=&output=embed`}
                  className="w-full h-56 rounded-xl border border-slate-300"
                  loading="lazy"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={savingSettings}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl gold-btn-shine text-[#0B1A4A] font-black text-sm cursor-pointer shadow-md"
            >
              <Save className="w-4 h-4" /> {savingSettings ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        )}

        {/* Tab 2: Hero & Gallery Images */}
        {activeTab === 'images' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-[#D7A64D]/40 shadow-sm">
              <h2 className="text-lg font-black text-[#0B1A4A] mb-3">Hero Banner Image</h2>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <img
                  src={form.hero_image || '/hero-cart.jpg'}
                  alt="Hero Banner"
                  className="w-48 h-28 object-cover rounded-xl border border-[#D7A64D]/50"
                />
                <label className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B1A4A] text-[#FCE694] text-sm font-bold cursor-pointer">
                  <Upload className="w-4 h-4" /> Upload New Hero Image
                  <input type="file" accept="image/*" onChange={handleHeroUpload} className="hidden" />
                </label>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-[#D7A64D]/40 shadow-sm">
              <h2 className="text-lg font-black text-[#0B1A4A] mb-4">Gallery Images</h2>
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <input
                  type="text"
                  placeholder="Photo title (e.g. Fresh Grocery Aisle)"
                  value={galleryTitle}
                  onChange={(e) => setGalleryTitle(e.target.value)}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm flex-1 min-w-[220px]"
                />
                <label className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl gold-btn-shine text-[#0B1A4A] text-sm font-black cursor-pointer">
                  <Upload className="w-4 h-4" /> {uploadingGallery ? 'Uploading...' : 'Upload Gallery Photo'}
                  <input type="file" accept="image/*" onChange={handleGalleryUpload} className="hidden" />
                </label>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {gallery.map((item) => (
                  <div key={item.id} className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50 relative group">
                    <img src={item.image_url} alt={item.title} className="w-full h-36 object-cover" />
                    <div className="p-2.5 flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#0B1A4A] truncate">{item.title}</span>
                      <button
                        onClick={() => handleDeleteGallery(item.id)}
                        className="text-red-600 hover:text-red-800 cursor-pointer"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Departments */}
        {activeTab === 'departments' && (
          <div className="space-y-6">
            <form onSubmit={handleCreateDept} className="bg-white rounded-2xl p-6 border border-[#D7A64D]/40 shadow-sm space-y-4">
              <h2 className="text-lg font-black text-[#0B1A4A]">Add New Department</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <input
                  type="text"
                  placeholder="Department Name"
                  value={newDept.name}
                  onChange={(e) => setNewDept({ ...newDept, name: e.target.value })}
                  required
                  className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
                <input
                  type="text"
                  placeholder="Category Group (e.g. Groceries)"
                  value={newDept.category_group}
                  onChange={(e) => setNewDept({ ...newDept, category_group: e.target.value })}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
                <label className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#0B1A4A] text-[#0B1A4A] text-sm font-bold cursor-pointer">
                  <Upload className="w-4 h-4" /> {uploadingDeptImg ? 'Uploading...' : newDept.image_url ? 'Image Ready' : 'Upload Image'}
                  <input type="file" accept="image/*" onChange={handleNewDeptImage} className="hidden" />
                </label>
              </div>
              <textarea
                placeholder="Description"
                value={newDept.description}
                onChange={(e) => setNewDept({ ...newDept, description: e.target.value })}
                rows={2}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl gold-btn-shine text-[#0B1A4A] text-sm font-black cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Add Department
              </button>
            </form>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {departments.map((dept) => (
                <div key={dept.id} className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex flex-col justify-between gap-3">
                  <div className="flex items-start gap-3">
                    {dept.image_url && (
                      <img src={dept.image_url} alt={dept.name} className="w-16 h-16 rounded-xl object-cover shrink-0 border" />
                    )}
                    <div className="min-w-0 flex-1">
                      <h3 className="font-black text-sm text-[#0B1A4A] truncate">{dept.name}</h3>
                      <p className="text-xs text-slate-500">{dept.category_group}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                    <label className="text-xs font-bold text-[#0B1A4A] hover:underline cursor-pointer inline-flex items-center gap-1">
                      <Upload className="w-3.5 h-3.5" /> Change Image
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleUpdateDeptImage(dept.id, e.target.files?.[0])}
                        className="hidden"
                      />
                    </label>
                    <button
                      onClick={() => handleDeleteDept(dept.id)}
                      className="text-xs font-bold text-red-600 hover:text-red-800 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Change Password */}
        {activeTab === 'password' && (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setChangingPass(true);
              try {
                await adminChangePassword(newPassword);
                setNewPassword('');
                showStatus('success', 'Admin password updated successfully!');
              } catch (err) {
                showStatus('error', err?.response?.data?.message || 'Failed to update password.');
              } finally {
                setChangingPass(false);
              }
            }}
            className="bg-white rounded-2xl p-6 sm:p-8 border border-[#D7A64D]/40 shadow-sm max-w-md space-y-4"
          >
            <h2 className="text-xl font-black text-[#0B1A4A]">Change Admin Password</h2>
            <div>
              <label className="block text-xs font-bold uppercase text-[#0B1A4A] mb-1">New Password (min 6 chars)</label>
              <input
                type="password"
                minLength={6}
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={changingPass}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#0B1A4A] text-[#FCE694] font-bold text-sm cursor-pointer"
            >
              <Save className="w-4 h-4" /> {changingPass ? 'Updating...' : 'Update Password'}
            </button>
          </form>
        )}
      </main>
    </div>
  );
};

export default Admin;
