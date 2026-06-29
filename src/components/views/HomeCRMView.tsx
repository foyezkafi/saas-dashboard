import React, { useState, useMemo } from 'react';
import {
  PhoneCall,
  Calendar,
  Users,
  PieChart as PieIcon,
  ChevronRight,
  TrendingUp,
  TrendingDown,
  Search,
  Plus,
  DollarSign,
  Briefcase,
  Layers,
  ArrowUpRight,
  MousePointer,
  Filter,
  CheckCircle,
  Globe,
  Settings,
  X,
  Target,
  FileText
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

// --- INITIAL MOCK DATA ---

// Contacts Created Timeline
const contactsCreatedTimeline = [
  { name: 'Mar 1', count: 12, value: 400 },
  { name: 'Mar 5', count: 19, value: 650 },
  { name: 'Mar 10', count: 25, value: 900 },
  { name: 'Mar 15', count: 32, value: 1200 },
  { name: 'Mar 20', count: 22, value: 850 },
  { name: 'Mar 25', count: 45, value: 1600 },
  { name: 'Mar 30', count: 56, value: 2100 },
];

// New Contacts by Source
const initialSources = [
  { name: 'Online Store', value: 74, color: '#3b82f6' },
  { name: 'None', value: 65, color: '#94a3b8' },
  { name: 'Advertisement', value: 32, color: '#f59e0b' },
  { name: 'Seminar Partner', value: 25, color: '#10b981' },
  { name: 'Partner', value: 23, color: '#6366f1' },
];

const newContactsBySourceData = [
  { name: 'Organic', value: 80, color: '#10b981' },
  { name: 'Paid Search', value: 65, color: '#3b82f6' },
  { name: 'Direct', value: 40, color: '#6366f1' },
  { name: 'Social', value: 220, color: '#ec4899' },
  { name: 'Referrals', value: 120, color: '#f59e0b' },
  { name: 'Others', value: 35, color: '#94a3b8' },
];

// New Users & Leads trends
const newUsersLeadsData = [
  { name: 'Week 1', Users: 12, Leads: 15 },
  { name: 'Week 2', Users: 18, Leads: 22 },
  { name: 'Week 3', Users: 24, Leads: 28 },
  { name: 'Week 4', Users: 32, Leads: 35 },
  { name: 'Week 5', Users: 42, Leads: 45 },
];

// Ad Clicks Timeline
const adClicksData = [
  { date: 'Mar 1', clicks: 120, ctr: 2.1 },
  { date: 'Mar 5', clicks: 145, ctr: 2.4 },
  { date: 'Mar 10', clicks: 190, ctr: 2.8 },
  { date: 'Mar 15', clicks: 210, ctr: 3.1 },
  { date: 'Mar 20', clicks: 180, ctr: 2.7 },
  { date: 'Mar 25', clicks: 245, ctr: 3.5 },
  { date: 'Mar 30', clicks: 310, ctr: 4.2 },
];

// Deal Forecast Steps
const dealForecastSteps = [
  { name: 'Contact Sent', amount: '$21.0k', color: '#6366f1' },
  { name: 'Appointment', amount: '$3.4k', color: '#3b82f6' },
  { name: 'Qualified', amount: '$15.1k', color: '#10b981' },
  { name: 'Closed Won', amount: '$4.6k', color: '#f59e0b' },
];

// Deal Forecast by Owner
const initialForecastOwners = [
  { name: 'Carrie Anne', contact: 1000, appointment: 1256, qualified: 1200, closedWon: 1200, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=60' },
  { name: 'Milind Mikuja', contact: 558, appointment: 2531, qualified: 2200, closedWon: 2200, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=60' },
  { name: 'Stanley Drinkwater', contact: 1100, appointment: 100, qualified: 100, closedWon: 100, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=60' },
  { name: 'Josef Stravinsky', contact: 856, appointment: 326, qualified: 265, closedWon: 265, avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop&q=60' },
  { name: 'Roy Anderson', contact: 1200, appointment: 1452, qualified: 865, closedWon: 865, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=60' },
];

// Lead Conversion Funnel
const leadFunnelData = [
  { stage: 'Leads Generated', count: 1250, pct: '100%' },
  { stage: 'Contact Made', count: 840, pct: '67.2%' },
  { stage: 'Meeting Scheduled', count: 520, pct: '41.6%' },
  { stage: 'Proposal Presented', count: 310, pct: '24.8%' },
  { stage: 'Deals Closed', count: 180, pct: '14.4%' },
];

// Revenue Target Country-wise
const countryRevenueTarget = [
  { country: 'United States', code: 'US', target: 500000, achieved: 412000, color: '#3b82f6' },
  { country: 'United Kingdom', code: 'GB', target: 350000, achieved: 295000, color: '#6366f1' },
  { country: 'Germany', code: 'DE', target: 280000, achieved: 245000, color: '#10b981' },
  { country: 'Canada', code: 'CA', target: 200000, achieved: 168000, color: '#f59e0b' },
  { country: 'India', code: 'IN', target: 150000, achieved: 135000, color: '#ec4899' },
];

export default function HomeCRMView() {
  // --- STATES ---
  const [leadsCount, setLeadsCount] = useState(3);
  const [meetingsCount, setMeetingsCount] = useState(12);
  const [owners, setOwners] = useState(initialForecastOwners);
  const [leadSources, setLeadSources] = useState(initialSources);
  const [newOwnerName, setNewOwnerName] = useState('');
  const [newOwnerContact, setNewOwnerContact] = useState('');
  const [newOwnerAppointment, setNewOwnerAppointment] = useState('');
  const [newOwnerQualified, setNewOwnerQualified] = useState('');
  const [newOwnerClosedWon, setNewOwnerClosedWon] = useState('');
  const [showAddOwnerModal, setShowAddOwnerModal] = useState(false);
  const [ownerSearch, setOwnerSearch] = useState('');

  // --- ACTIONS ---
  const handleLogCall = () => {
    setLeadsCount(prev => prev + 1);
  };

  const handleLogMeeting = () => {
    setMeetingsCount(prev => prev + 1);
  };

  const handleAddOwner = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newOwnerName.trim()) return;

    const newOwner = {
      name: newOwnerName.trim(),
      contact: Number(newOwnerContact) || 0,
      appointment: Number(newOwnerAppointment) || 0,
      qualified: Number(newOwnerQualified) || 0,
      closedWon: Number(newOwnerClosedWon) || 0,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=60'
    };

    setOwners([...owners, newOwner]);
    setNewOwnerName('');
    setNewOwnerContact('');
    setNewOwnerAppointment('');
    setNewOwnerQualified('');
    setNewOwnerClosedWon('');
    setShowAddOwnerModal(false);
  };

  // --- CALCULATIONS FOR OWNER TABLE TOTALS ---
  const totals = useMemo(() => {
    return owners.reduce(
      (acc, curr) => {
        acc.contact += curr.contact;
        acc.appointment += curr.appointment;
        acc.qualified += curr.qualified;
        acc.closedWon += curr.closedWon;
        return acc;
      },
      { contact: 0, appointment: 0, qualified: 0, closedWon: 0 }
    );
  }, [owners]);

  // Filter owners
  const filteredOwners = useMemo(() => {
    return owners.filter(o => o.name.toLowerCase().includes(ownerSearch.toLowerCase()));
  }, [owners, ownerSearch]);

  return (
    <div className="space-y-6 animate-fade-in pb-12 text-slate-800">
      
      {/* 1. Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold tracking-tight text-slate-900">CRM Dashboard</h1>
          <p className="text-xs text-slate-500 font-medium">Check your business growth in one place</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="px-3.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 shadow-sm flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            <span>Mar 1 - 31, 2022</span>
          </div>
        </div>
      </div>

      {/* 2. Stat Widgets Row: Outgoing Call & Outgoing Meeting */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        
        {/* Outgoing Call Stat Box */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow transition-all relative overflow-hidden flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block font-mono">Outgoing call</span>
              <h3 className="text-2xl font-black text-slate-900">{leadsCount} Leads Today</h3>
              <div className="flex items-center gap-1 mt-1">
                <span className="text-emerald-500 text-xs font-bold flex items-center">
                  <TrendingUp className="w-3 h-3 mr-0.5" /> +24.5%
                </span>
                <span className="text-[10px] text-slate-400 font-semibold">Than Yesterday</span>
              </div>
            </div>
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <PhoneCall className="w-5 h-5" />
            </div>
          </div>
          
          <div className="pt-4 border-t border-slate-50 mt-4 flex justify-between items-center">
            <p className="text-[10px] text-slate-400 font-medium">Simulated call dialer core</p>
            <button
              onClick={handleLogCall}
              className="px-3 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 rounded-lg text-xs font-bold transition-all flex items-center gap-1"
            >
              <Plus className="w-3 h-3" /> Log Outgoing Call
            </button>
          </div>
        </div>

        {/* Outgoing Meeting Stat Box */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow transition-all relative overflow-hidden flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block font-mono">Outgoing meeting</span>
              <h3 className="text-2xl font-black text-slate-900">{meetingsCount} This Week</h3>
              <div className="flex items-center gap-1 mt-1">
                <span className="text-emerald-500 text-xs font-bold flex items-center">
                  <TrendingUp className="w-3 h-3 mr-0.5" /> +24.5%
                </span>
                <span className="text-[10px] text-slate-400 font-semibold">Than last week</span>
              </div>
            </div>
            <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
              <Calendar className="w-5 h-5" />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-50 mt-4 flex justify-between items-center">
            <p className="text-[10px] text-slate-400 font-medium">Synced with corporate calendar</p>
            <button
              onClick={handleLogMeeting}
              className="px-3 py-1 bg-sky-50 hover:bg-sky-100 text-sky-600 rounded-lg text-xs font-bold transition-all flex items-center gap-1"
            >
              <Plus className="w-3 h-3" /> Book Meeting
            </button>
          </div>
        </div>

      </div>

      {/* 3. Grid Row: Top 5 Lead Sources & New Contacts by Source */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Top 5 Lead Sources */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
          <div>
            <div className="border-b border-slate-100 pb-3 mb-4">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block font-mono">Top 5 Lead Sources</span>
              <h3 className="text-sm font-black text-slate-900 mt-0.5">Primary acquisition channels</h3>
            </div>

            <div className="space-y-3.5">
              {leadSources.map((source, index) => (
                <div key={source.name} className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-slate-700">
                      {index + 1}. {source.name}
                    </span>
                    <span className="font-mono text-slate-400 font-bold">({source.value})</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${(source.value / 80) * 100}%`,
                        backgroundColor: source.color
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-slate-50 pt-3.5 mt-5 flex justify-between items-center text-xs">
            <span className="text-[10.5px] text-slate-400 font-semibold">Updated 5m ago</span>
            <button className="text-indigo-600 hover:underline font-bold text-[11px]">
              Manage Sources
            </button>
          </div>
        </div>

        {/* Contacts Created Chart & New Contacts by Source */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
          <div>
            <div className="border-b border-slate-100 pb-3 mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block font-mono">Contacts Created</span>
                <h3 className="text-sm font-black text-slate-900 mt-0.5">Payment received across all channels</h3>
              </div>
              <span className="px-2.5 py-1 bg-slate-50 border border-slate-100 rounded-full text-[10px] font-mono font-bold text-slate-400">
                560 Total Contacts
              </span>
            </div>

            {/* Recharts Area Chart of Contacts Created */}
            <div className="h-56 w-full -ml-4 pr-1">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={contactsCreatedTimeline}>
                  <defs>
                    <linearGradient id="colorContacts" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={9} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={9} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ fontSize: '11px', borderRadius: '12px', border: '1px solid #e2e8f0' }} />
                  <Area type="monotone" dataKey="count" name="Contacts Created" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorContacts)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="flex justify-between items-center pt-3 border-t border-slate-50 mt-2">
            <span className="text-[10.5px] text-slate-400 font-semibold">Active real-time telemetry</span>
            <span className="text-[11px] font-bold text-slate-500">View History</span>
          </div>
        </div>

      </div>

      {/* 4. Grid Row: New Contacts by Source (Breakdown) & New Users & Leads */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* New Contacts by Source Donut */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
          <div className="border-b border-slate-100 pb-3 mb-4">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block font-mono">New Contacts by Source</span>
            <h3 className="text-sm font-black text-slate-900 mt-0.5">Payment received across all channels</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            {/* Pie representation */}
            <div className="md:col-span-5 h-40 relative flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={newContactsBySourceData}
                    innerRadius={50}
                    outerRadius={68}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {newContactsBySourceData.map((entry, idx) => (
                      <Cell key={`cell-${idx}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${value} Leads`, 'Acquired']} />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute text-center">
                <span className="block text-xl font-black text-slate-900 leading-none">560</span>
                <span className="text-[8px] text-slate-400 uppercase font-bold tracking-wider">Contacts</span>
              </div>
            </div>

            {/* List breakdown */}
            <div className="md:col-span-7 grid grid-cols-2 gap-3 text-xs">
              {newContactsBySourceData.map((src) => (
                <div key={src.name} className="flex items-center gap-1.5 p-1.5 bg-slate-50/50 rounded-lg border border-slate-100/60">
                  <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: src.color }} />
                  <div className="min-w-0">
                    <p className="font-semibold text-slate-700 text-[11px] truncate">{src.name}</p>
                    <p className="text-[10px] font-bold font-mono text-slate-900">{src.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* New Users & Leads */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
          <div>
            <div className="border-b border-slate-100 pb-3 mb-4 flex justify-between items-start">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block font-mono">New Users & Leads</span>
                <h3 className="text-sm font-black text-slate-900 mt-0.5">Payment received across all channels</h3>
              </div>
              <div className="text-right">
                <div className="inline-flex gap-3 text-xs text-slate-500">
                  <span className="flex items-center gap-1"><span className="w-2 h-2 bg-indigo-500 rounded-full" /> Users</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 bg-emerald-500 rounded-full" /> Leads</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4 text-xs">
              <div className="p-3.5 bg-indigo-50/40 border border-indigo-100/50 rounded-xl">
                <p className="text-slate-500 font-medium">New Users</p>
                <div className="flex items-baseline gap-1.5 mt-0.5">
                  <span className="text-xl font-black text-slate-900">42</span>
                  <span className="text-emerald-500 text-[10px] font-bold font-mono">+24.5%</span>
                </div>
              </div>
              <div className="p-3.5 bg-emerald-50/40 border border-emerald-100/50 rounded-xl">
                <p className="text-slate-500 font-medium">New Leads</p>
                <div className="flex items-baseline gap-1.5 mt-0.5">
                  <span className="text-xl font-black text-slate-900">45</span>
                  <span className="text-emerald-500 text-[10px] font-bold font-mono">+30.5%</span>
                </div>
              </div>
            </div>

            {/* Recharts Side-by-Side Bar Chart */}
            <div className="h-44 w-full -ml-4 pr-1">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={newUsersLeadsData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={9} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={9} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ fontSize: '11px', borderRadius: '12px' }} />
                  <Bar dataKey="Users" fill="#6366f1" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Leads" fill="#10b981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

      </div>

      {/* 5. Grid Row: Ad Clicks & Deal Forecast */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Ad Clicks */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
          <div className="border-b border-slate-100 pb-3 mb-4 flex justify-between items-center">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block font-mono">Ad Clicks</span>
              <h3 className="text-sm font-black text-slate-900 mt-0.5">Check effectiveness of your ads</h3>
            </div>
            <span className="px-2 py-0.5 bg-slate-50 text-slate-400 border border-slate-100 rounded-full text-[9px] font-bold font-mono">
              Mar 1 - 31, 2022
            </span>
          </div>

          {/* Ad click chart */}
          <div className="h-48 w-full -ml-4 pr-1">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={adClicksData}>
                <defs>
                  <linearGradient id="colorClicks" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ec4899" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#ec4899" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="date" stroke="#94a3b8" fontSize={9} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={9} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ fontSize: '11px', borderRadius: '12px' }} />
                <Area type="monotone" dataKey="clicks" name="Clicks Count" stroke="#ec4899" strokeWidth={2} fillOpacity={1} fill="url(#colorClicks)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Deal Forecast */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
          <div>
            <div className="border-b border-slate-100 pb-3 mb-4 flex justify-between items-center">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block font-mono">Deal Forecast- $90,303</span>
                <h3 className="text-sm font-black text-slate-900 mt-0.5">Show what you offer here</h3>
              </div>
              <span className="px-2 py-0.5 bg-slate-50 text-slate-400 border border-slate-100 rounded-full text-[9px] font-bold font-mono">
                Mar 1 - 31, 2022
              </span>
            </div>

            {/* Deal forecasts stage bars */}
            <div className="space-y-4 py-2">
              <div className="grid grid-cols-4 gap-2 text-center text-xs">
                {dealForecastSteps.map((step) => (
                  <div key={step.name} className="p-3 bg-slate-50 border border-slate-100 rounded-xl space-y-1">
                    <span className="text-[9px] font-extrabold uppercase text-slate-400 block tracking-tight truncate">
                      {step.name}
                    </span>
                    <span className="text-md font-black text-slate-900" style={{ color: step.color }}>
                      {step.amount}
                    </span>
                  </div>
                ))}
              </div>

              {/* Progress representation bar */}
              <div className="w-full bg-slate-100 h-3.5 rounded-full flex overflow-hidden">
                <div className="bg-indigo-500 h-full" style={{ width: '45%' }} />
                <div className="bg-blue-500 h-full" style={{ width: '25%' }} />
                <div className="bg-emerald-500 h-full" style={{ width: '20%' }} />
                <div className="bg-amber-500 h-full" style={{ width: '10%' }} />
              </div>
              <div className="flex justify-between text-[10px] text-slate-400 font-semibold font-mono">
                <span>Contact Sent (45%)</span>
                <span>Closed Won (10%)</span>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-50 text-[11px] text-slate-400 flex justify-between items-center font-medium">
            <span>Probability rate adjusted via CRM system</span>
            <span className="text-indigo-600 font-bold hover:underline">Recalculate</span>
          </div>
        </div>

      </div>

      {/* 6. Deal Forecast by Owner Table */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-slate-50/50">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block font-mono">Deal Forecast by Owner</span>
            <h3 className="text-sm font-black text-slate-900 mt-0.5">Individual performance matrices</h3>
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:flex-initial">
              <Search className="absolute top-1/2 left-3 w-3.5 h-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search owners..."
                value={ownerSearch}
                onChange={(e) => setOwnerSearch(e.target.value)}
                className="pl-8 pr-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-900 placeholder-slate-400 focus:outline-none"
              />
            </div>
            <button
              onClick={() => setShowAddOwnerModal(true)}
              className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold flex items-center gap-1 transition-all"
            >
              <Plus className="w-3.5 h-3.5" /> Add Owner
            </button>
          </div>
        </div>

        {/* Responsive Owner Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50/60 font-black text-slate-400 uppercase border-b border-slate-100 tracking-wider">
                <th className="py-3.5 px-5">Contact</th>
                <th className="py-3.5 px-5">Appointment</th>
                <th className="py-3.5 px-5">Qualified</th>
                <th className="py-3.5 px-5">Closed Won</th>
                <th className="py-3.5 px-5 text-right">Contact Sent</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredOwners.map((owner, idx) => (
                <tr key={idx} className="hover:bg-slate-50/50">
                  <td className="py-4 px-5">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={owner.avatar}
                        className="w-7 h-7 rounded-full object-cover ring-2 ring-white"
                        alt="Owner"
                      />
                      <span className="font-bold text-slate-800">{owner.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-5 font-mono text-slate-600">{owner.contact}</td>
                  <td className="py-4 px-5 font-mono text-slate-600">${owner.appointment}</td>
                  <td className="py-4 px-5 font-mono text-emerald-600 font-bold">${owner.qualified}</td>
                  <td className="py-4 px-5 font-mono text-slate-900 font-bold text-right">${owner.closedWon}</td>
                </tr>
              ))}

              {/* Total Row */}
              <tr className="bg-slate-50/40 font-black border-t border-slate-200">
                <td className="py-4 px-5 text-slate-900 font-bold">Total</td>
                <td className="py-4 px-5 font-mono text-slate-900 font-extrabold">{totals.contact.toLocaleString()}</td>
                <td className="py-4 px-5 font-mono text-slate-900 font-extrabold">${totals.appointment.toLocaleString()}</td>
                <td className="py-4 px-5 font-mono text-indigo-600 font-extrabold">${totals.qualified.toLocaleString()}</td>
                <td className="py-4 px-5 font-mono text-emerald-600 font-extrabold text-right">${totals.closedWon.toLocaleString()}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* 7. Grid Row: Lead Conversion Funnel & Revenue Target */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Lead Conversion Funnel */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
          <div className="border-b border-slate-100 pb-3 mb-4">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block font-mono">Lead Conversion</span>
            <h3 className="text-sm font-black text-slate-900 mt-0.5">Stages of deals & conversion</h3>
          </div>

          <div className="space-y-3.5">
            {leadFunnelData.map((item, idx) => (
              <div key={item.stage} className="flex items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex justify-between text-xs mb-1 font-semibold text-slate-700">
                    <span>{item.stage}</span>
                    <span className="font-mono text-slate-500">{item.count} deals</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-indigo-500 rounded-full"
                      style={{ width: item.pct }}
                    />
                  </div>
                </div>
                <div className="w-14 text-right">
                  <span className="text-xs font-black text-indigo-600 font-mono">
                    {item.pct}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Revenue Target Country-wise */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
          <div>
            <div className="border-b border-slate-100 pb-3 mb-4">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block font-mono">Revenue Target</span>
              <h3 className="text-sm font-black text-slate-900 mt-0.5">Country-wise target fulfilment</h3>
            </div>

            <div className="space-y-3.5">
              {countryRevenueTarget.map((c) => {
                const percentage = Math.round((c.achieved / c.target) * 100);
                return (
                  <div key={c.country} className="space-y-1">
                    <div className="flex justify-between items-center text-xs font-semibold">
                      <div className="flex items-center gap-1.5">
                        <Globe className="w-3.5 h-3.5 text-slate-400" />
                        <span className="text-slate-700">{c.country}</span>
                      </div>
                      <span className="font-mono text-slate-400">
                        ${(c.achieved / 1000).toFixed(0)}k / ${(c.target / 1000).toFixed(0)}k <span className="font-bold text-slate-900 ml-1">({percentage}%)</span>
                      </span>
                    </div>
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${percentage}%`,
                          backgroundColor: c.color
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-50 text-[10px] text-slate-400 font-medium font-mono text-right mt-4">
            Global target: $1.48M (84% achieved)
          </div>
        </div>

      </div>

      {/* Add Owner Modal */}
      {showAddOwnerModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-md overflow-hidden text-xs">
            <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h3 className="text-sm font-black text-slate-900">Add Deal Forecast Owner</h3>
              <button
                onClick={() => setShowAddOwnerModal(false)}
                className="p-1 rounded-lg hover:bg-slate-200/60 text-slate-400 hover:text-slate-600 focus:outline-none"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <form onSubmit={handleAddOwner} className="p-5 space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Owner Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Carrie Anne"
                  value={newOwnerName}
                  onChange={(e) => setNewOwnerName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Contact count</label>
                  <input
                    type="number"
                    placeholder="e.g. 1000"
                    value={newOwnerContact}
                    onChange={(e) => setNewOwnerContact(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Appointment ($)</label>
                  <input
                    type="number"
                    placeholder="e.g. 1256"
                    value={newOwnerAppointment}
                    onChange={(e) => setNewOwnerAppointment(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Qualified ($)</label>
                  <input
                    type="number"
                    placeholder="e.g. 1200"
                    value={newOwnerQualified}
                    onChange={(e) => setNewOwnerQualified(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Closed Won ($)</label>
                  <input
                    type="number"
                    placeholder="e.g. 1200"
                    value={newOwnerClosedWon}
                    onChange={(e) => setNewOwnerClosedWon(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddOwnerModal(false)}
                  className="px-4 py-2 border border-slate-200 hover:bg-slate-50 rounded-lg font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold"
                >
                  Save Owner
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Beautiful Page Footer */}
      <footer className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-3 text-[11px] text-slate-400 font-medium">
        <div>
          <span>Thank you for creating with </span>
          <span className="font-bold text-slate-500">Phoenix Tailwind</span>
          <span className="text-slate-300 font-mono mx-1.5">|</span>
          <span>2026 © ThemeWagon</span>
        </div>
        <div className="font-mono text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-0.5 rounded border border-slate-100">
          v1.1.0
        </div>
      </footer>

    </div>
  );
}
