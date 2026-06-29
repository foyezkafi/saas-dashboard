import React, { useState, useMemo } from 'react';
import {
  Plane,
  Hotel,
  TrendingUp,
  TrendingDown,
  Percent,
  Calendar,
  CloudRain,
  MapPin,
  Search,
  Plus,
  Compass,
  ArrowRight,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  DollarSign,
  Globe,
  Check,
  AlertTriangle,
  Info,
  Clock,
  Navigation,
  Wind,
  Sun,
  CloudLightning,
  Sparkles,
  Link,
  Sliders,
  Maximize2,
  X,
  CheckCircle
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

// --- INITIAL MOCK DATA ---

// Financial Activities: Yearly Balance
const yearlyBalanceData = [
  { month: 'Jan', Hotel: 4200, Profit: 2100, Revenue: 6800, Expenses: 3200 },
  { month: 'Feb', Hotel: 4500, Profit: 2300, Revenue: 7200, Expenses: 3400 },
  { month: 'Mar', Hotel: 5100, Profit: 2800, Revenue: 8100, Expenses: 3700 },
  { month: 'Apr', Hotel: 4900, Profit: 2600, Revenue: 7800, Expenses: 3600 },
  { month: 'May', Hotel: 5800, Profit: 3500, Revenue: 9500, Expenses: 4100 },
  { month: 'Jun', Hotel: 6400, Profit: 4100, Revenue: 11200, Expenses: 4800 },
  { month: 'Jul', Hotel: 7100, Profit: 4800, Revenue: 12500, Expenses: 5300 },
  { month: 'Aug', Hotel: 6900, Profit: 4500, Revenue: 12100, Expenses: 5100 },
  { month: 'Sep', Hotel: 5900, Profit: 3600, Revenue: 9900, Expenses: 4300 },
  { month: 'Oct', Hotel: 5300, Profit: 3000, Revenue: 8700, Expenses: 3800 },
  { month: 'Nov', Hotel: 4800, Profit: 2500, Revenue: 7900, Expenses: 3500 },
  { month: 'Dec', Hotel: 5500, Profit: 3200, Revenue: 9100, Expenses: 3900 },
];

// Country Visitors
const countryVisitors = [
  { country: 'India', flag: '🇮🇳', users: 92896, pct: 41.6, change: 15.21, status: 'Active' },
  { country: 'China', flag: '🇨🇳', users: 50496, pct: 32.8, change: 5.21, status: 'Normal' },
  { country: 'USA', flag: '🇺🇸', users: 45679, pct: 24.3, change: 22.12, status: 'Booming' },
];

// Holidays for Holidays Panel
const initialHolidays = [
  { date: 'Jul 04', name: 'Independence Day', type: 'Public', location: 'USA' },
  { date: 'Jul 14', name: 'Bastille Day', type: 'National', location: 'France' },
  { date: 'Aug 15', name: 'Independence Day', type: 'Gazetted', location: 'India' },
  { date: 'Sep 07', name: 'Labor Day', type: 'Federal', location: 'North America' },
];

// Flights status table
const initialFlights = [
  {
    no: '#24349',
    vendor: 'Phoenix Firelines',
    weather: 'Stormy',
    temp: '15°C',
    weatherType: 'storm',
    route: { from: 'LAX', to: 'YVR' },
    status: 'Delayed',
    time: '08:26 PM',
    day: 'Sunday, Nov 06, 2022',
    progressText: '180 km, 00h:15m ago',
    etaText: '955 km, in 01h:25m',
    progressPct: 15
  },
  {
    no: '#23421',
    vendor: 'Qatar Airways',
    weather: 'Sunny',
    temp: '28°C',
    weatherType: 'sunny',
    route: { from: 'EBJ', to: 'CDG' },
    status: 'On Time',
    time: '07:23 PM',
    day: 'Monday, Nov 05, 2022',
    progressText: '600 km, 02h:15m ago',
    etaText: '1,200 km, in 02h:25m',
    progressPct: 33
  },
  {
    no: '#23132',
    vendor: 'Japan Airlines',
    weather: 'Windy',
    temp: '22°C',
    weatherType: 'wind',
    route: { from: 'GOT', to: 'BCN' },
    status: 'Departure',
    time: '07:23 PM',
    day: 'Monday, Nov 05, 2022',
    progressText: '500 km, 00h:56m ago',
    etaText: '3,455 km, in 03h:25m',
    progressPct: 12
  },
  {
    no: '#22267',
    vendor: 'Emirates',
    weather: 'Heavy rain',
    temp: '5°C',
    weatherType: 'rain',
    route: { from: 'DIA', to: 'OSL' },
    status: 'Cancelled',
    time: '07:23 PM',
    day: 'Monday, Nov 05, 2022',
    progressText: '00 km, 00h:00m ago',
    etaText: '00 km, in 00h:00m',
    progressPct: 0
  },
  {
    no: '#21908',
    vendor: 'Singapore Air',
    weather: 'Cloudy',
    temp: '18°C',
    weatherType: 'cloudy',
    route: { from: 'SIN', to: 'LHR' },
    status: 'On Time',
    time: '11:45 AM',
    day: 'Tuesday, Nov 06, 2022',
    progressText: '2,400 km, 04h:20m ago',
    etaText: '6,200 km, in 07h:10m',
    progressPct: 28
  }
];

// Live Tracking list
const liveTrackingRoutes = [
  { id: 1, flight: 'EK204 (AK98)', from: 'RIG', to: 'LAX', active: true },
  { id: 2, flight: 'SQ321 (SG41)', from: 'SIN', to: 'NRT', active: false },
  { id: 3, flight: 'LH430 (DL12)', from: 'FRA', to: 'ORD', active: false },
  { id: 4, flight: 'JL006 (JP09)', from: 'HND', to: 'JFK', active: false },
  { id: 5, flight: 'BA227 (UK88)', from: 'LHR', to: 'ATL', active: false },
];

export default function HomeTravelView() {
  // --- STATES ---
  const [flights, setFlights] = useState(initialFlights);
  const [selectedFlightTrack, setSelectedFlightTrack] = useState({
    no: 'FF-SCA001',
    model: 'Appa 707-RTX',
    velocity: '450 km/h',
    airline: 'YIP YIP',
    callsign: 'Skybison1',
    eta: '12 hrs 57 mins',
    progress: 45
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [bookingType, setBookingType] = useState<'HOTEL' | 'FLIGHTS'>('FLIGHTS');
  
  // Modals / Interactivity
  const [showNewPackageModal, setShowNewPackageModal] = useState(false);
  const [showBookNowModal, setShowBookNowModal] = useState(false);
  const [showIntegrationsModal, setShowIntegrationsModal] = useState(false);

  // New package state form
  const [packageName, setPackageName] = useState('');
  const [packagePrice, setPackagePrice] = useState('');
  const [packageType, setPackageType] = useState('Flight (Package)');

  // Dynamic Metrics states
  const [totalValue, setTotalValue] = useState(2345.00);
  const [bookedCount, setBookedCount] = useState(1432);
  const [commission, setCommission] = useState(3339.00);
  const [canceledCount, setCanceledCount] = useState(120.00);
  const [rainChance, setRainChance] = useState(95);

  // Live flight tracking list
  const [selectedTrackingId, setSelectedTrackingId] = useState(1);

  // Add standard new booking
  const handleBookNow = (e: React.FormEvent) => {
    e.preventDefault();
    setTotalValue(prev => prev + 450);
    setBookedCount(prev => prev + 1);
    setCommission(prev => prev + 45);
    setShowBookNowModal(false);
  };

  // Add package submission
  const handleCreatePackage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!packageName.trim()) return;
    setTotalValue(prev => prev + (Number(packagePrice) || 0));
    setBookedCount(prev => prev + 1);
    setShowNewPackageModal(false);
    setPackageName('');
    setPackagePrice('');
  };

  // Filter flights based on search query
  const filteredFlights = useMemo(() => {
    return flights.filter(f =>
      f.no.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.vendor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.route.from.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.route.to.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [flights, searchQuery]);

  // Handle tracking item click
  const handleTrackItemClick = (route: typeof liveTrackingRoutes[0]) => {
    setSelectedTrackingId(route.id);
    // Dynamically change mock details
    const models = ['Appa 707-RTX', 'Boeing 787 Dreamliner', 'Airbus A350-1000', 'Falcon 900LX', 'Bombardier CRJ-900'];
    const velocities = ['450 km/h', '890 km/h', '910 km/h', '750 km/h', '820 km/h'];
    const airlines = ['YIP YIP', 'Phoenix Air', 'Qatar Airways', 'Emirates', 'Japan Airlines'];
    const callsigns = ['Skybison1', 'Phoenix99', 'Qatar41', 'Emirate77', 'Japan303'];
    const etas = ['12 hrs 57 mins', '04 hrs 12 mins', '08 hrs 35 mins', '02 hrs 15 mins', '10 hrs 05 mins'];
    const progresses = [45, 72, 23, 89, 58];

    setSelectedFlightTrack({
      no: `FF-SCA00${route.id}`,
      model: models[route.id - 1] || 'Boeing 777X',
      velocity: velocities[route.id - 1] || '880 km/h',
      airline: airlines[route.id - 1] || 'Starflight',
      callsign: callsigns[route.id - 1] || 'SF-928',
      eta: etas[route.id - 1] || '06 hrs 15 mins',
      progress: progresses[route.id - 1] || 50
    });
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12 text-slate-800">
      
      {/* 1. Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold tracking-tight text-slate-900">Travel Agency Dashboard</h1>
          <p className="text-xs text-slate-500 font-medium">Manage flights, package configurations, and gross profit targets</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowNewPackageModal(true)}
            className="px-3.5 py-1.5 border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold rounded-lg text-xs flex items-center gap-1.5 transition-all focus:outline-none"
          >
            <Plus className="w-3.5 h-3.5 text-slate-400" />
            <span>New Package</span>
          </button>
          <button
            onClick={() => setShowBookNowModal(true)}
            className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg text-xs flex items-center gap-1.5 transition-all shadow-sm focus:outline-none"
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Book Now</span>
          </button>
        </div>
      </div>

      {/* 2. Top Metrics Widgets (4 Row grid) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Value */}
        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm hover:shadow transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Total Value</span>
            <span className="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <DollarSign className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-2">
            <h3 className="text-2xl font-black text-slate-900 leading-none">
              ${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </h3>
            <div className="flex items-center gap-1 mt-1.5">
              <span className="text-emerald-500 text-[10.5px] font-bold flex items-center leading-none">
                <TrendingUp className="w-3 h-3 mr-0.5" /> 23.35%
              </span>
              <span className="text-[10px] text-slate-400 font-medium leading-none">From last month</span>
            </div>
          </div>
        </div>

        {/* Booked Flights */}
        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm hover:shadow transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Booked Flights</span>
            <span className="w-7 h-7 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center">
              <Plane className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-2">
            <h3 className="text-2xl font-black text-slate-900 leading-none">
              {bookedCount.toLocaleString()}
            </h3>
            <div className="flex items-center gap-1 mt-1.5">
              <span className="text-emerald-500 text-[10.5px] font-bold flex items-center leading-none">
                <TrendingUp className="w-3 h-3 mr-0.5" /> 3.98%
              </span>
              <span className="text-[10px] text-slate-400 font-medium leading-none">From last month</span>
            </div>
          </div>
        </div>

        {/* Commission */}
        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm hover:shadow transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Commission</span>
            <span className="w-7 h-7 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center">
              <Percent className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-2">
            <h3 className="text-2xl font-black text-slate-900 leading-none">
              ${commission.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </h3>
            <div className="flex items-center gap-1 mt-1.5">
              <span className="text-emerald-500 text-[10.5px] font-bold flex items-center leading-none">
                <TrendingUp className="w-3 h-3 mr-0.5" /> 12.21%
              </span>
              <span className="text-[10px] text-slate-400 font-medium leading-none">From last month</span>
            </div>
          </div>
        </div>

        {/* Canceled Booking */}
        <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm hover:shadow transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Canceled Booking</span>
            <span className="w-7 h-7 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
              <CloudRain className="w-4 h-4" />
            </span>
          </div>
          <div className="mt-2">
            <h3 className="text-2xl font-black text-slate-900 leading-none">
              {canceledCount.toFixed(2)}
            </h3>
            <div className="flex items-center gap-1 mt-1.5">
              <span className="text-rose-500 text-[10.5px] font-bold flex items-center leading-none">
                <TrendingDown className="w-3 h-3 mr-0.5" /> 5.76%
              </span>
              <span className="text-[10px] text-slate-400 font-medium leading-none">From last month</span>
            </div>
          </div>
        </div>
      </div>

      {/* Rain Chance Notification Banner */}
      <div className="bg-amber-50 border border-amber-200/80 rounded-2xl p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center flex-shrink-0 animate-pulse">
            <CloudRain className="w-4.5 h-4.5" />
          </div>
          <div>
            <h4 className="text-xs font-black text-slate-900">High Precipitation Warning</h4>
            <p className="text-[11px] text-slate-600 font-medium mt-0.5">
              Overall <span className="font-bold text-amber-700">Rain Chances are at {rainChance}%</span> for coastal destination hubs. Expect delayed airport taxiing times.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setRainChance(prev => Math.max(0, prev - 5))}
            className="px-2.5 py-1 text-[10px] font-bold bg-white border border-amber-200 text-slate-700 rounded-md hover:bg-slate-50 transition-colors"
          >
            Slightly clear
          </button>
        </div>
      </div>

      {/* 3. Grid Row: Financial Activities Chart & Visitors across Countries */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Financial Activities Widget */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
          <div className="border-b border-slate-100 pb-3.5 mb-4 flex flex-col sm:flex-row justify-between sm:items-center gap-2">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block font-mono">Financial activities</span>
              <h3 className="text-sm font-black text-slate-900 mt-0.5">Yearly Balance trends</h3>
            </div>
            
            {/* Custom chart legends */}
            <div className="flex flex-wrap gap-3.5 text-[11px] font-bold text-slate-500">
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-indigo-500" /> Hotel</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Profit</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-sky-500" /> Revenue</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-rose-400" /> Expenses</span>
            </div>
          </div>

          {/* Recharts Area / Line Chart Combo for Financial Activities */}
          <div className="h-64 w-full -ml-4 pr-1">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={yearlyBalanceData}>
                <defs>
                  <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={9} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={9} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ fontSize: '11px', borderRadius: '12px', border: '1px solid #e2e8f0' }} />
                
                <Area type="monotone" dataKey="Revenue" stroke="#0ea5e9" strokeWidth={2} fillOpacity={1} fill="url(#colorRevenue)" />
                <Area type="monotone" dataKey="Profit" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorProfit)" />
                <Line type="monotone" dataKey="Hotel" stroke="#6366f1" strokeWidth={1.5} dot={false} strokeDasharray="3 3" />
                <Line type="monotone" dataKey="Expenses" stroke="#fb7185" strokeWidth={1.5} dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Visitors Card */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
          <div>
            <div className="border-b border-slate-100 pb-3 mb-4">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block font-mono">Visitors</span>
              <h3 className="text-sm font-black text-slate-900 mt-0.5">Users across countries</h3>
            </div>

            {/* User Speedometer Indicator */}
            <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl mb-4 text-center">
              <span className="block text-2xl font-black text-indigo-600 font-mono tracking-tight animate-pulse">171</span>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider font-extrabold">User per second</span>
            </div>

            {/* Country Listing */}
            <div className="space-y-3">
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider grid grid-cols-12 pb-1 border-b border-slate-50">
                <span className="col-span-5">COUNTRY NAME</span>
                <span className="col-span-4 text-center">USERS</span>
                <span className="col-span-3 text-right">STATUS</span>
              </div>

              {countryVisitors.map((v) => (
                <div key={v.country} className="grid grid-cols-12 items-center text-xs py-1 hover:bg-slate-50/50 rounded-lg transition-colors">
                  <div className="col-span-5 flex items-center gap-2 font-bold text-slate-800">
                    <span className="text-base leading-none">{v.flag}</span>
                    <span>{v.country}</span>
                  </div>
                  <div className="col-span-4 text-center">
                    <p className="font-bold text-slate-900">{v.users.toLocaleString()}</p>
                    <p className="text-[9px] text-slate-400 font-semibold">({v.pct}%)</p>
                  </div>
                  <div className="col-span-3 text-right">
                    <span className={`inline-flex px-1.5 py-0.5 text-[8.5px] uppercase font-extrabold rounded ${
                      v.status === 'Booming' ? 'bg-emerald-50 text-emerald-600' :
                      v.status === 'Active' ? 'bg-indigo-50 text-indigo-600' :
                      'bg-slate-100 text-slate-500'
                    }`}>
                      {v.change}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-slate-50 pt-3 flex justify-between items-center text-xs">
            <span className="text-[10.5px] text-slate-400 font-semibold font-mono">1 to 3 Items of 3</span>
            <button className="text-indigo-600 hover:underline font-bold text-[11px] flex items-center gap-0.5">
              View all <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>

      {/* 4. Grid Row: Holidays list & Phoenix Integrations Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Holidays next month */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
          <div>
            <div className="border-b border-slate-100 pb-3.5 mb-4 flex justify-between items-center">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block font-mono">Holidays</span>
                <h3 className="text-sm font-black text-slate-900 mt-0.5">Holidays next month</h3>
              </div>
              <button className="px-2.5 py-1 border border-slate-200 hover:bg-slate-50 rounded-lg text-[10px] font-extrabold uppercase text-slate-600 shadow-sm flex items-center gap-1.5 focus:outline-none">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <span>Calender</span>
              </button>
            </div>

            <div className="space-y-3.5">
              {initialHolidays.map((holiday) => (
                <div key={holiday.name} className="flex items-start justify-between gap-3 p-2.5 hover:bg-slate-50 rounded-xl border border-slate-100/60 transition-colors text-xs">
                  <div className="flex gap-2.5">
                    <span className="px-2 py-1.5 bg-rose-50 text-rose-600 font-mono font-black text-center rounded-lg leading-tight flex-shrink-0 h-10 w-11 flex flex-col justify-center">
                      {holiday.date}
                    </span>
                    <div>
                      <h4 className="font-bold text-slate-800 leading-tight">{holiday.name}</h4>
                      <p className="text-[10px] text-slate-400 font-semibold mt-0.5">{holiday.type} • {holiday.location}</p>
                    </div>
                  </div>
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400/70" />
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-slate-50 pt-3.5 text-[10.5px] text-slate-400 font-semibold italic text-center">
            Synchronized with global hospitality database
          </div>
        </div>

        {/* Phoenix Integrations Widget */}
        <div className="lg:col-span-7 bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-950 text-white border border-slate-900 rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden shadow-lg shadow-indigo-950/20">
          {/* Decorative ambient background rings */}
          <div className="absolute -right-16 -top-16 w-48 h-48 rounded-full border border-indigo-500/10 pointer-events-none" />
          <div className="absolute -right-24 -top-24 w-64 h-64 rounded-full border border-indigo-400/5 pointer-events-none" />

          <div className="space-y-5">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 text-[9px] uppercase tracking-widest font-extrabold bg-indigo-500/25 border border-indigo-500/30 text-indigo-200 rounded-md">
                Phoenix integrations
              </span>
              <Sparkles className="w-4 h-4 text-amber-400 animate-bounce-slow" />
            </div>

            <div>
              <h4 className="text-base md:text-lg font-black tracking-tight text-white leading-tight">
                Phoenix improves efficiency instantly and effortlessly
              </h4>
              <p className="text-xs text-indigo-200/80 leading-relaxed mt-2.5">
                by allowing easy & simple connection to other popular programs like Google Analytics, Stripe Payments, Slack, and Salesforce CRM modules.
              </p>
            </div>
          </div>

          <div className="pt-6 border-t border-indigo-800/40 mt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-center -space-x-1.5">
              <span className="w-7 h-7 rounded-full bg-slate-800 border-2 border-indigo-900 flex items-center justify-center text-xs">🚀</span>
              <span className="w-7 h-7 rounded-full bg-slate-800 border-2 border-indigo-900 flex items-center justify-center text-xs">📬</span>
              <span className="w-7 h-7 rounded-full bg-slate-800 border-2 border-indigo-900 flex items-center justify-center text-xs">💬</span>
              <span className="w-7 h-7 rounded-full bg-slate-800 border-2 border-indigo-900 flex items-center justify-center text-xs">📊</span>
              <span className="text-[10px] font-bold text-indigo-300 ml-2 font-mono">+12 more</span>
            </div>
            
            <button
              onClick={() => setShowIntegrationsModal(true)}
              className="px-4 py-2 bg-indigo-500 hover:bg-indigo-400 text-white rounded-lg text-xs font-bold transition-all shadow-md shadow-indigo-500/20 flex items-center gap-1.5 focus:outline-none"
            >
              <span>Connect Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>

      {/* 5. Gross Profit Detailed Grid */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
        <div className="border-b border-slate-100 pb-3 mb-4 flex flex-col sm:flex-row justify-between sm:items-center gap-2">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block font-mono">Gross Profit</span>
            <h3 className="text-sm font-black text-slate-900 mt-0.5">Annual income according to the board</h3>
          </div>
          <span className="px-2.5 py-1 bg-slate-50 border border-slate-100 rounded-full text-[10px] font-mono font-bold text-slate-500">
            Last Fiscal Year
          </span>
        </div>

        {/* Detailed Breakdown Rows */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Flight */}
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100/80 space-y-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Flight</span>
            <h4 className="text-base font-black text-slate-900">$162,791,400</h4>
            <div className="flex items-center gap-1">
              <span className="text-emerald-500 text-[10.5px] font-bold flex items-center">
                <TrendingUp className="w-3 h-3 mr-0.5" /> 15.50%
              </span>
              <span className="text-[9px] text-slate-400">Increase</span>
            </div>
          </div>

          {/* Flight (Package) */}
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100/80 space-y-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Flight (Package)</span>
            <h4 className="text-base font-black text-slate-900">$135,659,500</h4>
            <div className="flex items-center gap-1">
              <span className="text-emerald-500 text-[10.5px] font-bold flex items-center">
                <TrendingUp className="w-3 h-3 mr-0.5" /> 11.09%
              </span>
              <span className="text-[9px] text-slate-400">Increase</span>
            </div>
          </div>

          {/* Hotel */}
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100/80 space-y-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Hotel</span>
            <h4 className="text-base font-black text-slate-900">$271,319,000</h4>
            <div className="flex items-center gap-1">
              <span className="text-emerald-500 text-[10.5px] font-bold flex items-center">
                <TrendingUp className="w-3 h-3 mr-0.5" /> 29.98%
              </span>
              <span className="text-[9px] text-slate-400">Increase</span>
            </div>
          </div>

          {/* Hotel (Package) */}
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100/80 space-y-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Hotel (Package)</span>
            <h4 className="text-base font-black text-slate-900">$162,791,400</h4>
            <div className="flex items-center gap-1">
              <span className="text-emerald-500 text-[10.5px] font-bold flex items-center">
                <TrendingUp className="w-3 h-3 mr-0.5" /> 03.90%
              </span>
              <span className="text-[9px] text-slate-400">Increase</span>
            </div>
          </div>

        </div>
      </div>

      {/* 6. Main Grid Row: Bookings Flights Status & Live Tracking */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Bookings flights status table */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col justify-between">
          <div>
            <div className="p-5 border-b border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-50/40">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block font-mono">Bookings</span>
                <h3 className="text-sm font-black text-slate-900 mt-0.5">Completed and canceled bookings</h3>
              </div>
              
              {/* Hotel / Flights Switch tabs */}
              <div className="flex bg-slate-100 p-0.5 rounded-lg text-[10px] font-extrabold uppercase">
                <button
                  onClick={() => setBookingType('HOTEL')}
                  className={`px-3.5 py-1.5 rounded-md transition-all flex items-center gap-1 ${bookingType === 'HOTEL' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
                >
                  <Hotel className="w-3 h-3" /> Hotel
                </button>
                <button
                  onClick={() => setBookingType('FLIGHTS')}
                  className={`px-3.5 py-1.5 rounded-md transition-all flex items-center gap-1 ${bookingType === 'FLIGHTS' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
                >
                  <Plane className="w-3 h-3" /> Flights
                </button>
              </div>
            </div>

            {/* Sub Filter bar */}
            <div className="px-5 py-3 border-b border-slate-100/80 bg-slate-50/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              <div className="relative w-full sm:max-w-xs">
                <Search className="absolute top-1/2 left-3 w-3.5 h-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search by Flight no."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-8 pr-3.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-900 placeholder-slate-400 focus:outline-none"
                />
              </div>
              <span className="text-[10.5px] font-mono text-slate-400 font-bold">
                Showing {filteredFlights.length} of {flights.length} flights
              </span>
            </div>

            {/* Flight list */}
            {bookingType === 'FLIGHTS' ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50/60 font-black text-slate-400 uppercase border-b border-slate-100 tracking-wider">
                      <th className="py-3 px-5">FLIGHTS NO.</th>
                      <th className="py-3 px-5">VENDOR</th>
                      <th className="py-3 px-5">WEATHER</th>
                      <th className="py-3 px-5">ROUTE</th>
                      <th className="py-3 px-5">PROGRESS & DESTINATION</th>
                      <th className="py-3 px-5">STATUS</th>
                      <th className="py-3 px-5 text-right">TIME</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    {filteredFlights.map((flight) => (
                      <tr key={flight.no} className="hover:bg-slate-50/50">
                        <td className="py-3.5 px-5 font-bold text-slate-900 font-mono">
                          {flight.no}
                        </td>
                        <td className="py-3.5 px-5">
                          <p className="font-bold text-slate-800">{flight.vendor}</p>
                        </td>
                        <td className="py-3.5 px-5">
                          <div className="flex items-center gap-1.5">
                            {flight.weatherType === 'sunny' && <Sun className="w-3.5 h-3.5 text-amber-500" />}
                            {flight.weatherType === 'storm' && <CloudLightning className="w-3.5 h-3.5 text-slate-500" />}
                            {flight.weatherType === 'wind' && <Wind className="w-3.5 h-3.5 text-sky-400" />}
                            {flight.weatherType === 'rain' && <CloudRain className="w-3.5 h-3.5 text-indigo-400" />}
                            {flight.weatherType === 'cloudy' && <Compass className="w-3.5 h-3.5 text-slate-400" />}
                            <span className="text-[11px] font-bold text-slate-700">{flight.temp}</span>
                            <span className="text-[10px] text-slate-400">({flight.weather})</span>
                          </div>
                        </td>
                        <td className="py-3.5 px-5">
                          <div className="flex items-center gap-1">
                            <span className="px-1.5 py-0.5 bg-slate-100 rounded font-bold font-mono text-[10px]">{flight.route.from}</span>
                            <ArrowRight className="w-3 h-3 text-slate-300" />
                            <span className="px-1.5 py-0.5 bg-indigo-50 text-indigo-700 rounded font-bold font-mono text-[10px]">{flight.route.to}</span>
                          </div>
                        </td>
                        <td className="py-3.5 px-5">
                          <div className="max-w-[160px] space-y-1">
                            <div className="flex justify-between items-center text-[9px] text-slate-400 font-bold">
                              <span>{flight.progressText}</span>
                              <span>{flight.etaText}</span>
                            </div>
                            <div className="w-full bg-slate-100 h-1 rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full ${
                                  flight.status === 'Cancelled' ? 'bg-rose-400' :
                                  flight.status === 'Delayed' ? 'bg-amber-400' :
                                  'bg-emerald-500'
                                }`}
                                style={{ width: `${flight.progressPct}%` }}
                              />
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 px-5">
                          <span className={`inline-flex px-1.5 py-0.5 text-[9px] uppercase font-bold tracking-wider rounded-md ${
                            flight.status === 'On Time' ? 'bg-emerald-50 text-emerald-700' :
                            flight.status === 'Departure' ? 'bg-indigo-50 text-indigo-700' :
                            flight.status === 'Delayed' ? 'bg-amber-50 text-amber-700' :
                            'bg-rose-50 text-rose-700'
                          }`}>
                            {flight.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-5 text-right">
                          <p className="font-bold text-slate-900 font-mono">{flight.time}</p>
                          <p className="text-[9px] text-slate-400 font-medium">{flight.day}</p>
                        </td>
                      </tr>
                    ))}
                    {filteredFlights.length === 0 && (
                      <tr>
                        <td colSpan={7} className="py-12 text-center text-slate-400 italic">
                          No flight matched the flight number query.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="p-8 text-center">
                <Hotel className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                <h4 className="text-sm font-black text-slate-800">Hotel Bookings Module</h4>
                <p className="text-xs text-slate-400 max-w-xs mx-auto mt-1">
                  You are viewing the hotel category. Connect with Phoenix Integrations above to import real-time booking channels.
                </p>
                <button
                  onClick={() => setBookingType('FLIGHTS')}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-lg text-xs font-bold text-slate-700 mt-4 transition-colors"
                >
                  Return to Flights
                </button>
              </div>
            )}
          </div>

          {/* Table pagination */}
          <div className="p-4 bg-slate-50/50 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs">
            <span className="text-slate-400 font-mono font-medium">1 to 4 Items of 5</span>
            <div className="flex items-center gap-2">
              <button className="p-1 border border-slate-200 hover:bg-slate-50 rounded-lg text-slate-500 cursor-not-allowed" disabled>
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button className="px-3 py-1 bg-white border border-slate-200 rounded-lg font-bold text-indigo-600 shadow-sm text-[11px]">
                1
              </button>
              <button className="p-1 border border-slate-200 hover:bg-slate-50 rounded-lg text-slate-500 cursor-not-allowed" disabled>
                <ChevronRight className="w-4 h-4" />
              </button>
              <button className="text-indigo-600 hover:underline font-bold text-[11px] ml-2">
                View all
              </button>
            </div>
          </div>
        </div>

        {/* Live Tracking Column */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
          <div className="space-y-4">
            <div className="border-b border-slate-100 pb-3">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block font-mono">Live Tracking</span>
              <h3 className="text-sm font-black text-slate-900 mt-0.5">Active aviation corridors</h3>
            </div>

            {/* Selected flight telemetry specs */}
            <div className="p-4 bg-indigo-950 text-white rounded-xl space-y-3 relative overflow-hidden">
              <div className="absolute top-3 right-3">
                <Navigation className="w-4 h-4 text-indigo-300 animate-spin-slow" />
              </div>
              
              <div>
                <span className="text-[8px] uppercase tracking-wider font-bold text-indigo-300">Target Corridor</span>
                <div className="flex items-baseline gap-2">
                  <h4 className="text-base font-black text-white">{selectedFlightTrack.no}</h4>
                  <span className="text-[9px] font-mono text-indigo-200">({selectedFlightTrack.airline})</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-x-2 gap-y-2.5 text-[11px] font-medium border-t border-indigo-900/60 pt-3">
                <div>
                  <p className="text-indigo-300 text-[9px] font-semibold">Model</p>
                  <p className="font-bold text-white font-mono mt-0.5">{selectedFlightTrack.model}</p>
                </div>
                <div>
                  <p className="text-indigo-300 text-[9px] font-semibold">Velocity</p>
                  <p className="font-bold text-white font-mono mt-0.5">{selectedFlightTrack.velocity}</p>
                </div>
                <div>
                  <p className="text-indigo-300 text-[9px] font-semibold">Callsign</p>
                  <p className="font-bold text-white font-mono mt-0.5">{selectedFlightTrack.callsign}</p>
                </div>
                <div>
                  <p className="text-indigo-300 text-[9px] font-semibold">ETA</p>
                  <p className="font-bold text-indigo-200 font-mono mt-0.5">{selectedFlightTrack.eta}</p>
                </div>
              </div>

              {/* Graphical mini progress */}
              <div className="pt-2">
                <div className="flex justify-between items-center text-[9px] font-bold text-indigo-300 mb-1 font-mono">
                  <span>GRU</span>
                  <span>DESTINATION</span>
                </div>
                <div className="w-full bg-indigo-900 h-1.5 rounded-full overflow-hidden">
                  <div className="h-full bg-sky-400 rounded-full" style={{ width: `${selectedFlightTrack.progress}%` }} />
                </div>
              </div>
            </div>

            {/* Corridor List */}
            <div className="space-y-1.5 max-h-[220px] overflow-y-auto pr-1">
              {liveTrackingRoutes.map((route) => {
                const isActive = selectedTrackingId === route.id;
                return (
                  <button
                    key={route.id}
                    onClick={() => handleTrackItemClick(route)}
                    className={`w-full text-left p-2.5 rounded-xl border flex items-center justify-between text-xs transition-all outline-none focus:outline-none ${
                      isActive
                        ? 'bg-slate-900 text-white border-slate-900 shadow-sm font-bold'
                        : 'bg-white text-slate-700 border-slate-100 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${isActive ? 'bg-sky-400 animate-ping' : 'bg-slate-300'}`} />
                      <div className="min-w-0">
                        <p className="font-bold truncate leading-tight">{route.flight}</p>
                        <p className={`text-[9px] ${isActive ? 'text-indigo-200' : 'text-slate-400'} font-medium`}>Active airspace route</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 font-mono text-[10px] font-bold">
                      <span>{route.from}</span>
                      <ArrowRight className="w-3 h-3 text-slate-400" />
                      <span>{route.to}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-50 text-[10px] text-slate-400 font-medium font-mono text-center">
            GPS tracking active • 7 planes in sector
          </div>
        </div>

      </div>

      {/* --- NEW PACKAGE CONFIGURATION MODAL --- */}
      {showNewPackageModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-md overflow-hidden text-xs">
            <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <Plus className="w-3.5 h-3.5" />
                </span>
                <h3 className="text-sm font-black text-slate-900">Create Custom New Package</h3>
              </div>
              <button
                onClick={() => setShowNewPackageModal(false)}
                className="p-1 rounded-lg hover:bg-slate-200/60 text-slate-400 hover:text-slate-600 focus:outline-none"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <form onSubmit={handleCreatePackage} className="p-5 space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Package Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Hawaii All-Inclusive Paradise flight"
                  value={packageName}
                  onChange={(e) => setPackageName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold focus:outline-none focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Estimated Value ($)</label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 1500"
                    value={packagePrice}
                    onChange={(e) => setPackagePrice(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Category Type</label>
                  <select
                    value={packageType}
                    onChange={(e) => setPackageType(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold"
                  >
                    <option value="Flight (Package)">Flight (Package)</option>
                    <option value="Hotel (Package)">Hotel (Package)</option>
                    <option value="Custom Group Tour">Custom Group Tour</option>
                  </select>
                </div>
              </div>

              <div className="p-3 bg-indigo-50/50 rounded-xl border border-indigo-100/30 text-[11px] text-slate-600 leading-relaxed">
                Adding this custom package configuration automatically updates your **Total Value** metrics and logs a new pending booking reservation.
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowNewPackageModal(false)}
                  className="px-4 py-2 border border-slate-200 hover:bg-slate-50 rounded-lg font-bold text-slate-600 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold transition-all shadow-md shadow-indigo-600/10"
                >
                  Create Configuration
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- BOOK NOW ACTION MODAL --- */}
      {showBookNowModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-md overflow-hidden text-xs">
            <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <Compass className="w-3.5 h-3.5" />
                </span>
                <h3 className="text-sm font-black text-slate-900">Book Flight or Hotel</h3>
              </div>
              <button
                onClick={() => setShowBookNowModal(false)}
                className="p-1 rounded-lg hover:bg-slate-200/60 text-slate-400 hover:text-slate-600 focus:outline-none"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <form onSubmit={handleBookNow} className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Departure Corridor</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. LAX"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono uppercase font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Destination Corridor</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. CDG"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono uppercase font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Carrier Provider</label>
                  <select className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold">
                    <option>Qatar Airways</option>
                    <option>Japan Airlines</option>
                    <option>Emirates</option>
                    <option>Singapore Air</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Passanger class</label>
                  <select className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold">
                    <option>First Class (Package)</option>
                    <option>Business Lounge</option>
                    <option>Economy Standard</option>
                  </select>
                </div>
              </div>

              <div className="p-3 bg-emerald-50/50 rounded-xl border border-emerald-100/30 text-[11.5px] text-slate-600 leading-relaxed flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                <span>
                  By booking now, a fixed transaction worth <span className="font-bold text-slate-900">$450.00</span> will be added to the live financial activities target ledger.
                </span>
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowBookNowModal(false)}
                  className="px-4 py-2 border border-slate-200 hover:bg-slate-50 rounded-lg font-bold text-slate-600 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold transition-all shadow-md shadow-emerald-600/10"
                >
                  Confirm Booking Now
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- INTEGRATIONS CONNECTION MODAL --- */}
      {showIntegrationsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fade-in">
          <div className="bg-slate-900 text-white rounded-2xl border border-slate-800 shadow-2xl w-full max-w-md overflow-hidden text-xs">
            <div className="p-5 border-b border-indigo-950 flex justify-between items-center bg-slate-950/80">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-indigo-500/20 text-indigo-300 flex items-center justify-center">
                  <Link className="w-3.5 h-3.5" />
                </span>
                <h3 className="text-sm font-black text-white">Phoenix Integrations</h3>
              </div>
              <button
                onClick={() => setShowIntegrationsModal(false)}
                className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-slate-200 focus:outline-none"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <div className="p-5 space-y-4">
              <p className="text-slate-300 text-[11.5px] leading-relaxed">
                Connect external cloud systems directly with Phoenix Travel Agency core to sync flight departures, cancellations, and client invoices in real-time.
              </p>

              <div className="space-y-2.5">
                {/* Integration 1 */}
                <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="text-lg">📧</span>
                    <div>
                      <h4 className="font-bold text-white">Mailchimp Newsletters</h4>
                      <p className="text-[9.5px] text-slate-400">Marketing automation triggers</p>
                    </div>
                  </div>
                  <button className="px-2.5 py-1 bg-indigo-600 hover:bg-indigo-500 text-white rounded-md font-bold text-[10.5px]">
                    Connected
                  </button>
                </div>

                {/* Integration 2 */}
                <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="text-lg">💰</span>
                    <div>
                      <h4 className="font-bold text-white">Stripe Checkout Engine</h4>
                      <p className="text-[9.5px] text-slate-400">Merchant payout & commissions</p>
                    </div>
                  </div>
                  <button className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-md font-bold text-[10.5px]">
                    Active
                  </button>
                </div>

                {/* Integration 3 */}
                <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="text-lg">💬</span>
                    <div>
                      <h4 className="font-bold text-white">Slack Communication</h4>
                      <p className="text-[9.5px] text-slate-400">Instant delayed flight notifications</p>
                    </div>
                  </div>
                  <button className="px-2.5 py-1 bg-indigo-600 hover:bg-indigo-500 text-white rounded-md font-bold text-[10.5px]">
                    Connected
                  </button>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex justify-end gap-2">
                <button
                  onClick={() => setShowIntegrationsModal(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-bold"
                >
                  Close Panel
                </button>
              </div>
            </div>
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
