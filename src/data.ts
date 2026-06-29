import { Product, Order, Customer, Deal, ProjectTask, Email } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'PRD-001',
    name: 'AeroSound Pro Wireless Earbuds',
    category: 'Electronics',
    price: 189.99,
    rating: 4.8,
    stock: 45,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&auto=format&fit=crop&q=60',
    description: 'Active Noise Cancelling wireless earbuds featuring custom audiophile drivers and 36-hour total battery life.',
    reviewsCount: 142
  },
  {
    id: 'PRD-002',
    name: 'Apex Horizon Sports Smartwatch',
    category: 'Wearables',
    price: 249.50,
    rating: 4.6,
    stock: 28,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&auto=format&fit=crop&q=60',
    description: 'Adventure GPS smartwatch with heart-rate tracking, offline mapping, and a durable titanium bezel.',
    reviewsCount: 89
  },
  {
    id: 'PRD-003',
    name: 'Nomad Premium Canvas Backpack',
    category: 'Accessories',
    price: 115.00,
    rating: 4.7,
    stock: 60,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&auto=format&fit=crop&q=60',
    description: 'Weatherproof canvas rucksack with leather accents, dedicated 16-inch laptop pocket, and ergonomic support.',
    reviewsCount: 204
  },
  {
    id: 'PRD-004',
    name: 'Lumina Focus Desk Lamp 2.0',
    category: 'Home Office',
    price: 79.99,
    rating: 4.5,
    stock: 12,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&auto=format&fit=crop&q=60',
    description: 'Smart task light with adjustable color temperatures, integrated wireless charging pad, and hand-gesture controls.',
    reviewsCount: 56
  },
  {
    id: 'PRD-005',
    name: 'Vortex Mechanical Keypad',
    category: 'Electronics',
    price: 145.00,
    rating: 4.9,
    stock: 19,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&auto=format&fit=crop&q=60',
    description: 'Ultra-responsive mechanical gaming keyboard featuring hot-swappable tactile switches and vibrant customizable RGB backlighting.',
    reviewsCount: 312
  }
];

export const INITIAL_ORDERS: Order[] = [
  { id: '#OD-9402', customerName: 'Marcus Aurelius', date: '2026-06-22', status: 'Completed', total: 379.98, itemsCount: 2 },
  { id: '#OD-9401', customerName: 'Sophia Loren', date: '2026-06-22', status: 'Pending', total: 115.00, itemsCount: 1 },
  { id: '#OD-9400', customerName: 'Al Pacino', date: '2026-06-21', status: 'Processing', total: 249.50, itemsCount: 1 },
  { id: '#OD-9399', customerName: 'Elizabeth Taylor', date: '2026-06-20', status: 'Completed', total: 189.99, itemsCount: 1 },
  { id: '#OD-9398', customerName: 'Winston Churchill', date: '2026-06-19', status: 'Cancelled', total: 79.99, itemsCount: 1 }
];

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: 'CST-301',
    name: 'Marcus Aurelius',
    email: 'marcus.philosophy@rome.it',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop&q=60',
    spent: 2490.50,
    ordersCount: 12,
    status: 'Active',
    phone: '+39 06 1234567',
    location: 'Rome, Italy'
  },
  {
    id: 'CST-302',
    name: 'Sophia Loren',
    email: 'sophia@loren.com',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=60',
    spent: 890.00,
    ordersCount: 4,
    status: 'Active',
    phone: '+39 081 7654321',
    location: 'Naples, Italy'
  },
  {
    id: 'CST-303',
    name: 'Al Pacino',
    email: 'al.theboss@pacino.net',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&auto=format&fit=crop&q=60',
    spent: 1540.00,
    ordersCount: 7,
    status: 'Active',
    phone: '+1 (555) 301-8402',
    location: 'New York, USA'
  },
  {
    id: 'CST-304',
    name: 'Elizabeth Taylor',
    email: 'liz@diamonds.co.uk',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=60',
    spent: 4320.00,
    ordersCount: 18,
    status: 'Active',
    phone: '+44 20 7946 0958',
    location: 'London, UK'
  },
  {
    id: 'CST-305',
    name: 'Winston Churchill',
    email: 'winston@parliament.gov.uk',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&auto=format&fit=crop&q=60',
    spent: 79.99,
    ordersCount: 1,
    status: 'Inactive',
    phone: '+44 20 7946 0233',
    location: 'Kent, UK'
  }
];

