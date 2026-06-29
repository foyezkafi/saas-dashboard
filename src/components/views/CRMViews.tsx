import React, { useState } from 'react';
import {
  TrendingUp,
  DollarSign,
  Briefcase,
  Users,
  Plus,
  ArrowUpRight,
  ChevronRight,
  Filter,
  CheckCircle,
  Clock,
  User,
  Phone,
  Building,
  Calendar,
  Layers,
  FileText,
  Mail,
  MoreVertical
} from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { Deal, Customer, ViewId } from '../../types';

interface CRMViewsProps {
  view: ViewId;
  deals: Deal[];
  onAddDeal: (deal: Deal) => void;
  customers: Customer[];
  onAddContact: (contact: Customer) => void;
  onViewChange: (view: ViewId) => void;
}

export default function CRMViews({
  view,
  deals,
  onAddDeal,
  customers,
  onAddContact,
  onViewChange,
}: CRMViewsProps) {
  // Add contact form state
  const [newContact, setNewContact] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    company: '',
    status: 'Active' as 'Active' | 'Inactive'
  });

  // Details selectors
  const [selectedDeal, setSelectedDeal] = useState<Deal>(deals[0]);
  const [selectedLead, setSelectedLead] = useState<Customer>(customers[1]);

  // Analytics Sample Charts Data
  const revenueTrend = [
    { name: 'Jan', revenue: 12000, leads: 45 },
    { name: 'Feb', revenue: 15000, leads: 52 },
    { name: 'Mar', revenue: 18000, leads: 68 },
    { name: 'Apr', revenue: 22000, leads: 85 },
    { name: 'May', revenue: 31000, leads: 124 },
    { name: 'Jun', revenue: 42000, leads: 156 },
  ];

  const dealStages = [
    { name: 'Won', value: deals.filter(d => d.stage === 'Won').reduce((s, d) => s + d.value, 0) },
    { name: 'Negotiation', value: deals.filter(d => d.stage === 'Negotiation').reduce((s, d) => s + d.value, 0) },
    { name: 'Proposal', value: deals.filter(d => d.stage === 'Proposal').reduce((s, d) => s + d.value, 0) },
    { name: 'Contacted', value: deals.filter(d => d.stage === 'Contacted').reduce((s, d) => s + d.value, 0) },
  ];

  const COLORS = ['#10b981', '#6366f1', '#f59e0b', '#ef4444'];

  const handleAddContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContact.name || !newContact.email) return;

    onAddContact({
      id: `CST-${Math.floor(Math.random() * 900) + 100}`,
      name: newContact.name,
      email: newContact.email,
      phone: newContact.phone || '+1 (555) 123-4567',
      location: newContact.location || 'San Francisco, USA',
      spent: 0,
      ordersCount: 0,
      status: newContact.status,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=60'
    });

    setNewContact({
      name: '',
      email: '',
      phone: '',
      location: '',
      company: '',
      status: 'Active'
    });

    onViewChange('eco-admin-customers');
  };

  switch (view) {
    case 'crm-analytics':
      return (
        <div className="space-y-6 mt-4">
          {/* Top Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white p-5 border border-slate-200 rounded-2xl shadow-sm">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Pipeline</span>
              <p className="text-xl font-black text-slate-900 mt-1">
                ${deals.reduce((acc, d) => acc + d.value, 0).toLocaleString()}
              </p>
              <span className="text-[10px] text-emerald-600 font-bold mt-1 flex items-center gap-0.5">
                <ArrowUpRight className="w-3 h-3" /> +14.2% from last cycle
              </span>
            </div>
            <div className="bg-white p-5 border border-slate-200 rounded-2xl shadow-sm">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Deals</span>
              <p className="text-xl font-black text-slate-900 mt-1">{deals.length}</p>
              <span className="text-[10px] text-slate-400 mt-1 block">Across 5 company accounts</span>
            </div>
            <div className="bg-white p-5 border border-slate-200 rounded-2xl shadow-sm">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Won Deals Value</span>
              <p className="text-xl font-black text-slate-900 mt-1">
                ${deals.filter((d) => d.stage === 'Won').reduce((acc, d) => acc + d.value, 0).toLocaleString()}
              </p>
              <span className="text-[10px] text-indigo-600 font-semibold mt-1 block">100% Win Ratio verified</span>
            </div>
            <div className="bg-white p-5 border border-slate-200 rounded-2xl shadow-sm">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Leads Database</span>
              <p className="text-xl font-black text-slate-900 mt-1">{customers.length}</p>
              <span className="text-[10px] text-emerald-600 font-bold mt-1 block">90% Engagement score</span>
            </div>
          </div>

          {/* Charts Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white p-6 border border-slate-200 rounded-2xl shadow-sm">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-widest mb-4">Pipeline Revenue Forecast</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={revenueTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                    <YAxis stroke="#94a3b8" fontSize={11} />
                    <Tooltip />
                    <Line type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2.5} activeDot={{ r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white p-6 border border-slate-200 rounded-2xl shadow-sm">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-widest mb-4">Pipeline Stage Split</h3>
              <div className="h-64 flex flex-col items-center justify-center">
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie data={dealStages} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                      {dealStages.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="grid grid-cols-2 gap-2 text-[10px] font-medium text-slate-500 w-full mt-2">
                  {dealStages.map((stage, i) => (
                    <div key={stage.name} className="flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                      <span className="truncate">{stage.name} (${stage.value.toLocaleString()})</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'crm-deals':
      return (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm mt-4 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">CRM Deal Pipeline</h2>
              <p className="text-xs text-slate-500">Review probability conversions, lead dates, and weighted values</p>
            </div>
            <button
              onClick={() => onViewChange('crm-add-contact')}
              className="px-4 py-2 text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg flex items-center gap-2 animate-fade-in"
            >
              <Plus className="w-4 h-4" /> Add Lead Contact
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-[11px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-100">
                  <th className="py-3 px-6">Deal Reference</th>
                  <th className="py-3 px-6">Client Company</th>
                  <th className="py-3 px-6">Weighted Value</th>
                  <th className="py-3 px-6">Probability Stage</th>
                  <th className="py-3 px-6">Target Close Date</th>
                  <th className="py-3 px-6 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
                {deals.map((d) => (
                  <tr key={d.id} className="hover:bg-slate-50/50">
                    <td className="py-4 px-6">
                      <p className="font-semibold text-slate-900">{d.title}</p>
                      <p className="text-[10px] text-slate-400 font-mono">{d.id}</p>
                    </td>
                    <td className="py-4 px-6 text-slate-500 font-medium">{d.company}</td>
                    <td className="py-4 px-6 font-semibold text-indigo-600">${d.value.toLocaleString()}</td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full">
                          {d.stage}
                        </span>
                        <span className="text-xs text-slate-400">({d.probability}%)</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 font-mono text-xs text-slate-500">{d.closingDate}</td>
                    <td className="py-4 px-6 text-right">
                      <button
                        onClick={() => {
                          setSelectedDeal(d);
                          onViewChange('crm-deal-details');
                        }}
                        className="text-xs font-semibold text-indigo-600 hover:underline"
                      >
                        Audit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );

    case 'crm-deal-details':
      return (
        <div className="max-w-3xl mx-auto bg-white border border-slate-200 rounded-2xl p-8 mt-4 shadow-sm space-y-6">
          <div className="flex justify-between items-start border-b border-slate-100 pb-5">
            <div>
              <span className="px-2.5 py-1 text-[10px] font-bold uppercase rounded-full bg-amber-50 text-amber-700 border border-amber-100">
                Pipeline Deal Audit
              </span>
              <h2 className="text-xl font-bold text-slate-900 mt-2">{selectedDeal.title}</h2>
              <p className="text-xs text-slate-400 font-mono mt-1">Lead Client: {selectedDeal.company} • Est: ${selectedDeal.value.toLocaleString()}</p>
            </div>
            <div className="bg-indigo-50 p-3 rounded-xl text-center">
              <span className="block text-[10px] font-bold text-indigo-400 uppercase">Conversion Probability</span>
              <span className="text-lg font-black text-indigo-700">{selectedDeal.probability}%</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 text-xs">
            <div className="bg-slate-50 p-4 rounded-xl">
              <span className="text-[10px] text-slate-400 font-bold uppercase">Contract Stage</span>
              <p className="text-sm font-bold text-slate-800 mt-1">{selectedDeal.stage}</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl">
              <span className="text-[10px] text-slate-400 font-bold uppercase">Closing Target</span>
              <p className="text-sm font-bold text-slate-800 mt-1 font-mono">{selectedDeal.closingDate}</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl">
              <span className="text-[10px] text-slate-400 font-bold uppercase">Weighted Value</span>
              <p className="text-sm font-bold text-indigo-700 mt-1">${(selectedDeal.value * (selectedDeal.probability / 100)).toLocaleString()}</p>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Stakeholder Progress Milestones</h4>
            <div className="border border-slate-100 rounded-xl divide-y divide-slate-50 text-xs">
              <div className="p-3.5 flex justify-between items-center bg-emerald-50/20">
                <span className="font-semibold text-slate-800">1. Client Contact Verification</span>
                <span className="text-[10px] font-bold text-emerald-600 uppercase bg-emerald-50 px-2 py-0.5 rounded">PASSED</span>
              </div>
              <div className="p-3.5 flex justify-between items-center bg-emerald-50/20">
                <span className="font-semibold text-slate-800">2. RFP Response Published</span>
                <span className="text-[10px] font-bold text-emerald-600 uppercase bg-emerald-50 px-2 py-0.5 rounded">PASSED</span>
              </div>
              <div className="p-3.5 flex justify-between items-center">
                <span className="font-semibold text-slate-800">3. Legal Redlines Approval</span>
                <span className="text-[10px] font-bold text-amber-600 uppercase bg-amber-50 px-2 py-0.5 rounded">PENDING</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'crm-leads':
      return (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm mt-4 overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <h2 className="text-lg font-bold text-slate-900">CRM Prospects (Leads)</h2>
            <p className="text-xs text-slate-500">Interactive prospects checklist matching standard customer categories</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-[11px] font-bold text-slate-500 uppercase border-b border-slate-100">
                  <th className="py-3 px-6">Prospect Name</th>
                  <th className="py-3 px-6">Designation Location</th>
                  <th className="py-3 px-6">LTV Velocity</th>
                  <th className="py-3 px-6">Status</th>
                  <th className="py-3 px-6 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {customers.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50/50">
                    <td className="py-4 px-6 flex items-center gap-3">
                      <img src={c.avatar} className="w-8 h-8 rounded-full object-cover" alt="" />
                      <div>
                        <p className="font-semibold text-slate-900">{c.name}</p>
                        <p className="text-[10px] text-slate-400 font-mono">{c.email}</p>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-slate-500 text-xs">{c.location}</td>
                    <td className="py-4 px-6 font-mono font-medium text-slate-800">{c.ordersCount} interactions</td>
                    <td className="py-4 px-6">
                      <span className="px-2 py-0.5 text-[10px] font-semibold bg-indigo-50 text-indigo-700 rounded-full">
                        Prospect
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <button
                        onClick={() => {
                          setSelectedLead(c);
                          onViewChange('crm-lead-details');
                        }}
                        className="text-xs font-semibold text-indigo-600 hover:underline"
                      >
                        Inspect
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );

    case 'crm-lead-details':
      return (
        <div className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 mt-4 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
          <div className="text-center md:border-r md:border-slate-100 pr-2">
            <img src={selectedLead.avatar} className="w-16 h-16 rounded-full object-cover mx-auto" alt="" />
            <h3 className="text-sm font-bold text-slate-900 mt-2">{selectedLead.name}</h3>
            <span className="inline-block mt-1 px-2 py-0.5 text-[9px] uppercase font-bold bg-indigo-50 text-indigo-700 rounded">
              Cold Lead Stage
            </span>
          </div>
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2">Prospect Intel</h4>
            <div className="space-y-2">
              <p><span className="font-bold text-slate-500">Contact Point:</span> {selectedLead.phone}</p>
              <p><span className="font-bold text-slate-500">Corporate Location:</span> {selectedLead.location}</p>
              <p><span className="font-bold text-slate-500">Estimated budget:</span> $15,000</p>
            </div>
          </div>
        </div>
      );

    case 'crm-reports':
      return (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mt-4">
          <div className="border-b border-slate-100 pb-3 mb-6">
            <h2 className="text-lg font-bold text-slate-900">CRM Analytical Reports</h2>
            <p className="text-xs text-slate-500">Export audited pipelines and monthly client progression metrics</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between text-xs">
              <div>
                <p className="font-bold text-slate-800">Q2 Conversions Audit Log</p>
                <p className="text-[10px] text-slate-400 mt-0.5">Updated: Yesterday • PDF format</p>
              </div>
              <button
                onClick={() => onViewChange('crm-report-details')}
                className="text-xs font-semibold text-indigo-600 hover:underline"
              >
                Inspect Report
              </button>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between text-xs">
              <div>
                <p className="font-bold text-slate-800">Sales Velocity Projection Report</p>
                <p className="text-[10px] text-slate-400 mt-0.5">Updated: June 15 • Excel sheets format</p>
              </div>
              <button
                onClick={() => onViewChange('crm-report-details')}
                className="text-xs font-semibold text-indigo-600 hover:underline"
              >
                Inspect Report
              </button>
            </div>
          </div>
        </div>
      );

    case 'crm-report-details':
      return (
        <div className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 mt-4 shadow-sm text-xs space-y-4">
          <div className="border-b border-slate-100 pb-3">
            <span className="text-[9px] font-bold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-2 py-0.5 rounded">
              Report Audit details
            </span>
            <h3 className="text-md font-bold text-slate-900 mt-2">Sales Velocity Projections</h3>
          </div>
          <p className="text-slate-600 leading-relaxed">
            This document outlines the cumulative sales velocity multipliers across the Phoenix storefront, identifying standard leads, win probabilities, and active deal conversions.
          </p>
          <div className="bg-slate-50 p-4 rounded-xl font-mono text-[10px] text-slate-600 space-y-1">
            <p>• Weighted Won Pipeline: $12,000</p>
            <p>• Outstanding Negotiation Value: $70,000</p>
            <p>• Conversion confidence metric: 84%</p>
          </div>
        </div>
      );

    case 'crm-add-contact':
      return (
        <div className="max-w-xl mx-auto bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mt-4">
          <div className="border-b border-slate-100 pb-4 mb-6">
            <h2 className="text-md font-bold text-slate-900 font-sans">Add Lead Contact</h2>
            <p className="text-xs text-slate-400 font-medium">Verify credentials prior to publishing to CRM daemon</p>
          </div>
          <form onSubmit={handleAddContactSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Full Name</label>
              <input
                type="text"
                required
                placeholder="Marcus Aurelius"
                value={newContact.name}
                onChange={(e) => setNewContact({ ...newContact, name: e.target.value })}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Corporate Email</label>
              <input
                type="email"
                required
                placeholder="marcus@philosophy.it"
                value={newContact.email}
                onChange={(e) => setNewContact({ ...newContact, email: e.target.value })}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Phone</label>
                <input
                  type="text"
                  placeholder="+39 06 12345"
                  value={newContact.phone}
                  onChange={(e) => setNewContact({ ...newContact, phone: e.target.value })}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Corporate Location</label>
                <input
                  type="text"
                  placeholder="Rome, Italy"
                  value={newContact.location}
                  onChange={(e) => setNewContact({ ...newContact, location: e.target.value })}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800"
                />
              </div>
            </div>

            <button
              type="submit"
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold text-xs mt-4"
            >
              Verify & Add Contact
            </button>
          </form>
        </div>
      );

    default:
      return null;
  }
}
