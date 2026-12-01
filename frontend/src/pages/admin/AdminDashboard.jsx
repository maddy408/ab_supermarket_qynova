// frontend/src/pages/admin/AdminDashboard.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  MessageSquare,
  Clock,
  CheckCircle2,
  AlertCircle,
  Archive,
  RefreshCw,
  ArrowRight,
  TrendingUp,
  Activity,
  Calendar,
  Phone,
  User,
} from 'lucide-react';
import { fetchDashboardStats } from '../../services/api';

const AdminDashboard = () => {
  const [statsData, setStatsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const loadStats = async () => {
    try {
      setError(null);
      const res = await fetchDashboardStats();
      if (res && res.success) {
        setStatsData(res.data);
      }
    } catch (err) {
      console.error('Failed to load dashboard stats:', err);
      setError(err.response?.data?.message || 'Failed to fetch dashboard metrics from MySQL.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    loadStats();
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

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px] text-gray-400">
        <RefreshCw className="w-6 h-6 animate-spin text-[#F45B1C] mr-2" />
        <span>Loading live database statistics...</span>
      </div>
    );
  }

  const metrics = statsData?.metrics || {
    total: 0,
    new: 0,
    read: 0,
    in_progress: 0,
    resolved: 0,
    closed: 0,
  };

  const recentEnquiries = statsData?.recent_enquiries || [];
  const recentActivity = statsData?.recent_activity || [];

  return (
    <div className="space-y-8 max-w-7xl">
      
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Dashboard Overview
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Real-time MySQL enquiry statistics & audit log for AB Super Market
          </p>
        </div>

        <button
          onClick={handleRefresh}
          disabled={refreshing}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-white/10 text-white hover:bg-white/15 transition-colors self-start sm:self-auto"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin text-[#F45B1C]' : ''}`} />
          <span>Refresh Metrics</span>
        </button>
      </div>

      {error && (
        <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm flex items-center gap-3">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* 5 Real Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        
        {/* Total Enquiries */}
        <div className="bg-[#1F1F1F] p-5 rounded-2xl border border-white/10 flex flex-col justify-between">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs font-bold uppercase tracking-wider">Total Enquiries</span>
            <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-white">
              <MessageSquare className="w-4 h-4 text-[#F45B1C]" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-3xl font-black text-white">{metrics.total}</span>
            <p className="text-[11px] text-gray-400 mt-0.5">Permanent records in MySQL</p>
          </div>
        </div>

        {/* New */}
        <div className="bg-[#1F1F1F] p-5 rounded-2xl border border-blue-500/20 flex flex-col justify-between">
          <div className="flex items-center justify-between text-blue-400">
            <span className="text-xs font-bold uppercase tracking-wider">New Enquiries</span>
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
              <Clock className="w-4 h-4 text-blue-400" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-3xl font-black text-blue-400">{metrics.new}</span>
            <p className="text-[11px] text-gray-400 mt-0.5">Requires store review</p>
          </div>
        </div>

        {/* In Progress */}
        <div className="bg-[#1F1F1F] p-5 rounded-2xl border border-amber-500/20 flex flex-col justify-between">
          <div className="flex items-center justify-between text-amber-400">
            <span className="text-xs font-bold uppercase tracking-wider">In Progress</span>
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-amber-400" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-3xl font-black text-amber-400">{metrics.in_progress}</span>
            <p className="text-[11px] text-gray-400 mt-0.5">Being handled / quoting</p>
          </div>
        </div>

        {/* Resolved */}
        <div className="bg-[#1F1F1F] p-5 rounded-2xl border border-emerald-500/20 flex flex-col justify-between">
          <div className="flex items-center justify-between text-emerald-400">
            <span className="text-xs font-bold uppercase tracking-wider">Resolved</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-3xl font-black text-emerald-400">{metrics.resolved}</span>
            <p className="text-[11px] text-gray-400 mt-0.5">Successfully assisted</p>
          </div>
        </div>

        {/* Closed */}
        <div className="bg-[#1F1F1F] p-5 rounded-2xl border border-white/10 flex flex-col justify-between">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs font-bold uppercase tracking-wider">Closed</span>
            <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
              <Archive className="w-4 h-4 text-gray-400" />
            </div>
          </div>
          <div className="mt-4">
            <span className="text-3xl font-black text-gray-300">{metrics.closed}</span>
            <p className="text-[11px] text-gray-400 mt-0.5">Completed cycle</p>
          </div>
        </div>

      </div>

      {/* Grid: Recent Enquiries & Activity Log */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Recent Enquiries */}
        <div className="lg:col-span-7 bg-[#1F1F1F] rounded-3xl p-6 border border-white/10 space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div>
              <h2 className="text-lg font-bold text-white tracking-tight">
                Recent Customer Messages
              </h2>
              <p className="text-xs text-gray-400">Latest submissions from website contact form</p>
            </div>
            <Link
              to="/admin/enquiries"
              className="text-xs font-bold text-[#F45B1C] hover:underline flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {recentEnquiries.length === 0 ? (
            <div className="text-center py-10 text-gray-400 text-sm">
              No enquiries submitted yet.
            </div>
          ) : (
            <div className="space-y-3">
              {recentEnquiries.map((enq) => (
                <Link
                  key={enq.id}
                  to={`/admin/enquiries?id=${enq.id}`}
                  className="block p-4 rounded-2xl bg-black/30 border border-white/5 hover:border-white/20 transition-all group"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-[#F45B1C]">{enq.enquiry_number}</span>
                        <span className="text-xs text-gray-400">•</span>
                        <span className="text-sm font-bold text-white group-hover:text-[#F45B1C] transition-colors">
                          {enq.full_name}
                        </span>
                      </div>
                      <p className="text-xs text-gray-300 font-medium line-clamp-1">{enq.subject}</p>
                      <div className="flex items-center gap-4 text-[11px] text-gray-400 pt-1">
                        <span className="flex items-center gap-1">
                          <Phone className="w-3 h-3 text-[#F45B1C]" />
                          {enq.phone}
                        </span>
                        <span>{new Date(enq.created_at).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div>
                      {getStatusBadge(enq.status)}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Activity Audit Log */}
        <div className="lg:col-span-5 bg-[#1F1F1F] rounded-3xl p-6 border border-white/10 space-y-5">
          <div className="pb-3 border-b border-white/10">
            <h2 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
              <Activity className="w-5 h-5 text-[#F45B1C]" />
              <span>Admin Activity Audit</span>
            </h2>
            <p className="text-xs text-gray-400">Recorded admin actions & audit trail</p>
          </div>

          {recentActivity.length === 0 ? (
            <div className="text-center py-10 text-gray-400 text-sm">
              No recorded activity yet.
            </div>
          ) : (
            <div className="space-y-3">
              {recentActivity.map((act) => (
                <div key={act.id} className="p-3 rounded-xl bg-black/20 border border-white/5 text-xs space-y-1">
                  <div className="flex items-center justify-between text-gray-400">
                    <span className="font-bold text-[#F45B1C] tracking-wider uppercase text-[10px]">
                      {act.action}
                    </span>
                    <span className="text-[10px]">
                      {new Date(act.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className="text-gray-200">{act.description}</p>
                  <p className="text-[10px] text-gray-500">By: {act.admin_username || 'System'}</p>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

    </div>
  );
};

export default AdminDashboard;
