import React, { useState, useMemo } from 'react';
import {
  TrendingUp,
  TrendingDown,
  Search,
  Plus,
  X,
  ChevronLeft,
  ChevronRight,
  TrendingUp as GainIcon,
  TrendingDown as LossIcon,
  DollarSign,
  Activity,
  Globe,
  Info,
  Calendar,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  Award,
  BookOpen
} from 'lucide-react';
import {
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend
} from 'recharts';

// --- STOCKS DATA ---
function StockLogo({ symbol, isSelected, className = "w-6 h-6" }: { symbol: string; isSelected: boolean; className?: string }) {
  const normSymbol = symbol.toUpperCase().trim();
  
  if (normSymbol === 'AAPL') {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 22 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.1 22C7.79 22.05 6.8 20.68 5.96 19.48C4.25 17 2.94 12.45 4.7 9.39C5.57 7.87 7.13 6.91 8.82 6.88C10.1 6.86 11.32 7.75 12.11 7.75C12.89 7.75 14.37 6.68 15.92 6.84C16.57 6.87 18.39 7.1 19.56 8.82C19.47 8.88 17.39 10.1 17.41 12.63C17.44 15.65 20.06 16.66 20.1 16.67C20.08 16.74 19.67 18.11 18.71 19.5M15.97 4.17C16.63 3.37 17.07 2.28 16.95 1C16 1.04 14.9 1.6 14.24 2.38C13.68 3.04 13.19 4.14 13.34 5.39C14.39 5.47 15.4 4.88 15.97 4.17Z" />
      </svg>
    );
  }

  if (normSymbol === 'TSLA') {
    return (
      <svg className={`${className} ${isSelected ? 'text-white' : 'text-red-600'}`} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.0003 3.0137C11.9566 3.0137 11.913 3.0131 11.8693 3.0125C7.4566 2.9463 3.9935 1.8152 2.2152 1.0664C1.9056 0.9363 1.6247 1.2356 1.8286 1.4947C3.178 3.2078 6.0028 5.7628 11.6661 6.2736C11.8322 6.2886 11.9161 6.5161 11.751 6.5911C9.697 7.5211 6.3664 9.4792 4.5428 12.923C4.4109 13.1718 4.6465 13.4355 4.9084 13.315C7.4528 12.1469 10.3661 11.7131 11.7761 11.7013C11.921 11.7001 12.0003 11.8682 12.0003 11.8682C12.0003 11.8682 12.0797 11.7001 12.2246 11.7013C13.6346 11.7131 16.5479 12.1469 19.0923 13.315C19.3542 13.4355 19.5898 13.1718 19.4579 12.923C17.6343 9.4792 14.3037 7.5211 12.2497 6.5911C12.0846 6.5161 12.1685 6.2886 12.3346 6.2736C17.9979 5.7628 20.8227 3.2078 22.1721 1.4947C22.376 1.2356 22.0951 0.9363 21.7855 1.0664C20.0072 1.8152 16.544 2.9463 12.1313 3.0125C12.0877 3.0131 12.0441 3.0137 12.0003 3.0137ZM12.0003 13.22C11.821 13.22 11.6661 13.35 11.6661 13.52V22.48C11.6661 22.65 11.821 22.78 12.0003 22.78C12.1797 22.78 12.3346 22.65 12.3346 22.48V13.52C12.3346 13.35 12.1797 13.22 12.0003 13.22Z"/>
      </svg>
    );
  }

  if (normSymbol === 'NVDA') {
    return (
      <svg className={`${className} ${isSelected ? 'text-white' : 'text-emerald-500'}`} viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.96 2C6.46 2 2 6.46 2 11.96s4.46 9.96 9.96 9.96c2.46 0 4.7-.88 6.44-2.35l-1.3-1.3c-1.38 1.1-3.14 1.76-5.14 1.76-4.14 0-7.5-3.36-7.5-7.5s3.36-7.5 7.5-7.5c2.45 0 4.62 1.18 6 3H14.16c-1.12-1.24-2.74-2-4.54-2-3.31 0-6 2.69-6 6s2.69 6 6 6c1.55 0 2.96-.59 4.02-1.55l1.45 1.45c-1.44 1.34-3.37 2.1-5.47 2.1-2.21 0-4.22-.89-5.69-2.31l1.41-1.41c1.07.92 2.47 1.47 4 1.47 2.21 0 4-1.79 4-4s-1.79-4-4-4c-.75 0-1.45.21-2.05.57l-1.4-1.4C10.16 8.32 11.02 8 11.96 8c3.31 0 6 2.69 6 6 0 1.66-.67 3.16-1.76 4.24l1.32 1.32C19.26 17.75 20 15.11 20 12.2c0-5.64-4.56-10.2-10.04-10.2z"/>
      </svg>
    );
  }

  if (normSymbol === 'GOOG' || normSymbol === 'ALPHABET') {
    return (
      <svg className={className} viewBox="0 0 24 24">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z" fill="#FBBC05"/>
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.85c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
      </svg>
    );
  }

  if (normSymbol === 'MSFT') {
    return (
      <svg className={className} viewBox="0 0 23 23">
        <rect x="1" y="1" width="10" height="10" fill="#F25022"/>
        <rect x="12" y="1" width="10" height="10" fill="#7FBA00"/>
        <rect x="1" y="12" width="10" height="10" fill="#00A1F1"/>
        <rect x="12" y="12" width="10" height="10" fill="#FFB900"/>
      </svg>
    );
  }

  if (normSymbol === 'AMD') {
    return (
      <svg className={`${className} ${isSelected ? 'text-white' : 'text-slate-900'}`} viewBox="0 0 24 24" fill="currentColor">
        <path d="M22 2H10v4h8v8h4V2zM14 10H2v12h12V10zm-2 10H4v-8h8v8z"/>
      </svg>
    );
  }

  if (normSymbol === 'INTEL') {
    return (
      <svg className={`${className} ${isSelected ? 'text-white' : 'text-sky-600'}`} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9v-5h2v5zm0-6H9V8h2v2zm4 6h-2v-3c0-.55-.45-1-1-1s-1 .45-1 1v3H9v-5h2v.5c.3-.3.7-.5 1.2-.5 1.1 0 1.8.9 1.8 2v3z"/>
      </svg>
    );
  }

  return (
    <span className={`font-extrabold font-mono text-[11px] select-none tracking-tighter uppercase ${isSelected ? 'text-white' : 'text-slate-800'}`}>
      {normSymbol.slice(0, 2)}
    </span>
  );
}

