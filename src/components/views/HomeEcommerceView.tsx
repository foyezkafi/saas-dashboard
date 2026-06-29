import { useState } from 'react';
import {
  TrendingUp,
  TrendingDown,
  ShoppingBag,
  Clock,
  Package,
  ArrowUpRight,
  Search,
  MessageSquare,
  Send,
  X,
  ChevronRight,
  ChevronLeft,
  Star,
  MapPin,
  CheckCircle,
  AlertCircle,
  HelpCircle,
  Maximize2,
  Minus,
  Plus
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

// Mock Data for Charts
const projectionActualData = [
  { name: 'Jan', Projected: 12000, Actual: 11000 },
  { name: 'Feb', Projected: 14500, Actual: 13800 },
  { name: 'Mar', Projected: 13000, Actual: 15758 }, // High current month
  { name: 'Apr', Projected: 16000, Actual: 15100 },
  { name: 'May', Projected: 17500, Actual: 18200 },
  { name: 'Jun', Projected: 19000, Actual: 18900 },
  { name: 'Jul', Projected: 21000, Actual: 22500 },
  { name: 'Aug', Projected: 20000, Actual: 21400 },
  { name: 'Sep', Projected: 22000, Actual: 23100 },
  { name: 'Oct', Projected: 24000, Actual: 24800 },
  { name: 'Nov', Projected: 26000, Actual: 25900 },
  { name: 'Dec', Projected: 28000, Actual: 29500 },
];

const returningCustomerData = [
  { name: 'Week 1', rate: 22 },
  { name: 'Week 2', rate: 25 },
  { name: 'Week 3', rate: 24 },
  { name: 'Week 4', rate: 28 },
  { name: 'Week 5', rate: 30 }, // Peak current
  { name: 'Week 6', rate: 27 },
  { name: 'Week 7', rate: 31 },
  { name: 'Week 8', rate: 33 },
];

const couponData = [
  { name: 'Percentage discount', value: 72, color: '#2563eb' },
  { name: 'Fixed card discount', value: 18, color: '#93c5fd' },
  { name: 'Fixed product discount', value: 10, color: '#0284c7' },
];

const payingData = [
  { name: 'Paying customer', value: 30, color: '#2563eb' },
  { name: 'Non-paying customer', value: 70, color: '#e2e8f0' },
];

const totalSellsData = [
  { name: '01 May', actual: 10, projected: 18 },
  { name: '03 May', actual: 23, projected: 12 },
  { name: '05 May', actual: 23, projected: 5 },
  { name: '07 May', actual: 20, projected: 5 },
  { name: '09 May', actual: 17, projected: 5 },
  { name: '11 May', actual: 17, projected: 5 },
  { name: '13 May', actual: 17, projected: 5 },
  { name: '15 May', actual: 20, projected: 5 },
  { name: '17 May', actual: 35, projected: 25 },
  { name: '19 May', actual: 35, projected: 35 },
  { name: '21 May', actual: 48, projected: 45 },
  { name: '23 May', actual: 80, projected: 68 },
  { name: '25 May', actual: 50, projected: 52 },
  { name: '26 May', actual: 50, projected: 38 },
  { name: '27 May', actual: 40, projected: 42 },
  { name: '28 May', actual: 20, projected: 48 },
  { name: '29 May', actual: 25, projected: 43 },
  { name: '30 May', actual: 25, projected: 40 },
];

const totalOrdersData = [
  { name: 'Day 1', completed: 45, pending: 40 },
  { name: 'Day 2', completed: 60, pending: 35 },
  { name: 'Day 3', completed: 50, pending: 45 },
  { name: 'Day 4', completed: 70, pending: 30 },
  { name: 'Day 5', completed: 40, pending: 50 },
  { name: 'Day 6', completed: 65, pending: 35 },
  { name: 'Day 7', completed: 55, pending: 45 },
  { name: 'Day 8', completed: 60, pending: 40 },
];

const newCustomersData = [
  { name: '01 May', current: 30, previous: 25 },
  { name: '02 May', current: 25, previous: 22 },
  { name: '03 May', current: 35, previous: 28 },
  { name: '04 May', current: 22, previous: 20 },
  { name: '05 May', current: 55, previous: 32 },
  { name: '06 May', current: 48, previous: 30 },
  { name: '07 May', current: 68, previous: 35 },
];

const initialReviews = [
  {
    id: 1,
    product: 'Fitbit Sense Advanced Smartwatch with Tools for Heart Health, Stress Management...',
    productShort: 'Fitbit Sense Advanced Smartwatch',
    productImg: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=100&auto=format&fit=crop&q=80',
    customer: 'Richard Dawkins',
    customerEmail: 'richard@dawkins.edu',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
    rating: 5,
    review: 'This Fitbit is fantastic! I was trying to be in better shape and needed some motivation, so I decided to treat myself to a new Fitbit. Highly recommended!',
    status: 'Approved',
    time: 'Just now'
  },
  {
    id: 2,
    product: 'iPhone 13 pro max-Pacific Blue-128GB storage with high fidelity retina lens',
    productShort: 'iPhone 13 pro max',
    productImg: 'https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=100&auto=format&fit=crop&q=80',
    customer: 'Ashley Garrett',
    customerEmail: 'ashley@garrett.net',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
    rating: 5,
    review: 'The order was delivered ahead of schedule. To give us additional time, you should leave the packaging sealed with plastic.',
    status: 'Approved',
    time: 'Just now'
  },
  {
    id: 3,
    product: 'Apple MacBook Pro 13 inch-M1-8/256GB-space gray edition',
    productShort: 'Apple MacBook Pro 13 inch',
    productImg: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=100&auto=format&fit=crop&q=80',
    customer: 'Woodrow Burton',
    customerEmail: 'woodrow@burton.org',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
    rating: 4,
    review: "It's a Mac, after all. Once you've gone Mac, there's no going back. My first Mac lasted over nine years, and this is my second.",
    status: 'Pending',
    time: 'Just now'
  },
  {
    id: 4,
    product: 'Apple iMac 24" 4K Retina Display M1 8 Core CPU & GPU and 512GB Storage',
    productShort: 'Apple iMac 24" 4K Retina Display',
    productImg: 'https://images.unsplash.com/photo-1618424181497-157f25b6ddd5?w=100&auto=format&fit=crop&q=80',
    customer: 'Eric McGee',
    customerEmail: 'eric@mcgee.me',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
    rating: 3,
    review: "Personally, I like the minimalist style, but I wouldn't choose it if I were searching for a computer that I would use frequently. It's solid for emails though.",
    status: 'Pending',
    time: 'Nov 09, 3:23 AM'
  },
  {
    id: 5,
    product: 'Razer Kraken v3 x Wired 7.1 Surroung Sound Gaming Headset with Chroma RGB',
    productShort: 'Razer Kraken v3 x Headset',
    productImg: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=100&auto=format&fit=crop&q=80',
    customer: 'Kim Carroll',
    customerEmail: 'kim@carroll.io',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&auto=format&fit=crop&q=80',
    rating: 4,
    review: 'It performs exactly as expected. There are three of these in the family and everyone is super pleased with the immersive surround audio.',
    status: 'Pending',
    time: 'Nov 09, 2:15 PM'
  },
  {
    id: 6,
    product: 'PlayStation 5 DualSense Wireless Controller for PlayStation console units',
    productShort: 'PlayStation 5 DualSense Controller',
    productImg: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=100&auto=format&fit=crop&q=80',
    customer: 'Barbara Lucas',
    customerEmail: 'barbara@lucas.com',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&0=80',
    rating: 5,
    review: 'The controller is quite comfy for me. Despite its increased size, the controller still fits well in my hands and the haptics are incredible.',
    status: 'Approved',
    time: 'Nov 08, 8:53 AM'
  }
];

const regionsData = [
  { id: 'IN', country: 'India', users: '92,896', usersPct: '41.6%', tx: '67', txPct: '34.3%', rev: '$7,560', revPct: '36.9%', rate: '14.01%', color: '#6366f1', x: 230, y: 110 },
  { id: 'CN', country: 'China', users: '50,496', usersPct: '32.8%', tx: '54', txPct: '23.8%', rev: '$6,532', revPct: '26.5%', rate: '23.56%', color: '#10b981', x: 255, y: 85 },
  { id: 'US', country: 'USA', users: '45,679', usersPct: '24.3%', tx: '35', txPct: '19.7%', rev: '$5,432', revPct: '16.9%', rate: '10.23%', color: '#f59e0b', x: 95, y: 80 },
  { id: 'KR', country: 'South Korea', users: '36,453', usersPct: '19.7%', tx: '22', txPct: '9.54%', rev: '$4,673', revPct: '11.6%', rate: '8.85%', color: '#ec4899', x: 285, y: 82 },
  { id: 'VN', country: 'Vietnam', users: '15,007', usersPct: '11.9%', tx: '17', txPct: '6.91%', rev: '$2,456', revPct: '10.2%', rate: '6.01%', color: '#8b5cf6', x: 258, y: 108 },
];

export default function HomeEcommerceView() {
  const [reviews, setReviews] = useState(initialReviews);
  const [searchTerm, setSearchTerm] = useState('');
  const [productFilter, setProductFilter] = useState('All');
  const [mapZoom, setMapZoom] = useState(1);
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);

  // Chat Widget State
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    {
      id: 1,
      sender: 'Eric',
      text: 'Ask us anything – we’ll get back to you here or by email within 24 hours.',
      time: 'Just now',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');

  const chatSuggestions = [
    'I need help with something',
    'I can’t reorder a product I previously ordered',
    'How do I place an order?',
    'My payment method not working'
  ];

  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;

    // Add user message
    const userMsg = {
      id: Date.now(),
      sender: 'You',
      text: textToSend,
      time: 'Just now',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'
    };

    setChatMessages((prev) => [...prev, userMsg]);
    setInputMessage('');

    // Trigger dynamic helpful bot responses
    setTimeout(() => {
      let botReply = "Thank you for reaching out! A representative from Elizabeth Taylor's support desk will address your query regarding your corporate channel within 24 hours.";
      if (textToSend.includes('reorder')) {
        botReply = "To reorder a product, go to E-commerce > Admin > Orders, locate your previous invoice details, and click 'Duplicate' or contact our supply desk at billing@diamonds.co.uk.";
      } else if (textToSend.includes('place an order')) {
        botReply = "You can place orders directly from the 'E commerce' Customer section in your sidebar. Click 'Homepage', select your item, add it to your Cart, and complete checkout.";
      } else if (textToSend.includes('payment method')) {
        botReply = "Please check if your credit limit is active. Our billing gateway accepts Stripe, Visa, MasterCard, and approved corporate lines. Reach out to payments@phoenixsuite.co.";
      } else if (textToSend.includes('help')) {
        botReply = "Sure! I can help you locate specific customer details, manage products, check order delivery statuses, or export regional tax audits.";
      }

      setChatMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'Eric',
          text: botReply,
          time: 'Just now',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'
        }
      ]);
    }, 1000);
  };

  const handleToggleReviewStatus = (id: number) => {
    setReviews((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, status: r.status === 'Approved' ? 'Pending' : 'Approved' } : r
      )
    );
  };

  const filteredReviews = reviews.filter((r) => {
    const matchesSearch =
      r.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.product.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.review.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilter = productFilter === 'All' || r.productShort.includes(productFilter);

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6 mt-1 animate-fade-in pb-12 text-slate-800">
      
      {/* 2 Column Layout with adjusted ratios to make left column slightly smaller and right column larger */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        
        {/* Left Column: Wrapped in a single beautiful white container card */}
        <div className="xl:col-span-7 bg-white border border-slate-200/95 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            {/* Header section inside the left container card */}
            <div className="pb-4">
              <h1 className="text-xl font-black text-slate-950 tracking-tight">Ecommerce Dashboard</h1>
              <p className="text-[11px] text-slate-400 font-medium">Here’s what’s going on at your business right now</p>
            </div>

            {/* Row of 3 Stats Badges with Folder Shape */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-5 border-t border-slate-100">
              {/* Stat 1: 57 new orders */}
              <div className="flex items-center gap-4">
                <div className="relative w-12 h-10 flex-shrink-0">
                  {/* Back tab */}
                  <div className="absolute top-0 left-1 w-6 h-3 bg-emerald-500 rounded-t-sm" />
                  {/* Front body */}
                  <div className="absolute bottom-0 left-0 right-0 h-8 bg-emerald-100/70 rounded-lg rounded-tl-none border border-emerald-200 shadow-sm" />
                  {/* Icon badge */}
                  <div className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-emerald-500 rounded-full border-2 border-white flex items-center justify-center shadow-sm">
                    <Star className="w-2.5 h-2.5 fill-white text-white" />
                  </div>
                </div>
                <div>
                  <span className="text-sm font-bold text-slate-950 block">57 new orders</span>
                  <span className="text-[10px] text-slate-400 font-medium block">Awaiting processing</span>
                </div>
              </div>

              {/* Stat 2: 5 orders */}
              <div className="flex items-center gap-4">
                <div className="relative w-12 h-10 flex-shrink-0">
                  {/* Back tab */}
                  <div className="absolute top-0 left-1 w-6 h-3 bg-amber-500 rounded-t-sm" />
                  {/* Front body */}
                  <div className="absolute bottom-0 left-0 right-0 h-8 bg-amber-100/70 rounded-lg rounded-tl-none border border-amber-200 shadow-sm" />
                  {/* Icon badge */}
                  <div className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-amber-500 rounded-full border-2 border-white flex items-center justify-center shadow-sm">
                    <div className="flex gap-0.5 justify-center items-center">
                      <div className="w-0.5 h-1.5 bg-white rounded-sm" />
                      <div className="w-0.5 h-1.5 bg-white rounded-sm" />
                    </div>
                  </div>
                </div>
                <div>
                  <span className="text-sm font-bold text-slate-950 block">5 orders</span>
                  <span className="text-[10px] text-slate-400 font-medium block">On hold</span>
                </div>
              </div>

              {/* Stat 3: 15 products */}
              <div className="flex items-center gap-4">
                <div className="relative w-12 h-10 flex-shrink-0">
                  {/* Back tab */}
                  <div className="absolute top-0 left-1 w-6 h-3 bg-rose-500 rounded-t-sm" />
                  {/* Front body */}
                  <div className="absolute bottom-0 left-0 right-0 h-8 bg-rose-100/70 rounded-lg rounded-tl-none border border-rose-200 shadow-sm" />
                  {/* Icon badge */}
                  <div className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-rose-500 rounded-full border-2 border-white flex items-center justify-center shadow-sm">
                    <X className="w-2.5 h-2.5 text-white stroke-[3px]" />
                  </div>
                </div>
                <div>
                  <span className="text-sm font-bold text-slate-950 block">15 products</span>
                  <span className="text-[10px] text-slate-400 font-medium block">Out of stock</span>
                </div>
              </div>
            </div>

            {/* Total Sells Header and Dropdown */}
            <div className="border-t border-slate-100 pt-5 flex justify-between items-start">
              <div>
                <h3 className="text-sm font-bold text-slate-950">Total sells</h3>
                <p className="text-[11px] text-slate-400 font-medium">Payment received across all channels</p>
              </div>
              <div className="relative">
                <select className="appearance-none bg-white border border-slate-200 rounded-lg px-3 py-1 text-[11px] font-semibold text-slate-600 shadow-sm pr-7 focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer">
                  <option>Mar 1 - 31, 2022</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-400">
                  <svg className="fill-current h-3 w-3" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                </div>
              </div>
            </div>

            {/* Total Sells Dual-Line Chart with custom grid/labels */}
            <div className="h-64 mt-4 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={totalSellsData} margin={{ top: 10, right: 10, left: -40, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={true} horizontal={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="name" 
                    stroke="#94a3b8" 
                    fontSize={10} 
                    tickLine={false} 
                    axisLine={false}
                    dy={10}
                  />
                  <YAxis 
                    stroke="#94a3b8" 
                    fontSize={10} 
                    tickLine={false} 
                    axisLine={false}
                    domain={[0, 100]}
                    width={0}
                    tick={false}
                  />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey="actual" 
                    stroke="#2563eb" 
                    strokeWidth={2} 
                    dot={false}
                    activeDot={{ r: 6 }} 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="projected" 
                    stroke="#60a5fa" 
                    strokeWidth={1.5} 
                    strokeDasharray="4 4" 
                    dot={false}
                    activeDot={false} 
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right Column: 2x2 grid of beautifully customized compact cards taking up 5 out of 12 columns */}
        <div className="xl:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4 h-full">
          
          {/* Card 1: Total orders with custom stacked bar chart */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between min-h-[220px]">
            <div>
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <h4 className="text-[11px] font-bold text-slate-900 tracking-tight">Total orders</h4>
                    <span className="text-[10px] text-amber-700 bg-amber-100/80 px-1.5 py-0.5 rounded-full font-bold">-6.8%</span>
                  </div>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Last 7 days</span>
                </div>
                <p className="text-xl font-black text-slate-950">16,247</p>
              </div>

              {/* Stacked mini bar chart */}
              <div className="h-16 mt-3">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={totalOrdersData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                    <Bar dataKey="completed" stackId="a" fill="#2563eb" barSize={8} />
                    <Bar dataKey="pending" stackId="a" fill="#e2e8f0" radius={[2, 2, 0, 0]} barSize={8} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-50 flex flex-col gap-1 text-[10px] text-slate-500 font-medium">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-sm bg-blue-600" /> Completed</span>
                <span className="font-bold text-slate-900">52%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-sm bg-slate-200" /> Pending payment</span>
                <span className="font-bold text-slate-900">48%</span>
              </div>
            </div>
          </div>

          {/* Card 2: New customers with Area sparkline */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between min-h-[220px]">
            <div>
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <h4 className="text-[11px] font-bold text-slate-900 tracking-tight">New customers</h4>
                    <span className="text-[10px] text-emerald-700 bg-emerald-100/80 px-1.5 py-0.5 rounded-full font-bold">+26.5%</span>
                  </div>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Last 7 days</span>
                </div>
                <p className="text-xl font-black text-slate-950">356</p>
              </div>

              {/* Beautiful Area Sparkline */}
              <div className="h-16 mt-3">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={newCustomersData} margin={{ top: 2, right: 2, left: 2, bottom: 2 }}>
                    <defs>
                      <linearGradient id="colorCustNew" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2563eb" stopOpacity={0.15}/>
                        <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey="current" stroke="#2563eb" strokeWidth={1.5} fillOpacity={1} fill="url(#colorCustNew)" dot={false} />
                    <Area type="monotone" dataKey="previous" stroke="#cbd5e1" strokeWidth={1} fill="none" dot={false} strokeDasharray="3 3" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="flex justify-between text-[9px] text-slate-400 font-bold px-1 pt-1">
              <span>01 May</span>
              <span>07 May</span>
            </div>
          </div>

          {/* Card 3: Top coupons with centered donut text */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between min-h-[220px]">
            <div>
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-[11px] font-bold text-slate-900 tracking-tight">Top coupons</h4>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Last 7 days</span>
                </div>
              </div>

              {/* Perfect Donut Chart with Centered Text */}
              <div className="relative w-24 h-24 mx-auto my-1 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={couponData}
                      cx="50%"
                      cy="50%"
                      innerRadius={24}
                      outerRadius={36}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {couponData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index === 0 ? '#2563eb' : index === 1 ? '#93c5fd' : '#0284c7'} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-base font-bold text-slate-800">72%</span>
                </div>
              </div>
            </div>

            <div className="space-y-1 text-[10px] text-slate-500 font-medium border-t border-slate-50 pt-2">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 truncate"><span className="w-1.5 h-1.5 rounded-full bg-blue-600" /> Percentage discount</span>
                <span className="font-bold text-slate-900">72%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 truncate"><span className="w-1.5 h-1.5 rounded-full bg-blue-300" /> Fixed card discount</span>
                <span className="font-bold text-slate-900">18%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 truncate"><span className="w-1.5 h-1.5 rounded-full bg-sky-600" /> Fixed product discount</span>
                <span className="font-bold text-slate-900">10%</span>
              </div>
            </div>
          </div>

          {/* Card 4: Paying vs non paying gauge */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between min-h-[220px]">
            <div>
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-[11px] font-bold text-slate-900 tracking-tight">Paying vs non paying</h4>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Last 7 days</span>
                </div>
              </div>

              {/* Gauge Semi Circle Chart */}
              <div className="relative w-24 h-12 mx-auto mt-4 overflow-hidden flex items-end justify-center">
                <div className="w-24 h-24 absolute -bottom-12">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={payingData}
                        cx="50%"
                        cy="50%"
                        startAngle={180}
                        endAngle={0}
                        innerRadius={24}
                        outerRadius={36}
                        paddingAngle={2}
                        dataKey="value"
                      >
                        {payingData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={index === 0 ? '#2563eb' : '#e2e8f0'} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div className="space-y-1 text-[10px] text-slate-500 font-medium border-t border-slate-50 pt-2">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 truncate"><span className="w-1.5 h-1.5 rounded-full bg-blue-600" /> Paying customer</span>
                <span className="font-bold text-slate-900">30%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 truncate"><span className="w-1.5 h-1.5 rounded-full bg-slate-200" /> Non-paying customer</span>
                <span className="font-bold text-slate-900">70%</span>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Main Charts: Projection vs Actual & Returning Customer Rate */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Projection vs actual */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm lg:col-span-2 flex flex-col justify-between">
          <div className="border-b border-slate-100 pb-3 mb-4 flex justify-between items-start">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Projection vs actual</h3>
              <p className="text-xs text-slate-400 font-medium">Actual earnings vs projected earnings</p>
            </div>
            <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 py-1 rounded">Annual overview</span>
          </div>

          <div className="h-64 text-xs font-sans">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={projectionActualData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorProjected" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#94a3b8" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} />
                <Tooltip />
                <Legend iconSize={8} iconType="circle" />
                <Area type="monotone" dataKey="Projected" stroke="#94a3b8" strokeWidth={2} fillOpacity={1} fill="url(#colorProjected)" />
                <Area type="monotone" dataKey="Actual" stroke="#6366f1" strokeWidth={2.5} fillOpacity={1} fill="url(#colorActual)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Returning customer rate */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
          <div className="border-b border-slate-100 pb-3 mb-4 flex justify-between items-start">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Returning customer rate</h3>
              <p className="text-xs text-slate-400 font-medium">Rate of customers returning to your shop over time</p>
            </div>
            <span className="text-xs font-semibold text-slate-400 bg-slate-50 px-2.5 py-1 rounded font-mono">30% Peak</span>
          </div>

          <div className="h-64 text-xs font-sans">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={returningCustomerData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} />
                <Tooltip />
                <Line type="monotone" dataKey="rate" name="Return Rate (%)" stroke="#14b8a6" strokeWidth={3} activeDot={{ r: 8 }} dot={{ strokeWidth: 2, r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Top regions by revenue & map */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Table of Regions */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm lg:col-span-2 flex flex-col justify-between">
          <div>
            <div className="border-b border-slate-100 pb-3 mb-4 flex justify-between items-start">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Top regions by revenue</h3>
                <p className="text-xs text-slate-400 font-medium">Where you generated most of the revenue</p>
              </div>
              <span className="text-[10px] font-bold text-slate-500 bg-slate-50 px-2 py-1 rounded">Overall Summary</span>
            </div>

            {/* Micro Global Metrics */}
            <div className="grid grid-cols-4 gap-2 text-center bg-slate-50/70 rounded-xl p-3 mb-4 text-xs">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Total Users</span>
                <span className="font-extrabold text-slate-800 text-sm">377,620</span>
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Transactions</span>
                <span className="font-extrabold text-slate-800 text-sm">236</span>
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Revenue</span>
                <span className="font-extrabold text-indigo-600 text-sm">$15,758</span>
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Conv. Rate</span>
                <span className="font-extrabold text-teal-600 text-sm">10.32%</span>
              </div>
            </div>

            <div className="overflow-x-auto text-xs">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    <th className="py-2.5"># Country</th>
                    <th className="py-2.5">Users</th>
                    <th className="py-2.5">Transactions</th>
                    <th className="py-2.5">Revenue</th>
                    <th className="py-2.5 text-right">Conv. Rate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {regionsData.map((reg, idx) => (
                    <tr
                      key={reg.id}
                      onClick={() => setSelectedRegion(reg.id)}
                      className={`hover:bg-slate-50/70 transition-colors cursor-pointer ${
                        selectedRegion === reg.id ? 'bg-indigo-50/40 font-semibold' : ''
                      }`}
                    >
                      <td className="py-3 flex items-center gap-2">
                        <span className="text-slate-400 font-mono w-4">{idx + 1}.</span>
                        <span className="flex items-center gap-1.5 text-slate-900 font-bold">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" style={{ color: reg.color }} />
                          {reg.country}
                        </span>
                      </td>
                      <td className="py-3 text-slate-600">
                        {reg.users} <span className="text-[10px] text-slate-400">({reg.usersPct})</span>
                      </td>
                      <td className="py-3 text-slate-600">
                        {reg.tx} <span className="text-[10px] text-slate-400">({reg.txPct})</span>
                      </td>
                      <td className="py-3 font-bold text-indigo-600">
                        {reg.rev} <span className="text-[10px] text-slate-400 font-medium">({reg.revPct})</span>
                      </td>
                      <td className="py-3 text-right font-mono text-teal-600 font-bold">{reg.rate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 mt-4 flex items-center justify-between text-xs text-slate-400 font-medium">
            <span>1 to 5 Items of 10</span>
            <button className="flex items-center gap-1 font-bold text-indigo-600 hover:underline">
              Next <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Geographic Vector Sandbox Map */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between relative overflow-hidden">
          <div className="border-b border-slate-100 pb-3 mb-2 flex justify-between items-center">
            <div>
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-widest font-mono">Geographic Desk</h3>
              <p className="text-[10px] text-slate-400">Select country node to isolate revenue channels</p>
            </div>
            <div className="flex bg-slate-100 rounded-lg p-0.5 border border-slate-200 text-slate-500 scale-90">
              <button
                onClick={() => setMapZoom(prev => Math.max(0.6, prev - 0.2))}
                className="p-1 hover:bg-white hover:text-slate-900 rounded transition-all"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setMapZoom(prev => Math.min(2.0, prev + 0.2))}
                className="p-1 hover:bg-white hover:text-slate-900 rounded transition-all"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Clean minimal vector layout map representation */}
          <div className="h-60 bg-slate-50/50 rounded-xl border border-slate-100 relative overflow-hidden flex items-center justify-center">
            <svg
              viewBox="0 0 350 200"
              className="w-full h-full transition-transform duration-300"
              style={{ transform: `scale(${mapZoom})` }}
            >
              {/* Simplified world background outlines */}
              {/* North America */}
              <path d="M40,50 L90,45 L130,55 L110,95 L65,110 L45,95 Z" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth={1} />
              {/* South America */}
              <path d="M85,115 L115,120 L105,170 L90,190 L75,150 Z" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth={1} />
              {/* Africa */}
              <path d="M150,110 L195,100 L210,135 L190,175 L165,170 Z" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth={1} />
              {/* Eurasia */}
              <path d="M150,45 L220,35 L310,40 L320,85 L280,120 L240,110 L200,90 Z" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth={1} />
              {/* Australia */}
              <path d="M290,150 L330,145 L325,175 L285,170 Z" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth={1} />

              {/* Connecting flight corridors / highlight lines */}
              {selectedRegion && (
                <g>
                  {regionsData.map(r => (
                    r.id === selectedRegion ? (
                      <line
                        key={r.id}
                        x1="180"
                        y1="100"
                        x2={r.x}
                        y2={r.y}
                        stroke={r.color}
                        strokeWidth={1.5}
                        strokeDasharray="4 3"
                        className="animate-pulse"
                      />
                    ) : null
                  ))}
                </g>
              )}

              {/* Interactive Country Pins */}
              {regionsData.map(reg => {
                const isActive = selectedRegion === reg.id;
                return (
                  <g
                    key={reg.id}
                    className="cursor-pointer group"
                    onClick={() => setSelectedRegion(isActive ? null : reg.id)}
                  >
                    {/* Ring aura */}
                    <circle
                      cx={reg.x}
                      cy={reg.y}
                      r={isActive ? 12 : 7}
                      fill={reg.color}
                      fillOpacity={isActive ? 0.35 : 0.15}
                      className="transition-all duration-300 group-hover:scale-125"
                    />
                    {/* Center point */}
                    <circle
                      cx={reg.x}
                      cy={reg.y}
                      r={isActive ? 4.5 : 3.5}
                      fill={reg.color}
                      stroke="#ffffff"
                      strokeWidth={1.5}
                    />
                  </g>
                );
              })}
            </svg>

            {/* Quick Map info banner overlay */}
            <div className="absolute bottom-2.5 left-2.5 right-2.5 bg-white/95 backdrop-blur-sm border border-slate-200/80 p-2 rounded-lg shadow-sm text-[10px] flex justify-between items-center">
              {selectedRegion ? (
                (() => {
                  const r = regionsData.find(x => x.id === selectedRegion);
                  return r ? (
                    <>
                      <span className="font-bold text-slate-800">{r.country} Focus</span>
                      <span className="font-mono text-indigo-600 font-bold">Revenue: {r.rev} ({r.revPct})</span>
                    </>
                  ) : null;
                })()
              ) : (
                <>
                  <span className="text-slate-400 italic">Click on map markers to filter channels</span>
                  <span className="font-bold text-indigo-600 font-mono">5 Channels Active</span>
                </>
              )}
            </div>
          </div>

          <div className="text-center pt-2 text-[10px] text-slate-400 font-medium">
            Active projection relies on geographical distribution metrics.
          </div>
        </div>
      </div>

      {/* Latest reviews segment */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
        <div className="border-b border-slate-100 pb-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Latest reviews</h3>
            <p className="text-[11px] text-slate-500 font-medium">Payment received across all channels</p>
          </div>

          {/* Search and products dropdown filters */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Search Input */}
            <div className="relative">
              <Search className="absolute top-1/2 left-2.5 w-3.5 h-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search reviews..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs placeholder-slate-400 focus:outline-none focus:border-indigo-500 w-44"
              />
            </div>

            {/* Products Filter */}
            <select
              value={productFilter}
              onChange={(e) => setProductFilter(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-lg text-xs px-2.5 py-1.5 text-slate-600 focus:outline-none focus:border-indigo-500"
            >
              <option value="All">All products</option>
              <option value="Fitbit">Fitbit Smartwatch</option>
              <option value="iPhone">iPhone 13</option>
              <option value="MacBook">MacBook Pro</option>
              <option value="iMac">iMac 24"</option>
              <option value="Razer">Razer Kraken</option>
              <option value="PlayStation">PS5 Controller</option>
            </select>
          </div>
        </div>

        {/* High-fidelity Reviews Table */}
        <div className="overflow-x-auto text-xs">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="py-2.5 px-3">Product</th>
                <th className="py-2.5 px-3">Customer</th>
                <th className="py-2.5 px-3">Rating</th>
                <th className="py-2.5 px-3 w-72">Review</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3 text-right">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredReviews.length > 0 ? (
                filteredReviews.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                    {/* Product */}
                    <td className="py-4 px-3 max-w-xs">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.productImg}
                          alt={item.productShort}
                          referrerPolicy="no-referrer"
                          className="w-10 h-10 rounded-lg object-cover bg-slate-100 border border-slate-200 shrink-0"
                        />
                        <span className="font-medium text-slate-800 line-clamp-2 leading-relaxed" title={item.product}>
                          {item.product}
                        </span>
                      </div>
                    </td>

                    {/* Customer */}
                    <td className="py-4 px-3">
                      <div className="flex items-center gap-2">
                        <img
                          src={item.avatar}
                          alt={item.customer}
                          referrerPolicy="no-referrer"
                          className="w-7 h-7 rounded-full object-cover bg-slate-100"
                        />
                        <div>
                          <p className="font-bold text-slate-900 leading-none">{item.customer}</p>
                          <span className="text-[10px] text-slate-400 block mt-0.5">{item.customerEmail}</span>
                        </div>
                      </div>
                    </td>

                    {/* Rating */}
                    <td className="py-4 px-3">
                      <div className="flex items-center gap-0.5 text-amber-400">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${i < item.rating ? 'fill-current' : 'text-slate-200'}`}
                          />
                        ))}
                      </div>
                    </td>

                    {/* Review text */}
                    <td className="py-4 px-3 w-72">
                      <p className="text-slate-600 leading-relaxed font-sans line-clamp-3">
                        {item.review}
                      </p>
                    </td>

                    {/* Status Toggle */}
                    <td className="py-4 px-3">
                      <button
                        onClick={() => handleToggleReviewStatus(item.id)}
                        className={`px-2 py-1 rounded text-[10px] font-bold cursor-pointer transition-colors flex items-center gap-1.5 ${
                          item.status === 'Approved'
                            ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                            : 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                        }`}
                        title="Click to toggle status"
                      >
                        {item.status === 'Approved' ? (
                          <>
                            <CheckCircle className="w-3 h-3 text-emerald-600" /> Approved
                          </>
                        ) : (
                          <>
                            <AlertCircle className="w-3 h-3 text-amber-600" /> Pending
                          </>
                        )}
                      </button>
                    </td>

                    {/* Time */}
                    <td className="py-4 px-3 text-right font-mono text-slate-400 whitespace-nowrap">
                      {item.time}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-400 italic">
                    No reviews found matching the search filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400 font-medium">
          <span>1 to {filteredReviews.length} Items of 15</span>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 border border-slate-200 hover:bg-slate-50 rounded-lg font-bold text-slate-600">
              View all
            </button>
            <button className="flex items-center gap-1 px-3 py-1.5 bg-slate-50 border border-slate-200 hover:bg-slate-100 rounded-lg font-bold text-slate-700">
              Next <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Floating Interactive Chat Demo Widget */}
      <div className="fixed bottom-6 right-6 z-50">
        {!chatOpen ? (
          <button
            onClick={() => setChatOpen(true)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full p-4 shadow-xl hover:scale-105 transition-all flex items-center gap-2 cursor-pointer border border-indigo-500"
          >
            <MessageSquare className="w-5 h-5" />
            <span className="text-xs font-bold pr-1">Chat demo</span>
          </button>
        ) : (
          <div className="bg-white border border-slate-200 rounded-2xl shadow-2xl w-80 md:w-96 overflow-hidden flex flex-col h-[400px] animate-fade-in">
            {/* Chat Header */}
            <div className="bg-indigo-600 text-white px-4 py-3 flex items-center justify-between border-b border-indigo-700">
              <div className="flex items-center gap-2.5">
                <div className="relative">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
                    alt="Eric Avatar"
                    className="w-9 h-9 rounded-full object-cover ring-2 ring-white/20"
                  />
                  <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-400 rounded-full border-2 border-indigo-600" />
                </div>
                <div>
                  <h4 className="text-xs font-black">Eric</h4>
                  <p className="text-[10px] text-indigo-200 leading-none mt-0.5">Corporate Support desk</p>
                </div>
              </div>
              <button
                onClick={() => setChatOpen(false)}
                className="text-white/80 hover:text-white p-1 rounded-lg hover:bg-indigo-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat messages viewport */}
            <div className="flex-1 overflow-y-auto p-3 space-y-3 bg-slate-50 custom-scrollbar text-xs">
              {chatMessages.map((msg) => {
                const isMe = msg.sender === 'You';
                return (
                  <div key={msg.id} className={`flex items-start gap-2 ${isMe ? 'flex-row-reverse' : ''}`}>
                    <img
                      src={msg.avatar}
                      alt={msg.sender}
                      className="w-6 h-6 rounded-full object-cover mt-0.5 shrink-0"
                    />
                    <div className="space-y-1 max-w-[75%]">
                      <div
                        className={`px-3 py-2 rounded-xl leading-relaxed font-sans ${
                          isMe
                            ? 'bg-indigo-600 text-white rounded-tr-none'
                            : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none shadow-sm'
                        }`}
                      >
                        {msg.text}
                      </div>
                      <span className={`text-[9px] text-slate-400 block px-1 ${isMe ? 'text-right' : ''}`}>
                        {msg.time}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Suggested quick questions */}
            <div className="p-2 bg-white border-t border-slate-100 flex flex-wrap gap-1">
              {chatSuggestions.map((sug) => (
                <button
                  key={sug}
                  onClick={() => handleSendMessage(sug)}
                  className="text-[10px] bg-slate-50 border border-slate-200 hover:border-indigo-400 hover:text-indigo-600 hover:bg-indigo-50/50 text-slate-500 font-medium px-2.5 py-1 rounded-md transition-all text-left truncate max-w-full"
                >
                  {sug}
                </button>
              ))}
            </div>

            {/* Input area */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputMessage);
              }}
              className="p-3 bg-white border-t border-slate-200 flex items-center gap-2"
            >
              <input
                type="text"
                placeholder="Write message..."
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                className="flex-1 text-xs px-3 py-2 bg-slate-100 border border-slate-200 focus:outline-none focus:border-indigo-500 focus:bg-white rounded-xl"
              />
              <button
                type="submit"
                disabled={!inputMessage.trim()}
                className="p-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-xl transition-all"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Corporate Dashboard Footer */}
      <footer className="border-t border-slate-200 pt-6 mt-12 flex flex-col sm:flex-row sm:items-center sm:justify-between text-slate-400 text-[11px] font-medium gap-4">
        <div>
          <span>Thank you for creating with </span>
          <span className="font-extrabold text-slate-600">Phoenix Tailwind</span>
          <span> | 2026 © ThemeWagon</span>
        </div>
        <div className="flex items-center gap-2 font-mono">
          <span className="bg-slate-100 px-2 py-0.5 rounded text-slate-500 font-bold">v1.1.0</span>
          <span className="text-slate-300">|</span>
          <span className="hover:text-slate-600 cursor-pointer">Support Documentation</span>
        </div>
      </footer>
    </div>
  );
}
