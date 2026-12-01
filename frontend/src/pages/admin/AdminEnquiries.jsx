// frontend/src/pages/admin/AdminEnquiries.jsx
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  Filter,
  Eye,
  Trash2,
  Edit3,
  CheckCircle2,
  Clock,
  RefreshCw,
  X,
  Phone,
  Mail,
  Calendar,
  AlertTriangle,
  Loader2,
  ChevronLeft,
  ChevronRight,
  Send,
  MessageSquare,
} from 'lucide-react';
import {
  fetchEnquiries,
  fetchEnquiryDetail,
  updateEnquiryStatus,
  updateEnquiryNotes,
  deleteEnquiry,
} from '../../services/api';

const AdminEnquiries = () => {
  const [searchParams] = useSearchParams();
  const initialId = searchParams.get('id');

  const [enquiries, setEnquiries] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [limit] = useState(10);

  const [statusFilter, setStatusFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState(null);

  // Selected Enquiry Modal
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);
  const [notesInput, setNotesInput] = useState('');
  const [statusInput, setStatusInput] = useState('');

  // Delete Confirmation Modal
  const [enquiryToDelete, setEnquiryToDelete] = useState(null);

  const loadEnquiries = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchEnquiries({
        page,
        limit,
        status: statusFilter,
        search: searchQuery,
      });

      if (res && res.success) {
        setEnquiries(res.data.enquiries || []);
        setTotal(res.data.total || 0);
        setTotalPages(res.data.total_pages || 1);
      }
    } catch (err) {
      console.error('Failed to load enquiries:', err);
      setError(err.response?.data?.message || 'Error connecting to MySQL database.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEnquiries();
  }, [page, statusFilter]);

  // Handle URL param query e.g. /admin/enquiries?id=12
  useEffect(() => {
    if (initialId) {
      handleViewDetails(parseInt(initialId, 10));
    }
  }, [initialId]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    loadEnquiries();
  };

  const handleViewDetails = async (id) => {
    setModalLoading(true);
    setSelectedEnquiry(null);
    try {
      const res = await fetchEnquiryDetail(id);
      if (res && res.success) {
        setSelectedEnquiry(res.data);
        setNotesInput(res.data.admin_notes || '');
        setStatusInput(res.data.status || 'NEW');

        // Update row status in table to READ if it was NEW
        setEnquiries((prev) =>
          prev.map((item) =>
            item.id === id && item.status === 'NEW' ? { ...item, status: 'READ' } : item
          )
        );
      }
    } catch (err) {
      alert('Failed to load enquiry details: ' + (err.response?.data?.message || err.message));
    } finally {
      setModalLoading(false);
    }
  };

  const handleStatusChange = async (newStatus) => {
    if (!selectedEnquiry) return;
    setActionLoading(true);
    try {
      const res = await updateEnquiryStatus(selectedEnquiry.id, newStatus);
      if (res && res.success) {
        setSelectedEnquiry((prev) => ({ ...prev, status: newStatus }));
        setStatusInput(newStatus);
        setEnquiries((prev) =>
          prev.map((item) =>
            item.id === selectedEnquiry.id ? { ...item, status: newStatus } : item
          )
        );
      }
    } catch (err) {
      alert('Error updating status: ' + (err.response?.data?.message || err.message));
    } finally {
      setActionLoading(false);
    }
  };

  const handleSaveNotes = async () => {
    if (!selectedEnquiry) return;
    setActionLoading(true);
    try {
      const res = await updateEnquiryNotes(selectedEnquiry.id, notesInput);
      if (res && res.success) {
        setSelectedEnquiry((prev) => ({ ...prev, admin_notes: notesInput }));
        alert('Admin notes updated successfully.');
      }
    } catch (err) {
      alert('Error saving notes: ' + (err.response?.data?.message || err.message));
    } finally {
      setActionLoading(false);
    }
  };

  const confirmDelete = async () => {
    if (!enquiryToDelete) return;
    setActionLoading(true);
    try {
      const res = await deleteEnquiry(enquiryToDelete.id);
      if (res && res.success) {
        setEnquiries((prev) => prev.filter((item) => item.id !== enquiryToDelete.id));
        setTotal((prev) => Math.max(0, prev - 1));
        if (selectedEnquiry?.id === enquiryToDelete.id) {
          setSelectedEnquiry(null);
        }
        setEnquiryToDelete(null);
      }
    } catch (err) {
      alert('Error deleting enquiry: ' + (err.response?.data?.message || err.message));
    } finally {
      setActionLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'NEW':
        return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20">NEW</span>;
      case 'READ':
        return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-purple-500/10 text-purple-400 border border-purple-500/20">READ</span>;
      case 'IN_PROGRESS':
        return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">IN PROGRESS</span>;
      case 'RESOLVED':
        return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">RESOLVED</span>;
      case 'CLOSED':
        return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-gray-500/10 text-gray-400 border border-gray-500/20">CLOSED</span>;
      default:
        return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-gray-500/10 text-gray-300">{status}</span>;
    }
  };

  return (
    <div className="space-y-6 max-w-7xl">
      
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Customer Enquiry Management
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Manage inquiries, assign statuses, record store notes, and resolve customer messages
          </p>
        </div>

        <button
          onClick={loadEnquiries}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-white/10 text-white hover:bg-white/15 transition-colors self-start sm:self-auto"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-[#F45B1C]' : ''}`} />
          <span>Reload</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-[#1F1F1F] p-4 rounded-2xl border border-white/10 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        
        {/* Status Filters */}
        <div className="flex flex-wrap items-center gap-1.5">
          {['ALL', 'NEW', 'READ', 'IN_PROGRESS', 'RESOLVED', 'CLOSED'].map((st) => (
            <button
              key={st}
              onClick={() => {
                setStatusFilter(st);
                setPage(1);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                statusFilter === st
                  ? 'bg-[#F45B1C] text-white shadow-md shadow-[#F45B1C]/25'
                  : 'bg-black/30 text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {st === 'IN_PROGRESS' ? 'IN PROGRESS' : st}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <form onSubmit={handleSearchSubmit} className="relative flex-1 max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, phone, email, enquiry #..."
            className="w-full pl-10 pr-20 py-2 rounded-xl bg-black/40 border border-white/10 text-white placeholder-gray-500 text-xs font-medium focus:border-[#F45B1C] focus:ring-1 focus:ring-[#F45B1C] outline-none"
          />
          <button
            type="submit"
            className="absolute inset-y-1 right-1 px-3 rounded-lg bg-white/10 hover:bg-[#F45B1C] text-white text-xs font-bold transition-colors"
          >
            Search
          </button>
        </form>

      </div>

      {/* Main Table */}
      <div className="bg-[#1F1F1F] rounded-3xl border border-white/10 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-300">
            <thead className="bg-black/40 text-[11px] font-extrabold uppercase tracking-wider text-gray-400 border-b border-white/10">
              <tr>
                <th className="py-4 px-4 sm:px-6">Enquiry ID</th>
                <th className="py-4 px-4 sm:px-6">Customer</th>
                <th className="py-4 px-4 sm:px-6">Contact Details</th>
                <th className="py-4 px-4 sm:px-6">Subject</th>
                <th className="py-4 px-4 sm:px-6">Date</th>
                <th className="py-4 px-4 sm:px-6">Status</th>
                <th className="py-4 px-4 sm:px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {loading ? (
                <tr>
                  <td colSpan="7" className="py-12 text-center text-gray-400 text-sm">
                    <Loader2 className="w-6 h-6 animate-spin text-[#F45B1C] mx-auto mb-2" />
                    Fetching MySQL enquiries...
                  </td>
                </tr>
              ) : enquiries.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-12 text-center text-gray-400 text-sm">
                    No customer enquiries found matching the filters.
                  </td>
                </tr>
              ) : (
                enquiries.map((enq) => (
                  <tr
                    key={enq.id}
                    className="hover:bg-white/5 transition-colors group"
                  >
                    <td className="py-4 px-4 sm:px-6 font-mono font-bold text-xs text-[#F45B1C] whitespace-nowrap">
                      {enq.enquiry_number}
                    </td>
                    <td className="py-4 px-4 sm:px-6 font-bold text-white whitespace-nowrap">
                      {enq.full_name}
                    </td>
                    <td className="py-4 px-4 sm:px-6 whitespace-nowrap text-xs">
                      <div className="flex flex-col">
                        <span className="text-gray-200">{enq.phone}</span>
                        {enq.email && <span className="text-gray-400">{enq.email}</span>}
                      </div>
                    </td>
                    <td className="py-4 px-4 sm:px-6 text-xs max-w-xs truncate text-gray-300">
                      {enq.subject}
                    </td>
                    <td className="py-4 px-4 sm:px-6 text-xs text-gray-400 whitespace-nowrap">
                      {new Date(enq.created_at).toLocaleDateString()}
                    </td>
                    <td className="py-4 px-4 sm:px-6 whitespace-nowrap">
                      {getStatusBadge(enq.status)}
                    </td>
                    <td className="py-4 px-4 sm:px-6 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleViewDetails(enq.id)}
                          className="p-1.5 rounded-lg bg-white/10 hover:bg-[#F45B1C] text-white transition-colors"
                          title="View Full Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setEnquiryToDelete(enq)}
                          className="p-1.5 rounded-lg bg-white/10 hover:bg-red-600 text-white transition-colors"
                          title="Delete Enquiry"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Bar */}
        <div className="p-4 bg-black/30 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <div>
            Showing <span className="font-bold text-white">{enquiries.length}</span> of{' '}
            <span className="font-bold text-white">{total}</span> total customer enquiries
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page <= 1}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 disabled:opacity-40 disabled:cursor-not-allowed text-white"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="px-2 font-bold text-white">
              Page {page} of {totalPages}
            </span>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page >= totalPages}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 disabled:opacity-40 disabled:cursor-not-allowed text-white"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* VIEW DETAILS MODAL */}
      {selectedEnquiry && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#1F1F1F] rounded-3xl border border-white/15 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8 space-y-6">
            
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
              <div>
                <span className="font-mono text-xs font-bold text-[#F45B1C]">
                  {selectedEnquiry.enquiry_number}
                </span>
                <h3 className="text-xl font-black text-white mt-0.5">
                  {selectedEnquiry.full_name}
                </h3>
                <p className="text-xs text-gray-400">
                  Received on {new Date(selectedEnquiry.created_at).toLocaleString()}
                </p>
              </div>
              <button
                onClick={() => setSelectedEnquiry(null)}
                className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Customer Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-3 rounded-xl bg-black/30 border border-white/5 space-y-1">
                <span className="text-gray-400 uppercase font-bold text-[10px]">Phone Number</span>
                <p className="font-bold text-white text-sm">{selectedEnquiry.phone}</p>
                <a
                  href={`tel:${selectedEnquiry.phone.replace(/[^0-9+]/g, '')}`}
                  className="inline-flex items-center gap-1 text-[#F45B1C] hover:underline pt-1"
                >
                  <Phone className="w-3 h-3" /> Call Customer
                </a>
              </div>

              <div className="p-3 rounded-xl bg-black/30 border border-white/5 space-y-1">
                <span className="text-gray-400 uppercase font-bold text-[10px]">Email Address</span>
                <p className="font-bold text-white text-sm truncate">
                  {selectedEnquiry.email || 'Not provided'}
                </p>
                {selectedEnquiry.email && (
                  <a
                    href={`mailto:${selectedEnquiry.email}`}
                    className="inline-flex items-center gap-1 text-blue-400 hover:underline pt-1"
                  >
                    <Mail className="w-3 h-3" /> Send Email
                  </a>
                )}
              </div>
            </div>

            {/* Subject & Full Message */}
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
                Subject
              </span>
              <p className="text-sm font-bold text-white bg-black/30 p-3 rounded-xl border border-white/5">
                {selectedEnquiry.subject}
              </p>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
                Customer Message
              </span>
              <div className="bg-black/40 p-4 rounded-xl border border-white/5 text-sm text-gray-200 leading-relaxed whitespace-pre-wrap">
                {selectedEnquiry.message}
              </div>
            </div>

            {/* Status Change Selector */}
            <div className="p-4 rounded-2xl bg-black/30 border border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-300">
                  Update Enquiry Status
                </span>
                {getStatusBadge(selectedEnquiry.status)}
              </div>
              <div className="flex flex-wrap gap-2">
                {['NEW', 'READ', 'IN_PROGRESS', 'RESOLVED', 'CLOSED'].map((st) => (
                  <button
                    key={st}
                    onClick={() => handleStatusChange(st)}
                    disabled={actionLoading || selectedEnquiry.status === st}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      selectedEnquiry.status === st
                        ? 'bg-[#F45B1C] text-white'
                        : 'bg-white/10 text-gray-300 hover:bg-white/20'
                    }`}
                  >
                    {st === 'IN_PROGRESS' ? 'IN PROGRESS' : st}
                  </button>
                ))}
              </div>
            </div>

            {/* Admin Notes Section */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-300">
                Internal Store Notes (Private)
              </label>
              <textarea
                rows={3}
                value={notesInput}
                onChange={(e) => setNotesInput(e.target.value)}
                placeholder="e.g. Quoted wholesale price on 10kg rice; customer will visit tomorrow..."
                className="w-full p-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder-gray-500 text-xs outline-none focus:border-[#F45B1C] resize-none"
              ></textarea>
              <button
                onClick={handleSaveNotes}
                disabled={actionLoading}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#F45B1C] text-white hover:bg-[#D94A10] disabled:opacity-50 transition-colors"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Save Notes to MySQL</span>
              </button>
            </div>

            {/* Technical Metadata */}
            <div className="pt-2 text-[10px] text-gray-500 flex justify-between">
              <span>Client IP: {selectedEnquiry.ip_address || '127.0.0.1'}</span>
              <span>ID: #{selectedEnquiry.id}</span>
            </div>

          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {enquiryToDelete && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#1F1F1F] rounded-3xl border border-red-500/30 max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="w-12 h-12 rounded-2xl bg-red-500/10 text-red-500 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Confirm Deletion</h3>
              <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                Are you sure you want to permanently delete enquiry{' '}
                <span className="text-[#F45B1C] font-mono font-bold">
                  {enquiryToDelete.enquiry_number}
                </span>{' '}
                from <span className="text-white font-bold">{enquiryToDelete.full_name}</span>?
                This action cannot be undone.
              </p>
            </div>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setEnquiryToDelete(null)}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-white/10 text-gray-300 hover:bg-white/20"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                disabled={actionLoading}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
              >
                {actionLoading ? 'Deleting...' : 'Delete Record'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminEnquiries;