const initialStocksList = [
  { symbol: 'AAPL', name: 'Apple Inc', price: 225.77, change: 4.08, pct: 1.84, logo: '' },
  { symbol: 'TSLA', name: 'Tesla Inc', price: 240.83, change: -1.47, pct: -0.60, logo: '⚡' },
  { symbol: 'NVDA', name: 'NVIDIA corp', price: 132.89, change: 5.17, pct: 4.05, logo: '🟢' },
  { symbol: 'GOOG', name: 'Alphabet Inc', price: 165.70, change: 1.31, pct: 0.80, logo: 'G' },
  { symbol: 'AMD', name: 'AMD Inc.', price: 172.80, change: 1.83, pct: 1.07, logo: '🔴' },
  { symbol: 'MSFT', name: 'Microsoft corp', price: 414.71, change: 5.17, pct: 1.26, logo: '❖' },
  { symbol: 'INTEL', name: 'Intel corp', price: 23.32, change: 0.94, pct: 4.20, logo: 'Intel' },
];

// Major Index Data
const initialIndices = [
  { name: 'VIX', price: '$24.28', change: '-9.99%', positive: false },
  { name: 'DAX', price: '$22,676.41', change: '+1.56%', positive: true },
  { name: 'S&P 500', price: '$5,751.13', change: '+0.97%', positive: true },
  { name: 'Dow 30', price: '$42,080.37', change: '-0.5%', positive: false },
  { name: 'Nasdaq', price: '$42,080.37', change: '+1.45%', positive: true },
  { name: 'FTSE 100', price: '$8,190.61', change: '-1.36%', positive: false },
  { name: 'Crude Oil', price: '$6,705.13', change: '-0.64%', positive: false },
  { name: 'Russell', price: '$2,275.88', change: '+9.09%', positive: true },
];

// Top Gainers Pages Data
const gainersPagesData: { [key: number]: typeof initialGainersPage1 } = {
  1: [
    { symbol: 'CHSN', name: 'Chanson International Holding', price: 14.81, change: 387.17 },
    { symbol: 'BENF', name: 'Beneficient', price: 1.89, change: 58.82 },
    { symbol: 'FORD', name: 'Forward Industries', price: 5.38, change: 52.41 },
    { symbol: 'ATGL', name: 'Alpha Technology Group', price: 7.20, change: 36.11 },
    { symbol: 'TIGR', name: 'UP Fintech Holding', price: 12.39, change: 34.82 },
    { symbol: 'UXIN', name: 'Uxin Limited', price: 7.35, change: 33.88 },
    { symbol: 'BANL', name: 'CBL International', price: 1.35, change: 29.81 },
  ],
  2: [
    { symbol: 'KOSS', name: 'Koss Corp', price: 9.45, change: 25.12 },
    { symbol: 'VHAI', name: 'Vocodia Joint Venture', price: 0.12, change: 22.40 },
    { symbol: 'AEYE', name: 'AudioEye Inc', price: 18.22, change: 18.54 },
    { symbol: 'MARA', name: 'Marathon Digital', price: 21.40, change: 16.30 },
    { symbol: 'RIOT', name: 'Riot Platforms', price: 11.25, change: 14.90 },
    { symbol: 'HOLO', name: 'MicroCloud Hologram', price: 1.88, change: 12.11 },
    { symbol: 'SERV', name: 'Serve Robotics', price: 8.50, change: 11.45 },
  ],
  3: [
    { symbol: 'NNE', name: 'Nano Nuclear Energy', price: 14.20, change: 10.95 },
    { symbol: 'LUNR', name: 'Intuitive Machines', price: 6.45, change: 9.80 },
    { symbol: 'OKLO', name: 'Oklo Inc', price: 11.12, change: 8.75 },
    { symbol: 'SMR', name: 'NuScale Power', price: 15.60, change: 7.90 },
    { symbol: 'RDDT', name: 'Reddit Inc', price: 72.40, change: 7.15 },
    { symbol: 'PLTR', name: 'Palantir Technologies', price: 42.10, change: 6.80 },
    { symbol: 'ASTS', name: 'AST SpaceMobile', price: 28.50, change: 5.92 },
  ]
};

