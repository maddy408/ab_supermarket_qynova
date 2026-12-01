// frontend/src/pages/admin/AdminDepartments.jsx
import React, { useState, useEffect } from 'react';
import {
  Layers,
  Edit3,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Search,
  Plus,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Save,
  X,
  Tag,
  Loader2,
  Database,
} from 'lucide-react';
import { fetchAdminDepartments, updateAdminDepartment } from '../../services/api';
import { DEPARTMENT_GROUPS } from '../../data/departmentsData';

const AdminDepartments = () => {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGroup, setSelectedGroup] = useState('ALL');

  // Edit Modal State
  const [editingDept, setEditingDept] = useState(null);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const API_HOST = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/api\/?$/, '');

  const loadDepartments = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchAdminDepartments();
      if (res && res.success) {
        setDepartments(res.data.departments || []);
      }
    } catch (err) {
      console.error('Failed to load admin departments:', err);
      setError('Unable to load departments from MySQL database.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDepartments();
  }, []);

  const handleToggleActive = async (dept) => {
    const newStatus = dept.is_active === 1 ? 0 : 1;
    try {
      const res = await updateAdminDepartment(dept.id, { is_active: newStatus });
      if (res && res.success) {
        setDepartments((prev) =>
          prev.map((item) => (item.id === dept.id ? { ...item, is_active: newStatus } : item))
        );
      }
    } catch (err) {
      alert('Failed to update status in database: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!editingDept) return;
    setSaving(true);
    setSuccessMsg('');

    try {
      const res = await updateAdminDepartment(editingDept.id, {
        name: editingDept.name,
        description: editingDept.description,
        image_url: editingDept.image_url,
        group_id: editingDept.group_id,
        group_name: editingDept.group_name,
        tag: editingDept.tag,
        display_order: parseInt(editingDept.display_order, 10) || 0,
        is_active: editingDept.is_active,
      });

      if (res && res.success) {
        setSuccessMsg(`Department '${editingDept.name}' updated successfully in MySQL!`);
        setDepartments((prev) =>
          prev.map((item) => (item.id === editingDept.id ? res.data : item))
        );
        setTimeout(() => {
          setEditingDept(null);
          setSuccessMsg('');
        }, 1200);
      }
    } catch (err) {
      alert('Error updating department: ' + (err.response?.data?.message || err.message));
    } finally {
      setSaving(false);
    }
  };

  const filtered = departments.filter((d) => {
    const matchesGroup = selectedGroup === 'ALL' || d.group_id === selectedGroup;
    const matchesSearch =
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesGroup && matchesSearch;
  });

  const resolveThumb = (path, code) => {
    if (!path) return `/assets/images/departments/${code || 'atta-rice-dal'}.jpg`;
    if (path.startsWith('http://') || path.startsWith('https://')) return path;
    if (path.startsWith('/uploads/')) return `${API_HOST}${path}`;
    return path;
  };

  return (
    <div className="space-y-6 max-w-7xl">
      
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight flex items-center gap-2">
            <Layers className="w-7 h-7 text-[#F45B1C]" />
            <span>Product Departments (MySQL)</span>
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Centrally manage all 22 supermarket departments, images, descriptions and active statuses in MySQL
          </p>
        </div>

        <button
          onClick={loadDepartments}
          disabled={loading}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-white/10 text-white hover:bg-white/15 transition-colors self-start sm:self-auto"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-[#F45B1C]' : ''}`} />
          <span>Reload From DB</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-[#1F1F1F] p-4 rounded-2xl border border-white/10 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        
        {/* Group Selector */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => setSelectedGroup('ALL')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              selectedGroup === 'ALL'
                ? 'bg-[#F45B1C] text-white shadow-md shadow-[#F45B1C]/25'
                : 'bg-black/30 text-gray-400 hover:text-white'
            }`}
          >
            All ({departments.length})
          </button>
          {DEPARTMENT_GROUPS.map((grp) => (
            <button
              key={grp.id}
              onClick={() => setSelectedGroup(grp.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                selectedGroup === grp.id
                  ? 'bg-[#F45B1C] text-white shadow-md shadow-[#F45B1C]/25'
                  : 'bg-black/30 text-gray-400 hover:text-white'
              }`}
            >
              {grp.name}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative flex-1 max-w-sm">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
            <Search className="w-3.5 h-3.5" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search categories..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-black/40 border border-white/10 text-white placeholder-gray-500 text-xs font-medium focus:border-[#F45B1C] outline-none"
          />
        </div>

      </div>

      {/* Departments Table */}
      <div className="bg-[#1F1F1F] rounded-3xl border border-white/10 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-300">
            <thead className="bg-black/40 text-[11px] font-extrabold uppercase tracking-wider text-gray-400 border-b border-white/10">
              <tr>
                <th className="py-4 px-4 sm:px-6">Image</th>
                <th className="py-4 px-4 sm:px-6">Department Name</th>
                <th className="py-4 px-4 sm:px-6">Group</th>
                <th className="py-4 px-4 sm:px-6">Tag</th>
                <th className="py-4 px-4 sm:px-6">Order</th>
                <th className="py-4 px-4 sm:px-6">Status</th>
                <th className="py-4 px-4 sm:px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {loading ? (
                <tr>
                  <td colSpan="7" className="py-12 text-center text-gray-400 text-sm">
                    <Loader2 className="w-6 h-6 animate-spin text-[#F45B1C] mx-auto mb-2" />
                    Fetching departments from MySQL...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-12 text-center text-gray-400 text-sm">
                    No departments found matching the filter.
                  </td>
                </tr>
              ) : (
                filtered.map((dept) => {
                  const thumb = resolveThumb(dept.image_url, dept.code);
                  const fallback = `/assets/images/departments/${dept.code}.jpg`;

                  return (
                    <tr key={dept.id} className="hover:bg-white/5 transition-colors group">
                      <td className="py-3 px-4 sm:px-6 whitespace-nowrap">
                        <div className="w-14 h-11 rounded-xl overflow-hidden bg-black/40 border border-white/10 relative">
                          <img
                            src={thumb}
                            alt={dept.name}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              if (e.target.src !== fallback) {
                                e.target.src = fallback;
                              }
                            }}
                          />
                        </div>
                      </td>
                      <td className="py-3 px-4 sm:px-6">
                        <div className="font-bold text-white text-sm">{dept.name}</div>
                        <p className="text-[11px] text-gray-400 line-clamp-1 max-w-sm mt-0.5">
                          {dept.description}
                        </p>
                      </td>
                      <td className="py-3 px-4 sm:px-6 text-xs text-gray-300 whitespace-nowrap">
                        <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[11px]">
                          {dept.group_name}
                        </span>
                      </td>
                      <td className="py-3 px-4 sm:px-6 text-xs whitespace-nowrap">
                        <span className="text-[#F45B1C] font-semibold text-xs flex items-center gap-1">
                          <Tag className="w-3 h-3" />
                          {dept.tag}
                        </span>
                      </td>
                      <td className="py-3 px-4 sm:px-6 text-xs font-mono font-bold text-gray-400 whitespace-nowrap">
                        #{dept.display_order}
                      </td>
                      <td className="py-3 px-4 sm:px-6 whitespace-nowrap">
                        <button
                          onClick={() => handleToggleActive(dept)}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold transition-all ${
                            dept.is_active === 1
                              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20'
                              : 'bg-gray-500/10 text-gray-400 border border-gray-500/20 hover:bg-gray-500/20'
                          }`}
                          title="Click to toggle visibility"
                        >
                          {dept.is_active === 1 ? (
                            <>
                              <Eye className="w-3 h-3" />
                              <span>Active</span>
                            </>
                          ) : (
                            <>
                              <EyeOff className="w-3 h-3" />
                              <span>Hidden</span>
                            </>
                          )}
                        </button>
                      </td>
                      <td className="py-3 px-4 sm:px-6 text-right whitespace-nowrap">
                        <button
                          onClick={() => setEditingDept({ ...dept })}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-[#F45B1C] text-white text-xs font-bold transition-colors"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* EDIT MODAL */}
      {editingDept && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#1F1F1F] rounded-3xl border border-white/15 max-w-xl w-full p-6 sm:p-8 space-y-6 shadow-2xl">
            
            <div className="flex items-start justify-between pb-4 border-b border-white/10">
              <div>
                <span className="text-xs uppercase font-extrabold text-[#F45B1C]">
                  Database Record: #{editingDept.id}
                </span>
                <h3 className="text-xl font-black text-white mt-0.5">
                  Edit Department: {editingDept.name}
                </h3>
              </div>
              <button
                onClick={() => setEditingDept(null)}
                className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {successMsg && (
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            <form onSubmit={handleSaveEdit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-1.5">
                  Department Name
                </label>
                <input
                  type="text"
                  value={editingDept.name}
                  onChange={(e) => setEditingDept({ ...editingDept, name: e.target.value })}
                  required
                  className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-sm font-medium focus:border-[#F45B1C] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-1.5">
                  Short Description
                </label>
                <textarea
                  rows={2}
                  value={editingDept.description}
                  onChange={(e) => setEditingDept({ ...editingDept, description: e.target.value })}
                  required
                  className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-sm font-medium focus:border-[#F45B1C] outline-none resize-none"
                ></textarea>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-1.5">
                    Image Storage Path / URL
                  </label>
                  <input
                    type="text"
                    value={editingDept.image_url}
                    onChange={(e) => setEditingDept({ ...editingDept, image_url: e.target.value })}
                    required
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-xs font-mono focus:border-[#F45B1C] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-1.5">
                    Tag / Badge
                  </label>
                  <input
                    type="text"
                    value={editingDept.tag}
                    onChange={(e) => setEditingDept({ ...editingDept, tag: e.target.value })}
                    required
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-sm font-medium focus:border-[#F45B1C] outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-1.5">
                    Department Group
                  </label>
                  <select
                    value={editingDept.group_id}
                    onChange={(e) => {
                      const match = DEPARTMENT_GROUPS.find((g) => g.id === e.target.value);
                      setEditingDept({
                        ...editingDept,
                        group_id: e.target.value,
                        group_name: match ? match.name : editingDept.group_name,
                      });
                    }}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-xs font-medium focus:border-[#F45B1C] outline-none"
                  >
                    {DEPARTMENT_GROUPS.map((g) => (
                      <option key={g.id} value={g.id} className="bg-[#171717]">
                        {g.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-1.5">
                    Display Order
                  </label>
                  <input
                    type="number"
                    value={editingDept.display_order}
                    onChange={(e) => setEditingDept({ ...editingDept, display_order: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-sm font-medium focus:border-[#F45B1C] outline-none"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditingDept(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-white/10 text-gray-300 hover:bg-white/15"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-[#F45B1C] text-white hover:bg-[#D94A10] disabled:opacity-50 shadow-md shadow-[#F45B1C]/25"
                >
                  {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                  <span>Save to MySQL</span>
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};

export default AdminDepartments;