export const INITIAL_DEALS: Deal[] = [
  { id: 'DL-501', title: 'Enterprise License', company: 'Acme Corp', value: 45000, stage: 'Negotiation', probability: 80, closingDate: '2026-07-15' },
  { id: 'DL-502', title: 'Consulting Contract', company: 'Stark Industries', value: 25000, stage: 'Proposal', probability: 60, closingDate: '2026-08-01' },
  { id: 'DL-503', title: 'SaaS Expansion Pack', company: 'Wayne Enterprises', value: 12000, stage: 'Won', probability: 100, closingDate: '2026-06-18' },
  { id: 'DL-504', title: 'API Integration Project', company: 'LexCorp', value: 35000, stage: 'Contacted', probability: 30, closingDate: '2026-09-10' },
  { id: 'DL-505', title: 'Cyber Security Upgrade', company: 'Tyrell Corp', value: 62000, stage: 'Lead', probability: 10, closingDate: '2026-10-22' }
];

export const INITIAL_TASKS: ProjectTask[] = [
  {
    id: 'TSK-101',
    title: 'Design Checkout Landing Layout',
    description: 'Create high-fidelity wireframes and responsive layouts for the checkout funnel, integrating mobile-first constraints.',
    priority: 'High',
    status: 'In Progress',
    assignee: { name: 'Sophia Loren', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=60' },
    dueDate: '2026-06-25'
  },
  {
    id: 'TSK-102',
    title: 'Migrate State Engine to Context',
    description: 'Consolidate multiple micro-states in local storage into a single robust provider pattern for faster load cycles.',
    priority: 'Medium',
    status: 'Todo',
    assignee: { name: 'Marcus Aurelius', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop&q=60' },
    dueDate: '2026-06-29'
  },
  {
    id: 'TSK-103',
    title: 'Conduct Refund Security Audit',
    description: 'Verify permissions and multi-factor triggers for merchant-side manual transaction reversals.',
    priority: 'High',
    status: 'Review',
    assignee: { name: 'Al Pacino', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&auto=format&fit=crop&q=60' },
    dueDate: '2026-06-24'
  },
  {
    id: 'TSK-104',
    title: 'Optimize Image Loading Paths',
    description: 'Utilize next-gen formats and lazy boundaries across catalog elements.',
    priority: 'Low',
    status: 'Done',
    assignee: { name: 'Elizabeth Taylor', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=60' },
    dueDate: '2026-06-18'
  }
];

export const INITIAL_EMAILS: Email[] = [
  {
    id: 'EM-1',
    from: 'Winston Churchill',
    fromEmail: 'winston@parliament.gov.uk',
    subject: 'Action Required: Budget Forecast Approvals',
    body: 'Greetings team,\n\nWe need to review and lock in the Q3 and Q4 projection figures by tomorrow noon. Let me know if there are any updates to the supply chain multipliers.\n\nWarm regards,\nWinston',
    date: '10:42 AM',
    isRead: false,
    isStarred: true,
    folder: 'inbox'
  },
  {
    id: 'EM-2',
    from: 'Sophia Loren',
    fromEmail: 'sophia@loren.com',
    subject: 'Feedback regarding sound quality in soundbars',
    body: 'Hi Support,\n\nI received the wireless earbuds yesterday, and they sound incredible. Are there any custom equalizer apps that you suggest for optimizing vocal details?\n\nSincerely,\nSophia',
    date: 'Yesterday',
    isRead: true,
    isStarred: false,
    folder: 'inbox'
  },
  {
    id: 'EM-3',
    from: 'Stark Admin Portal',
    fromEmail: 'no-reply@starkindustries.com',
    subject: 'API Token Rotated Successfully',
    body: 'The security system has automatically rotated your access keys for the CRM Leads sync daemon. Please update your environment vaults before midnight.',
    date: 'June 21',
    isRead: true,
    isStarred: false,
    folder: 'inbox'
  }
];

export const INITIAL_STOCKS = [
  { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 178.45, change: 1.84, changePercent: 1.04, history: [172, 174, 173, 175, 178, 176, 178.45] },
  { symbol: 'AAPL', name: 'Apple Inc.', price: 214.32, change: -2.15, changePercent: -0.99, history: [218, 216, 217, 215, 214, 215, 214.32] },
  { symbol: 'NVDA', name: 'NVIDIA Corporation', price: 127.40, change: 5.12, changePercent: 4.19, history: [115, 118, 120, 122, 124, 125, 127.4] },
  { symbol: 'TSLA', name: 'Tesla Inc.', price: 187.50, change: -4.30, changePercent: -2.24, history: [195, 192, 194, 190, 189, 188, 187.5] },
  { symbol: 'AMZN', name: 'Amazon.com, Inc.', price: 189.08, change: 0.76, changePercent: 0.40, history: [185, 186, 187, 188, 188.5, 189, 189.08] }
];

export const INITIAL_HOTELS = [
  { id: 'HTL-1', name: 'Grand Pantheon Luxury Resort', location: 'Rome, Italy', price: 340, rating: 4.9, image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&auto=format&fit=crop&q=60' },
  { id: 'HTL-2', name: 'The Venetian Palace Suites', location: 'Venice, Italy', price: 420, rating: 4.8, image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&auto=format&fit=crop&q=60' },
  { id: 'HTL-3', name: 'Riviera Cliffs Boutique Inn', location: 'Amalfi, Italy', price: 290, rating: 4.7, image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=400&auto=format&fit=crop&q=60' }
];

export const INITIAL_FLIGHTS = [
  { id: 'FLT-1', airline: 'RomeAirways', route: 'JFK ➔ FCO', price: 680, duration: '8h 15m', departure: '14:20' },
  { id: 'FLT-2', airline: 'Lufthansa', route: 'LHR ➔ FCO', price: 210, duration: '2h 40m', departure: '09:05' },
  { id: 'FLT-3', airline: 'Alitalia', route: 'CDG ➔ NAP', price: 185, duration: '2h 10m', departure: '18:40' }
];

export const INITIAL_TRIPS = [
  { id: 'TRP-1', title: 'Classical Roman Adventure', duration: '7 Days', price: 1250, image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=400&auto=format&fit=crop&q=60', locations: ['Colosseum', 'Vatican', 'Trevi Fountain'] },
  { id: 'TRP-2', title: 'Amalfi Coast Scenic Hideaway', duration: '5 Days', price: 980, image: 'https://images.unsplash.com/photo-1486082531619-f268b3aa0111?w=400&auto=format&fit=crop&q=60', locations: ['Positano', 'Ravello', 'Capri Island'] },
  { id: 'TRP-3', title: 'Tuscan Vineyard & Culture Tour', duration: '6 Days', price: 1100, image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=400&auto=format&fit=crop&q=60', locations: ['Florence', 'Siena', 'San Gimignano'] }
];

export const MOCK_NOTIFICATIONS = [
  { id: 'nt-1', title: 'New order completed', desc: 'Order #OD-9402 total of $379.98', time: '5m ago', type: 'success' },
  { id: 'nt-2', title: 'CRM Stage updated', desc: 'Stark Consulting moved to Proposal', time: '12m ago', type: 'info' },
  { id: 'nt-3', title: 'Stock watch threshold', desc: 'NVDA reached high price of $127.40', time: '1h ago', type: 'warning' },
  { id: 'nt-4', title: 'Security audit flag', desc: 'Marcus Aurelius IP changed from Rome to London', time: '3h ago', type: 'danger' }
];