const initialGainersPage1 = [
  { symbol: 'CHSN', name: 'Chanson International Holding', price: 14.81, change: 387.17 },
  { symbol: 'BENF', name: 'Beneficient', price: 1.89, change: 58.82 },
  { symbol: 'FORD', name: 'Forward Industries', price: 5.38, change: 52.41 },
  { symbol: 'ATGL', name: 'Alpha Technology Group', price: 7.20, change: 36.11 },
  { symbol: 'TIGR', name: 'UP Fintech Holding', price: 12.39, change: 34.82 },
  { symbol: 'UXIN', name: 'Uxin Limited', price: 7.35, change: 33.88 },
  { symbol: 'BANL', name: 'CBL International', price: 1.35, change: 29.81 },
];

// Top Losers Pages Data
const losersPagesData: { [key: number]: typeof initialLosersPage1 } = {
  1: [
    { symbol: 'DUO', name: 'Fangdd Network Group', price: 2.53, change: -32.89 },
    { symbol: 'XIN', name: 'Xinyuan Real Estate', price: 4.17, change: -27.23 },
    { symbol: 'UPXI', name: 'Upexi', price: 2.34, change: -26.88 },
    { symbol: 'SPAI', name: 'Safe Pro Group', price: 1.93, change: -25.19 },
    { symbol: 'SAVE', name: 'Spirit Airlines', price: 1.69, change: -24.55 },
    { symbol: 'LASE', name: 'Laser Photonics', price: 7.06, change: -23.09 },
    { symbol: 'IBO', name: 'Impact BioMedical', price: 1.27, change: -23.02 },
  ],
  2: [
    { symbol: 'GME', name: 'GameStop Corp', price: 22.10, change: -15.42 },
    { symbol: 'AMC', name: 'AMC Entertainment', price: 4.12, change: -12.90 },
    { symbol: 'DJT', name: 'Trump Media & Tech Group', price: 27.50, change: -11.15 },
    { symbol: 'NVAX', name: 'Novavax Inc', price: 12.40, change: -10.05 },
    { symbol: 'BABA', name: 'Alibaba Group Holding', price: 92.30, change: -8.80 },
    { symbol: 'NIO', name: 'NIO Inc', price: 4.85, change: -7.95 },
    { symbol: 'COIN', name: 'Coinbase Global', price: 185.20, change: -7.10 },
  ],
  3: [
    { symbol: 'WOLF', name: 'Wolfspeed Inc', price: 11.45, change: -6.80 },
    { symbol: 'JD', name: 'JD.com Inc', price: 34.20, change: -6.12 },
    { symbol: 'PDD', name: 'PDD Holdings', price: 112.50, change: -5.90 },
    { symbol: 'LCID', name: 'Lucid Group', price: 2.92, change: -5.45 },
    { symbol: 'CHWY', name: 'Chewy Inc', price: 24.10, change: -4.80 },
    { symbol: 'RUN', name: 'Sunrun Inc', price: 13.50, change: -4.25 },
    { symbol: 'BYND', name: 'Beyond Meat', price: 6.12, change: -3.90 },
  ]
};

const initialLosersPage1 = [
  { symbol: 'DUO', name: 'Fangdd Network Group', price: 2.53, change: -32.89 },
  { symbol: 'XIN', name: 'Xinyuan Real Estate', price: 4.17, change: -27.23 },
  { symbol: 'UPXI', name: 'Upexi', price: 2.34, change: -26.88 },
  { symbol: 'SPAI', name: 'Safe Pro Group', price: 1.93, change: -25.19 },
  { symbol: 'SAVE', name: 'Spirit Airlines', price: 1.69, change: -24.55 },
  { symbol: 'LASE', name: 'Laser Photonics', price: 7.06, change: -23.09 },
  { symbol: 'IBO', name: 'Impact BioMedical', price: 1.27, change: -23.02 },
];

