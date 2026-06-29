import { useState } from 'react';
import {
  TrendingUp,
  TrendingDown,
  Search,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  Activity,
  Briefcase,
  PieChart as PieIcon,
  CheckCircle,
  X
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { INITIAL_STOCKS } from '../../data';

interface StockViewsProps {
  view: string;
}

export default function StockViews({ view }: StockViewsProps) {
  const [stocks, setStocks] = useState(INITIAL_STOCKS);
  const [watchlist, setWatchlist] = useState<string[]>(['GOOGL', 'AAPL', 'NVDA']);
  const [selectedStock, setSelectedStock] = useState(stocks[0]);

  const [tradeAmount, setTradeAmount] = useState('10');
  const [feedback, setFeedback] = useState<string | null>(null);

  // Chart data formatting
  const currentChartData = selectedStock.history.map((val, idx) => ({
    day: `Day ${idx + 1}`,
    price: val,
  }));

  const handleTrade = (type: 'BUY' | 'SELL') => {
    const totalCost = parseFloat(tradeAmount) * selectedStock.price;
    setFeedback(`Success! Ordered ${tradeAmount} shares of ${selectedStock.symbol} at $${selectedStock.price.toFixed(2)} ($${totalCost.toLocaleString(undefined, {minimumFractionDigits: 2})} total).`);
    setTimeout(() => setFeedback(null), 4000);
  };

  const toggleWatchlist = (symbol: string) => {
    if (watchlist.includes(symbol)) {
      setWatchlist((prev) => prev.filter((s) => s !== symbol));
    } else {
      setWatchlist((prev) => [...prev, symbol]);
    }
  };

  const portfolioData = [
    { name: 'GOOGL', value: 3200 },
    { name: 'AAPL', value: 4500 },
    { name: 'NVDA', value: 1500 },
  ];
  const COLORS = ['#6366f1', '#10b981', '#f59e0b'];

  switch (view) {
    case 'stock-details':
      return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-4">
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
            <div className="flex justify-between items-start border-b border-slate-100 pb-4">
              <div>
                <span className="text-[9px] font-bold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-2 py-0.5 rounded">
                  Stock Terminal
                </span>
                <h2 className="text-lg font-bold text-slate-900 mt-2">{selectedStock.name} ({selectedStock.symbol})</h2>
              </div>
              <div className="text-right">
                <p className="text-lg font-black text-slate-950">${selectedStock.price.toFixed(2)}</p>
                <span className={`text-[10px] font-mono font-bold flex items-center gap-0.5 justify-end mt-0.5 ${
                  selectedStock.change >= 0 ? 'text-emerald-600' : 'text-rose-600'
                }`}>
                  {selectedStock.change >= 0 ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                  {selectedStock.change >= 0 ? '+' : ''}{selectedStock.changePercent}%
                </span>
              </div>
            </div>

            {/* Price Chart */}
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={currentChartData}>
                  <defs>
                    <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} />
                  <YAxis stroke="#94a3b8" fontSize={11} domain={['dataMin - 5', 'dataMax + 5']} />
                  <Tooltip />
                  <Area type="monotone" dataKey="price" stroke="#6366f1" strokeWidth={2.5} fillOpacity={1} fill="url(#colorPrice)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Quick Trade Panel */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm self-start space-y-6">
            <div>
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-widest border-b border-slate-100 pb-3">
                Order Execution
              </h3>
              <p className="text-[11px] text-slate-500 mt-2 leading-relaxed">
                Submit market buy or sell requests directly to the clearing desk.
              </p>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Shares Count</label>
                <input
                  type="number"
                  value={tradeAmount}
                  onChange={(e) => setTradeAmount(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-mono text-sm"
                />
              </div>

              <div className="flex justify-between font-mono font-bold text-slate-900 pt-2 text-xs">
                <span>Total Cost</span>
                <span>${(parseFloat(tradeAmount || '0') * selectedStock.price).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  onClick={() => handleTrade('BUY')}
                  className="py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg"
                >
                  Buy Market
                </button>
                <button
                  onClick={() => handleTrade('SELL')}
                  className="py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-lg"
                >
                  Sell Market
                </button>
              </div>
            </div>
          </div>

          {feedback && (
            <div className="lg:col-span-3 bg-emerald-50 border border-emerald-100 text-emerald-800 p-4 rounded-xl text-xs font-semibold flex items-center gap-2">
              <CheckCircle className="w-4.5 h-4.5 text-emerald-600" />
              <span>{feedback}</span>
            </div>
          )}
        </div>
      );

    case 'stock-portfolio':
      return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-4">
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
            <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">Your Portfolio Allocations</h2>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-slate-50 p-4 rounded-xl text-xs">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Value Balance</span>
                <p className="text-lg font-black text-slate-950 mt-1">$9,200.00</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-xl text-xs">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Profits & Loss</span>
                <p className="text-lg font-black text-emerald-600 mt-1 font-mono">+$1,450.22</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-xl text-xs">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Active Holdings</span>
                <p className="text-lg font-black text-slate-950 mt-1">3 positions</p>
              </div>
            </div>

            <div className="overflow-x-auto border border-slate-100 rounded-xl">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-slate-50 font-bold text-slate-400 uppercase border-b border-slate-100">
                    <th className="p-4">Symbol</th>
                    <th className="p-4">Holdings</th>
                    <th className="p-4 text-right">Avg Cost</th>
                    <th className="p-4 text-right">Market value</th>
                    <th className="p-4 text-right">P&L</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="p-4 font-bold text-slate-900">GOOGL</td>
                    <td className="p-4">18 shares</td>
                    <td className="p-4 text-right font-mono">$165.20</td>
                    <td className="p-4 text-right font-mono font-semibold">$3,212.10</td>
                    <td className="p-4 text-right font-mono text-emerald-600 font-bold">+$238.50</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-bold text-slate-900">AAPL</td>
                    <td className="p-4">21 shares</td>
                    <td className="p-4 text-right font-mono">$198.50</td>
                    <td className="p-4 text-right font-mono font-semibold">$4,500.72</td>
                    <td className="p-4 text-right font-mono text-emerald-600 font-bold">+$332.22</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm self-start flex flex-col items-center">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-widest border-b border-slate-100 pb-3 w-full mb-4">
              Holdings Split
            </h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={portfolioData} innerRadius={50} outerRadius={70} paddingAngle={5} dataKey="value">
                  {portfolioData.map((entry, idx) => (
                    <Cell key={`cell-${idx}`} fill={COLORS[idx % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-1.5 w-full text-xs text-slate-600 mt-2">
              {portfolioData.map((p, idx) => (
                <div key={p.name} className="flex justify-between items-center">
                  <span className="flex items-center gap-1.5 font-bold">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                    {p.name}
                  </span>
                  <span className="font-mono text-[10px] font-semibold">${p.value.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 'stock-watchlist':
      return (
        <div className="space-y-4 mt-4">
          <div className="border-b border-slate-100 pb-3 flex justify-between items-center">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Custom Watchlist</h2>
              <p className="text-xs text-slate-500">Add or remove symbols from your market feed</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {stocks.map((s) => {
              const watched = watchlist.includes(s.symbol);
              return (
                <div key={s.symbol} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex items-center justify-between">
                  <div>
                    <span className="px-2 py-0.5 text-[9px] font-bold bg-slate-100 text-slate-700 rounded font-mono">
                      {s.symbol}
                    </span>
                    <h4 className="text-xs font-bold text-slate-900 mt-1.5">{s.name}</h4>
                    <p className="text-xs font-extrabold text-slate-900 mt-1">${s.price.toFixed(2)}</p>
                  </div>

                  <button
                    onClick={() => toggleWatchlist(s.symbol)}
                    className={`px-3 py-1.5 text-xs font-bold rounded-lg ${
                      watched
                        ? 'bg-rose-50 border border-rose-100 text-rose-500 hover:bg-rose-100/50'
                        : 'bg-indigo-600 text-white hover:bg-indigo-700'
                    }`}
                  >
                    {watched ? 'Remove' : 'Watch'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      );

    default:
      return null;
  }
}