// Option chain mock data for selected stock
const optionChainDataAAPL = [
  { expiry: 'Jul 10, 2026', strike: 220, callBid: 6.80, callAsk: 7.10, putBid: 1.25, putAsk: 1.35, vol: '12.4k' },
  { expiry: 'Jul 10, 2026', strike: 222.5, callBid: 4.55, callAsk: 4.75, putBid: 1.95, putAsk: 2.10, vol: '15.1k' },
  { expiry: 'Jul 10, 2026', strike: 225, callBid: 2.85, callAsk: 2.95, putBid: 3.10, putAsk: 3.25, vol: '32.5k' },
  { expiry: 'Jul 10, 2026', strike: 227.5, callBid: 1.45, callAsk: 1.55, putBid: 4.90, putAsk: 5.10, vol: '19.8k' },
  { expiry: 'Jul 10, 2026', strike: 230, callBid: 0.65, callAsk: 0.72, putBid: 7.20, putAsk: 7.50, vol: '14.0k' },
];

// Helper to generate mock chart data based on selected range and stock price
function generateChartData(stockSymbol: string, price: number, range: string) {
  const points = range === '1D' ? 24 : range === '5D' ? 5 : range === '3M' ? 12 : range === '6M' ? 24 : 30;
  const data = [];
  let currentPrice = price * 0.95; // start slightly lower

  for (let i = 0; i < points; i++) {
    // Generate a semi-realistic random walk with upward/downward bias depending on the symbol
    const changePct = (Math.random() - 0.45) * 0.02; // slight upward bias
    currentPrice = currentPrice * (1 + changePct);
    
    let name = '';
    if (range === '1D') {
      name = `${i}:00`;
    } else if (range === '5D') {
      name = `Day ${i + 1}`;
    } else if (range === '3M') {
      name = `Wk ${i + 1}`;
    } else {
      name = `Period ${i + 1}`;
    }

    data.push({
      name,
      price: Number(currentPrice.toFixed(2)),
      volume: Math.round(50 + Math.random() * 150)
    });
  }
  return data;
}

export default function HomeStockView() {
  // --- STATES ---
  const [stocks, setStocks] = useState(initialStocksList);
  const [selectedStock, setSelectedStock] = useState(initialStocksList[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRange, setSelectedRange] = useState('3M'); // '1D' | '5D' | '3M' | '6M' | '1Y' | '5Y' | 'Max'
  const [selectedTab, setSelectedTab] = useState<'CHART' | 'OPTIONS'>('CHART');
  
  // Gainers/Losers Pagination states
  const [gainersPage, setGainersPage] = useState(1);
  const [losersPage, setLosersPage] = useState(1);
  
  // Custom Stock addition
  const [showAddModal, setShowAddModal] = useState(false);
  const [customSymbol, setCustomSymbol] = useState('');
  const [customName, setCustomName] = useState('');
  const [customPrice, setCustomPrice] = useState('');
  const [customChange, setCustomChange] = useState('');

  // Interactive search result for company list
  const filteredStocks = useMemo(() => {
    return stocks.filter(s =>
      s.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [stocks, searchQuery]);

  // Chart data based on selection
  const chartData = useMemo(() => {
    return generateChartData(selectedStock.symbol, selectedStock.price, selectedRange);
  }, [selectedStock, selectedRange]);

  // Option chain data customized for strike values
  const currentOptionChain = useMemo(() => {
    const baseStrike = Math.round(selectedStock.price / 5) * 5;
    return [
      { expiry: 'Jul 10, 2026', strike: baseStrike - 10, callBid: 12.80, callAsk: 13.10, putBid: 1.15, putAsk: 1.25, vol: '8.4k' },
      { expiry: 'Jul 10, 2026', strike: baseStrike - 5, callBid: 8.55, callAsk: 8.75, putBid: 2.25, putAsk: 2.40, vol: '14.2k' },
      { expiry: 'Jul 10, 2026', strike: baseStrike, callBid: 4.85, callAsk: 4.95, putBid: 4.10, putAsk: 4.25, vol: '28.9k' },
      { expiry: 'Jul 10, 2026', strike: baseStrike + 5, callBid: 2.45, callAsk: 2.55, putBid: 6.90, putAsk: 7.10, vol: '18.3k' },
      { expiry: 'Jul 10, 2026', strike: baseStrike + 10, callBid: 0.95, callAsk: 1.05, putBid: 9.20, putAsk: 9.50, vol: '11.5k' },
    ];
  }, [selectedStock]);

  const handleAddStock = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customSymbol.trim() || !customName.trim()) return;

    const newStock = {
      symbol: customSymbol.toUpperCase().trim(),
      name: customName.trim(),
      price: Number(customPrice) || 100.00,
      change: Number(customChange) || 0.00,
      pct: Number(((Number(customChange) || 0.00) / (Number(customPrice) || 100.00)) * 100) || 0.00,
      logo: customSymbol.trim().substring(0, 2).toUpperCase()
    };

    setStocks([...stocks, newStock]);
    setSelectedStock(newStock);
    setShowAddModal(false);
    setCustomSymbol('');
    setCustomName('');
    setCustomPrice('');
    setCustomChange('');
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12 text-slate-800">
      
      {/* 1. Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold tracking-tight text-slate-900">Stock Dashboard</h1>
          <p className="text-xs text-slate-500 font-medium">Real-time market analytics, index parameters & corporate options chains</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowAddModal(true)}
            className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg text-xs flex items-center gap-1.5 transition-all shadow-sm focus:outline-none"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Stock Tracker</span>
          </button>
        </div>
      </div>

      {/* 2. Index Marquee/List Cards (DAX, S&P 500, Nasdaq, VIX, etc.) */}
      <div className="relative w-full overflow-hidden bg-slate-50 border border-slate-200/60 rounded-2xl py-3 px-1.5 shadow-sm">
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee-slow {
            display: flex;
            width: max-content;
            gap: 12px;
            animation: marquee 35s linear infinite;
          }
          .animate-marquee-slow:hover {
            animation-play-state: paused;
          }
        `}} />
        
        {/* Elegant side fade gradients for continuous feel */}
        <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-slate-50 to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-slate-50 to-transparent z-10 pointer-events-none" />

        <div className="animate-marquee-slow">
          {[...initialIndices, ...initialIndices].map((idx, i) => {
            const isPos = idx.positive;
            return (
              <div
                key={`${idx.name}-${i}`}
                className="bg-white border border-slate-200/90 rounded-xl p-3 shadow-sm hover:shadow-md transition-all flex flex-col justify-between w-40 flex-shrink-0 cursor-pointer"
              >
                <div className="flex justify-between items-center gap-2">
                  <span className="text-[10px] font-black text-slate-400 font-mono uppercase truncate">{idx.name}</span>
                  <span className={`inline-flex items-center text-[9px] font-black font-mono leading-none flex-shrink-0 ${isPos ? 'text-emerald-500' : 'text-rose-500'}`}>
                    {isPos ? <ArrowUpRight className="w-2.5 h-2.5 mr-0.5" /> : <ArrowDownRight className="w-2.5 h-2.5 mr-0.5" />}
                    {idx.change}
                  </span>
                </div>
                <p className="text-sm font-black text-slate-900 mt-2 font-mono leading-none">{idx.price}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Main Body Split: Stocks watchlist left, Detailed interactive panel right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Watchlist Sidebar Section */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-4 flex flex-col justify-between shadow-sm">
          <div className="space-y-4">
            <div className="border-b border-slate-100 pb-3 flex flex-col sm:flex-row justify-between sm:items-center gap-2">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block font-mono">Top Stock</span>
                <h3 className="text-xs font-bold text-slate-500 mt-0.5">Active asset watchlist</h3>
              </div>
            </div>

            {/* Watchlist Search Input */}
            <div className="relative">
              <Search className="absolute top-1/2 left-3 w-3.5 h-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Enter Company or Symbol name"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-1 focus:ring-indigo-500 transition-all font-semibold"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 p-0.5 hover:bg-slate-200 rounded text-slate-400 hover:text-slate-600"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            {/* Vertical Scrollable Stock list */}
            <div className="space-y-1.5 max-h-[460px] overflow-y-auto pr-1">
              {filteredStocks.map((stk) => {
                const isSelected = selectedStock.symbol === stk.symbol;
                const isPositive = stk.change >= 0;
                return (
                  <button
                    key={stk.symbol}
                    onClick={() => setSelectedStock(stk)}
                    className={`w-full text-left p-3 rounded-xl border flex items-center justify-between text-xs transition-all outline-none focus:outline-none ${
                      isSelected
                        ? 'bg-slate-900 text-white border-slate-900 shadow-md font-bold'
                        : 'bg-white text-slate-700 border-slate-100 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center p-2.5 flex-shrink-0 transition-all ${
                        isSelected ? 'bg-white/15 text-white' : 'bg-slate-50 border border-slate-150 text-slate-800 shadow-sm'
                      }`}>
                        <StockLogo symbol={stk.symbol} isSelected={isSelected} className="w-full h-full object-contain" />
                      </div>
                      <div className="min-w-0">
                        <p className={`font-black truncate ${isSelected ? 'text-white' : 'text-slate-900'}`}>{stk.name}</p>
                        <p className={`text-[10px] font-bold font-mono ${isSelected ? 'text-indigo-200' : 'text-slate-400'}`}>{stk.symbol}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-black font-mono ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                        ${stk.price.toFixed(2)}
                      </p>
                      <p className={`text-[10px] font-bold font-mono flex items-center justify-end leading-none mt-1 ${
                        isPositive ? 'text-emerald-500' : 'text-rose-500'
                      }`}>
                        {isPositive ? '+' : ''}{stk.change.toFixed(2)} ({isPositive ? '+' : ''}{stk.pct.toFixed(2)}%)
                      </p>
                    </div>
                  </button>
                );
              })}
              {filteredStocks.length === 0 && (
                <div className="text-center py-8 text-slate-400 italic">
                  No matching symbol found.
                </div>
              )}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 text-[10px] text-slate-400 font-mono text-center mt-3">
            Simulated live stock feed active
          </div>
        </div>

        {/* Detailed Interactive Panel (Chart / Options Chain) */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
          <div>
            
            {/* Top row with selected stock name, current price */}
            <div className="border-b border-slate-100 pb-3 flex flex-col sm:flex-row justify-between sm:items-center gap-3">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-150 flex items-center justify-center p-3 flex-shrink-0 shadow-sm">
                  <StockLogo symbol={selectedStock.symbol} isSelected={false} className="w-full h-full object-contain text-slate-900" />
                </div>
                <div>
                  <div className="flex items-baseline gap-1.5">
                    <h2 className="text-base font-black text-slate-900 leading-none">{selectedStock.name}</h2>
                    <span className="text-xs font-mono font-bold text-slate-400">({selectedStock.symbol})</span>
                  </div>
                  <button className="text-indigo-600 hover:underline text-[10.5px] font-bold mt-1.5 flex items-center gap-1">
                    <span>View full stock details</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </button>
                </div>
              </div>

              {/* Real-time price tag with percentage change */}
              <div className="text-left sm:text-right">
                <p className="text-xl font-black text-slate-900 font-mono leading-none">${selectedStock.price.toFixed(2)}</p>
                <span className={`inline-flex items-center text-[10.5px] font-black font-mono leading-none mt-1.5 ${
                  selectedStock.change >= 0 ? 'text-emerald-500' : 'text-rose-500'
                }`}>
                  {selectedStock.change >= 0 ? '+' : ''}{selectedStock.pct.toFixed(2)}%
                </span>
              </div>
            </div>

            {/* Category / Tabs switch row + Range Selector */}
            <div className="py-3 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-100/80">
              <div className="flex bg-slate-100 p-0.5 rounded-lg text-[10.5px] font-extrabold uppercase">
                <button
                  onClick={() => setSelectedTab('CHART')}
                  className={`px-4 py-1.5 rounded-md transition-all flex items-center gap-1.5 ${selectedTab === 'CHART' ? 'bg-white text-indigo-600 shadow-sm font-black' : 'text-slate-500 hover:text-slate-800'}`}
                >
                  <Activity className="w-3.5 h-3.5" /> Chart
                </button>
                <button
                  onClick={() => setSelectedTab('OPTIONS')}
                  className={`px-4 py-1.5 rounded-md transition-all flex items-center gap-1.5 ${selectedTab === 'OPTIONS' ? 'bg-white text-indigo-600 shadow-sm font-black' : 'text-slate-500 hover:text-slate-800'}`}
                >
                  <Calendar className="w-3.5 h-3.5" /> Option Chain
                </button>
              </div>

              {/* Timeframe picker for Chart */}
              {selectedTab === 'CHART' && (
                <div className="flex flex-wrap gap-1 bg-slate-50 p-0.5 border border-slate-150 rounded-lg text-[10px] font-extrabold font-mono text-slate-500">
                  {['1 Day', '5 Days', '3 Months', '6 Months', '1 Year', '5 Years', 'Max'].map((r) => {
                    const mappedCode = r.includes('Day') ? '1D' : r.includes('Days') ? '5D' : r.includes('3 Months') ? '3M' : r.includes('6 Months') ? '6M' : r.includes('1 Year') ? '1Y' : r.includes('5 Years') ? '5Y' : 'Max';
                    const isActive = selectedRange === mappedCode;
                    return (
                      <button
                        key={r}
                        onClick={() => setSelectedRange(mappedCode)}
                        className={`px-2 py-1 rounded transition-all ${isActive ? 'bg-indigo-600 text-white font-bold' : 'hover:text-slate-800'}`}
                      >
                        {r}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Main Interactive rendering content */}
            {selectedTab === 'CHART' ? (
              <div className="space-y-4 pt-4">
                {/* Secondary stats line */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs bg-slate-50 border border-slate-150 p-3 rounded-xl font-medium">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 block mb-0.5">Price</span>
                    <span className="font-bold text-slate-900 font-mono">190 USD</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 block mb-0.5">Date</span>
                    <span className="font-bold text-slate-900 font-mono">9 Oct</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 block mb-0.5">Time</span>
                    <span className="font-bold text-slate-900 font-mono font-bold text-indigo-600">10 PM</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 block mb-0.5">Time Zone</span>
                    <span className="font-bold text-slate-900 font-mono">UTC 4</span>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <span className="text-[10px] font-bold text-slate-400 block mb-0.5">Volume</span>
                    <span className="font-bold text-slate-900 font-mono font-extrabold text-emerald-600">83.7k</span>
                  </div>
                </div>

                {/* Recharts Graphical Chart */}
                <div className="h-64 w-full -ml-4 pr-1">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                      <defs>
                        <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15}/>
                          <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="name" stroke="#94a3b8" fontSize={9} tickLine={false} axisLine={false} />
                      <YAxis domain={['auto', 'auto']} stroke="#94a3b8" fontSize={9} tickLine={false} axisLine={false} />
                      <Tooltip contentStyle={{ fontSize: '11px', borderRadius: '12px', border: '1px solid #e2e8f0' }} />
                      <Area type="monotone" dataKey="price" name="Price (USD)" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorPrice)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            ) : (
              <div className="space-y-4 pt-4">
                <div className="p-3 bg-slate-50 border border-slate-150 rounded-xl text-xs text-slate-600 flex justify-between items-center">
                  <div className="flex items-center gap-1.5 font-medium">
                    <Info className="w-4.5 h-4.5 text-indigo-500" />
                    <span>Real-time calls/puts strikes relative to baseline price of <b>${selectedStock.price.toFixed(2)}</b></span>
                  </div>
                  <span className="font-bold text-[10px] text-slate-400 font-mono">EXPIRY: Jul 10, 2026</span>
                </div>

                {/* Option Chain table */}
                <div className="overflow-x-auto rounded-xl border border-slate-150">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-50 font-black text-slate-400 uppercase border-b border-slate-100 tracking-wider text-[10px]">
                        <th className="py-2 px-3">CALLS BID</th>
                        <th className="py-2 px-3">CALLS ASK</th>
                        <th className="py-2 px-3 text-center">STRIKE</th>
                        <th className="py-2 px-3 text-right">PUTS BID</th>
                        <th className="py-2 px-3 text-right">PUTS ASK</th>
                        <th className="py-2 px-3 text-right">VOLUME</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-mono text-slate-700">
                      {currentOptionChain.map((opt, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/50">
                          <td className="py-2.5 px-3 font-semibold text-emerald-600">${opt.callBid}</td>
                          <td className="py-2.5 px-3 font-semibold text-emerald-600">${opt.callAsk}</td>
                          <td className="py-2.5 px-3 font-black text-center text-slate-900 bg-slate-50/50">{opt.strike}</td>
                          <td className="py-2.5 px-3 font-semibold text-rose-600 text-right">${opt.putBid}</td>
                          <td className="py-2.5 px-3 font-semibold text-rose-600 text-right">${opt.putAsk}</td>
                          <td className="py-2.5 px-3 text-right text-slate-400">{opt.vol}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-slate-50 text-[10.5px] text-slate-400 flex justify-between items-center font-medium mt-4">
            <span>Market order placement synced with exchange desk</span>
            <span className="font-bold text-slate-500 font-mono">AAPL.NASD</span>
          </div>
        </div>

      </div>

      {/* 4. Bottom Grid: Top Gainers & Top Losers columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        
        {/* Top Gainers Table Card */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col justify-between">
          <div>
            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/30">
              <div>
                <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest block font-mono">Top Gainers</span>
                <h3 className="text-xs font-bold text-slate-500 mt-0.5">Highest positive volatility index</h3>
              </div>
              <span className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <TrendingUp className="w-4 h-4" />
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50/40 font-black text-slate-400 uppercase border-b border-slate-100 tracking-wider text-[10px]">
                    <th className="py-2.5 px-4">Symbol</th>
                    <th className="py-2.5 px-4">Name</th>
                    <th className="py-2.5 px-4 text-right">Price</th>
                    <th className="py-2.5 px-4 text-right">Change</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                  {gainersPagesData[gainersPage].map((stk) => (
                    <tr key={stk.symbol} className="hover:bg-slate-50/50">
                      <td className="py-3 px-4 font-black font-mono text-slate-900">{stk.symbol}</td>
                      <td className="py-3 px-4 truncate max-w-[160px] text-slate-600">{stk.name}</td>
                      <td className="py-3 px-4 text-right font-mono text-slate-900">${stk.price.toFixed(2)}</td>
                      <td className="py-3 px-4 text-right font-mono text-emerald-600 font-bold">
                        +{stk.change.toFixed(2)}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pagination */}
          <div className="p-3.5 bg-slate-50/60 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs">
            <span className="text-slate-400 font-mono text-[10.5px]">1 to 7 Items of 21</span>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setGainersPage(prev => Math.max(1, prev - 1))}
                className="p-1 border border-slate-200 hover:bg-slate-50 rounded-lg text-slate-500"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              {[1, 2, 3].map((pNum) => (
                <button
                  key={pNum}
                  onClick={() => setGainersPage(pNum)}
                  className={`px-2.5 py-0.5 rounded font-mono text-[11px] font-bold ${gainersPage === pNum ? 'bg-indigo-600 text-white' : 'bg-white border border-slate-200 text-slate-600'}`}
                >
                  {pNum}
                </button>
              ))}
              <button
                onClick={() => setGainersPage(prev => Math.min(3, prev + 1))}
                className="p-1 border border-slate-200 hover:bg-slate-50 rounded-lg text-slate-500"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
              <button className="text-indigo-600 hover:underline font-bold text-[10.5px] ml-1.5">
                View all
              </button>
            </div>
          </div>
        </div>

        {/* Top Losers Table Card */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col justify-between">
          <div>
            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/30">
              <div>
                <span className="text-[10px] font-bold text-rose-600 uppercase tracking-widest block font-mono">Top Losers</span>
                <h3 className="text-xs font-bold text-slate-500 mt-0.5">Highest negative volatility index</h3>
              </div>
              <span className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
                <TrendingDown className="w-4 h-4" />
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50/40 font-black text-slate-400 uppercase border-b border-slate-100 tracking-wider text-[10px]">
                    <th className="py-2.5 px-4">Symbol</th>
                    <th className="py-2.5 px-4">Name</th>
                    <th className="py-2.5 px-4 text-right">Price</th>
                    <th className="py-2.5 px-4 text-right">Change</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                  {losersPagesData[losersPage].map((stk) => (
                    <tr key={stk.symbol} className="hover:bg-slate-50/50">
                      <td className="py-3 px-4 font-black font-mono text-slate-900">{stk.symbol}</td>
                      <td className="py-3 px-4 truncate max-w-[160px] text-slate-600">{stk.name}</td>
                      <td className="py-3 px-4 text-right font-mono text-slate-900">${stk.price.toFixed(2)}</td>
                      <td className="py-3 px-4 text-right font-mono text-rose-600 font-bold">
                        {stk.change.toFixed(2)}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pagination */}
          <div className="p-3.5 bg-slate-50/60 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs">
            <span className="text-slate-400 font-mono text-[10.5px]">1 to 7 Items of 21</span>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setLosersPage(prev => Math.max(1, prev - 1))}
                className="p-1 border border-slate-200 hover:bg-slate-50 rounded-lg text-slate-500"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              {[1, 2, 3].map((pNum) => (
                <button
                  key={pNum}
                  onClick={() => setLosersPage(pNum)}
                  className={`px-2.5 py-0.5 rounded font-mono text-[11px] font-bold ${losersPage === pNum ? 'bg-indigo-600 text-white' : 'bg-white border border-slate-200 text-slate-600'}`}
                >
                  {pNum}
                </button>
              ))}
              <button
                onClick={() => setLosersPage(prev => Math.min(3, prev + 1))}
                className="p-1 border border-slate-200 hover:bg-slate-50 rounded-lg text-slate-500"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
              <button className="text-indigo-600 hover:underline font-bold text-[10.5px] ml-1.5">
                View all
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* --- ADD STOCK WATCHLIST MODAL --- */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-md overflow-hidden text-xs">
            <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <Plus className="w-3.5 h-3.5" />
                </span>
                <h3 className="text-sm font-black text-slate-900">Add Stock Tracker Symbol</h3>
              </div>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1 rounded-lg hover:bg-slate-200/60 text-slate-400 hover:text-slate-600 focus:outline-none"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <form onSubmit={handleAddStock} className="p-5 space-y-4">
              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-1">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Symbol</label>
                  <input
                    type="text"
                    required
                    maxLength={5}
                    placeholder="e.g. AMZN"
                    value={customSymbol}
                    onChange={(e) => setCustomSymbol(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono font-bold uppercase focus:outline-none focus:bg-white"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Company Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Amazon.com Inc"
                    value={customName}
                    onChange={(e) => setCustomName(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold focus:outline-none focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Current Price ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    placeholder="e.g. 184.50"
                    value={customPrice}
                    onChange={(e) => setCustomPrice(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Daily Change Amount ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    placeholder="e.g. +3.40 or -2.10"
                    value={customChange}
                    onChange={(e) => setCustomChange(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono font-bold"
                  />
                </div>
              </div>

              <div className="p-3 bg-indigo-50/50 rounded-xl border border-indigo-100/30 text-[11px] text-slate-600 leading-relaxed">
                Adding this symbol includes it in your active watchlist sidebar so you can select and visualize its dynamic chart or Options strike chain instantly.
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 border border-slate-200 hover:bg-slate-50 rounded-lg font-bold text-slate-600 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold shadow-md shadow-indigo-600/15 transition-all"
                >
                  Add Tracker
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Beautiful Page Footer matching Phoenix template style */}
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
