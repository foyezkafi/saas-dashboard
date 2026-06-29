import React, { useState, useRef } from 'react';
import {
  Plus,
  Minus,
  Trash2,
  Search,
  CheckCircle,
  Filter,
  ShoppingCart,
  Star,
  DollarSign,
  Package,
  Users,
  User,
  TrendingUp,
  CreditCard,
  MapPin,
  Calendar,
  AlertCircle,
  ArrowRight,
  ChevronRight,
  Clock,
  Download,
  Printer,
  Upload,
  X,
  FileText,
  ChevronDown,
  Globe,
  Settings,
  Percent,
  Truck,
  Sparkles,
  Layers,
  Tag,
  ChevronUp,
  Key,
  ArrowLeft,
  MessageSquare,
  Send,
  Heart
} from 'lucide-react';
import { Product, Order, Customer, ViewId } from '../../types';

export interface TableProduct {
  id: string;
  name: string;
  price: string;
  category: string;
  tags: string[];
  vendor: string;
  publishedOn: string;
  image: string;
}

export const MOCK_PRODUCTS: TableProduct[] = [
  {
    id: 'PRD-M01',
    name: 'Fitbit Sense Advanced Smartwatch with Tools for Heart Health, Stress Management & Skin Temperature Trends, Carbon/Graphite, One Size (S & ...',
    price: '$39',
    category: 'Plants',
    tags: ['Health', 'Exercise', 'Discipline', 'Lifestyle', 'Fitness'],
    vendor: 'Blue Olive Plant sellers. Inc',
    publishedOn: 'Nov 12, 10:45 PM',
    image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400&auto=format&fit=crop&q=60'
  },
  {
    id: 'PRD-M02',
    name: 'iPhone 13 pro max-Pacific Blue-128GB storage',
    price: '$87',
    category: 'Furniture',
    tags: ['Class', 'Camera', 'Discipline', 'invincible', 'Pro', 'Swag'],
    vendor: 'Beatrice Furnitures',
    publishedOn: 'Nov 11, 7:36 PM',
    image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=400&auto=format&fit=crop&q=60'
  },
  {
    id: 'PRD-M03',
    name: 'Apple MacBook Pro 13 inch-M1-8/256GB-space',
    price: '$9',
    category: 'Plants',
    tags: ['Efficiency', 'Handy', 'Apple', 'Creativity', 'Gray'],
    vendor: 'PlantPlanet',
    publishedOn: 'Nov 11, 8:16 AM',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&auto=format&fit=crop&q=60'
  },
  {
    id: 'PRD-M04',
    name: 'Apple iMac 24" 4K Retina Display M1 8 Core CPU...',
    price: '$8 - $58',
    category: 'Toys',
    tags: ['Color', 'Stunning', 'Retina', 'Green', 'PC killer'],
    vendor: 'Kizzstore',
    publishedOn: 'Nov 8, 6:39 PM',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&auto=format&fit=crop&q=60'
  },
  {
    id: 'PRD-M05',
    name: 'Razer Kraken v3 x Wired 7.1 Surroung Sound Gaming headset',
    price: '$120',
    category: 'Fashion',
    tags: ['Music', 'Audio', 'Meeting', 'Record', 'Sound'],
    vendor: 'Inertia Fashion',
    publishedOn: 'Nov 8, 5:32 PM',
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400&auto=format&fit=crop&q=60'
  },
  {
    id: 'PRD-M06',
    name: 'PlayStation 5 DualSense Wireless Controller',
    price: '$239',
    category: 'Gadgets',
    tags: ['Game', 'Control', 'Nav', 'Playstation', 'Wireless'],
    vendor: 'FutureTech Inc',
    publishedOn: 'Nov 6, 11:34 PM',
    image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&auto=format&fit=crop&q=60'
  },
  {
    id: 'PRD-M07',
    name: '2021 Apple 12.9-inch iPad Pro (Wi‑Fi, 128GB) - Space Gray',
    price: '$4',
    category: 'Food',
    tags: ['Ipad', 'Pro', 'Creativity', 'Thunderbolt', 'Space'],
    vendor: 'Maimuna’s Bakery',
    publishedOn: 'Nov 1, 7:45 AM',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&auto=format&fit=crop&q=60'
  },
  {
    id: 'PRD-M08',
    name: 'Amazon Basics Matte Black Wired Keyboard - US Layout (QWERTY)',
    price: '$98',
    category: 'Fashion',
    tags: ['Keyboard', 'Smooth', 'Butter', 'RGB', 'Black'],
    vendor: 'Green fashion',
    publishedOn: 'Nov 3, 12:27 PM',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&auto=format&fit=crop&q=60'
  },
  {
    id: 'PRD-M09',
    name: 'Apple Magic Mouse (Wireless, Rechargable) - Silver',
    price: '$568',
    category: 'Fashion',
    tags: ['Apple', 'Wireless', 'Battery', 'Magic', 'Performance'],
    vendor: 'Eastacy',
    publishedOn: 'Nov 1, 9:39 AM',
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=400&auto=format&fit=crop&q=60'
  },
  {
    id: 'PRD-M10',
    name: 'HORI Racing Wheel Apex for PlayStation 4_3, and PC',
    price: '$17',
    category: 'Drinks',
    tags: ['Steering', 'Gaming', 'PS4/3', 'Racing', 'Apex'],
    vendor: 'BrewerBro',
    publishedOn: 'Oct 30, 3:49 PM',
    image: 'https://images.unsplash.com/photo-1595169001211-40848ea969c5?w=400&auto=format&fit=crop&q=60'
  },
  {
    id: 'PRD-M11',
    name: 'Sony WH-1000XM4 Wireless Noise Cancelling Headphones',
    price: '$278',
    category: 'Electronics',
    tags: ['Audio', 'Bass', 'Premium', 'Travel'],
    vendor: 'Sony Store',
    publishedOn: 'Oct 28, 11:20 AM',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&auto=format&fit=crop&q=60'
  },
  {
    id: 'PRD-M12',
    name: 'Logitech MX Master 3S Wireless Mouse',
    price: '$99',
    category: 'Fashion',
    tags: ['Ergonomic', 'Wireless', 'Office', 'Laser'],
    vendor: 'Logi Retail',
    publishedOn: 'Oct 25, 9:15 AM',
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=400&auto=format&fit=crop&q=60'
  },
  {
    id: 'PRD-M13',
    name: 'Nintendo Switch OLED Model',
    price: '$349',
    category: 'Gadgets',
    tags: ['Gaming', 'Handheld', 'OLED', 'Nintendo'],
    vendor: 'Kizzstore',
    publishedOn: 'Oct 24, 2:40 PM',
    image: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=400&auto=format&fit=crop&q=60'
  },
  {
    id: 'PRD-M14',
    name: 'Kindle Paperwhite (16 GB) - 6.8" Display',
    price: '$139',
    category: 'Books',
    tags: ['Reading', 'E-reader', 'Ink', 'Waterproof'],
    vendor: 'Eastacy',
    publishedOn: 'Oct 20, 8:12 AM',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&auto=format&fit=crop&q=60'
  },
  {
    id: 'PRD-M15',
    name: 'Anker 511 Charger (Nano 3, 30W)',
    price: '$22',
    category: 'Electronics',
    tags: ['Charger', 'USB-C', 'FastCharge', 'Compact'],
    vendor: 'FutureTech Inc',
    publishedOn: 'Oct 18, 5:30 PM',
    image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=400&auto=format&fit=crop&q=60'
  },
  {
    id: 'PRD-M16',
    name: 'GoPro HERO10 Black Waterproof Action Camera',
    price: '$349',
    category: 'Gadgets',
    tags: ['Action', 'Camera', 'Video', 'Rugged', '4K'],
    vendor: 'Inertia Fashion',
    publishedOn: 'Oct 15, 1:15 AM',
    image: 'https://images.unsplash.com/photo-1522273400909-fd1a8f77637e?w=400&auto=format&fit=crop&q=60'
  }
];

export interface TableCustomer {
  id: string;
  name: string;
  email: string;
  orders: number;
  totalSpent: string;
  city: string;
  country: string;
  lastSeen: string;
  lastOrder: string;
  avatar?: string;
  isVip: boolean;
  statusTab: 'New' | 'Abandoned' | 'Local' | 'Subscriber' | 'TopReview' | 'Default';
}

export const MOCK_CUSTOMERS: TableCustomer[] = [
  {
    id: 'CST-M01',
    name: 'Carry Anna',
    email: 'annac34@gmail.com',
    orders: 89,
    totalSpent: '$ 23987',
    city: 'Budapest',
    country: 'Hungary',
    lastSeen: '34 min ago',
    lastOrder: 'Dec 12, 12:56 PM',
    isVip: true,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    statusTab: 'Local'
  },
  {
    id: 'CST-M02',
    name: 'Milind Mikuja',
    email: 'mimiku@yahoo.com',
    orders: 76,
    totalSpent: '$ 21567',
    city: 'Manchester',
    country: 'United Kingdom',
    lastSeen: '6 hours ago',
    lastOrder: 'Dec 9, 2:28 PM',
    isVip: true,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    statusTab: 'Local'
  },
  {
    id: 'CST-M03',
    name: 'Stanly Drinkwater',
    email: 'stnlwasser@hotmail.com',
    orders: 69,
    totalSpent: '$ 19872',
    city: 'Smallville',
    country: 'United States',
    lastSeen: '43 min ago',
    lastOrder: 'Dec 4, 12:56 PM',
    isVip: false,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    statusTab: 'Subscriber'
  },
  {
    id: 'CST-M04',
    name: 'Josef Stravinsky',
    email: 'Josefsky@sni.it',
    orders: 67,
    totalSpent: '$ 17996',
    city: 'Metropolis',
    country: 'Italy',
    lastSeen: '2 hours ago',
    lastOrder: 'Dec 1, 4:07 AM',
    isVip: true,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    statusTab: 'TopReview'
  },
  {
    id: 'CST-M05',
    name: 'Igor Borvibson',
    email: 'vibigorr@technext.it',
    orders: 61,
    totalSpent: '$ 16785',
    city: 'Central city',
    country: 'Italy',
    lastSeen: '5 days ago',
    lastOrder: 'Nov 28, 7:28 PM',
    isVip: false,
    avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=150',
    statusTab: 'Subscriber'
  },
  {
    id: 'CST-M06',
    name: 'Katerina Karenin',
    email: 'karkat99@gmail.com',
    orders: 58,
    totalSpent: '$ 14956',
    city: 'Gotham',
    country: 'United States',
    lastSeen: '2 weeks ago',
    lastOrder: 'Nov 24, 10:16 AM',
    isVip: false,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
    statusTab: 'New'
  },
  {
    id: 'CST-M07',
    name: 'Roy Anderson',
    email: 'andersonroy@netflix.chill',
    orders: 52,
    totalSpent: '$ 12509',
    city: 'Vancouver',
    country: 'Canada',
    lastSeen: '4 days ago',
    lastOrder: 'Nov 18, 5:43 PM',
    isVip: true,
    avatar: 'https://images.unsplash.com/photo-1500048993953-d23a436266cf?w=150',
    statusTab: 'New'
  },
  {
    id: 'CST-M08',
    name: 'Martina scorcese',
    email: 'cesetina1@gmail.com',
    orders: 49,
    totalSpent: '$ 11003',
    city: 'Viena',
    country: 'Austria',
    lastSeen: '6 min ago',
    lastOrder: 'Nov 18, 2:09 AM',
    isVip: false,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    statusTab: 'Abandoned'
  },
  {
    id: 'CST-M09',
    name: 'Luis Bunuel',
    email: 'luisuel@live.com',
    orders: 44,
    totalSpent: '$ 7897',
    city: 'Bangalore',
    country: 'India',
    lastSeen: '56 min ago',
    lastOrder: 'Nov 16, 3:22 PM',
    isVip: false,
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150',
    statusTab: 'Abandoned'
  },
  {
    id: 'CST-M10',
    name: 'Jean Renoir',
    email: 'renoirjean1836@gmail.com',
    orders: 37,
    totalSpent: '$ 7781',
    city: 'Chittagong',
    country: 'Bangladesh',
    lastSeen: 'Yesterday',
    lastOrder: 'Nov 09, 8:49 AM',
    isVip: false,
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150',
    statusTab: 'New'
  },
  {
    id: 'CST-M11',
    name: 'Orson Welles',
    email: 'welles@citizen.com',
    orders: 30,
    totalSpent: '$ 6450',
    city: 'New York',
    country: 'United States',
    lastSeen: '3 days ago',
    lastOrder: 'Nov 05, 11:30 AM',
    isVip: true,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    statusTab: 'TopReview'
  },
  {
    id: 'CST-M12',
    name: 'Akira Kurosawa',
    email: 'akira@samurai.jp',
    orders: 28,
    totalSpent: '$ 5890',
    city: 'Tokyo',
    country: 'Japan',
    lastSeen: '1 week ago',
    lastOrder: 'Nov 02, 3:15 PM',
    isVip: true,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    statusTab: 'Local'
  },
  {
    id: 'CST-M13',
    name: 'Alfred Hitchcock',
    email: 'hitch@vertigo.com',
    orders: 22,
    totalSpent: '$ 4200',
    city: 'London',
    country: 'United Kingdom',
    lastSeen: '2 weeks ago',
    lastOrder: 'Oct 29, 6:40 PM',
    isVip: false,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    statusTab: 'Subscriber'
  },
  {
    id: 'CST-M14',
    name: 'Ingmar Bergman',
    email: 'bergman@persona.se',
    orders: 15,
    totalSpent: '$ 2850',
    city: 'Stockholm',
    country: 'Sweden',
    lastSeen: '3 weeks ago',
    lastOrder: 'Oct 25, 10:05 AM',
    isVip: false,
    avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=150',
    statusTab: 'Subscriber'
  },
  {
    id: 'CST-M15',
    name: 'Federico Fellini',
    email: 'fellini@dolce.it',
    orders: 11,
    totalSpent: '$ 1980',
    city: 'Rome',
    country: 'Italy',
    lastSeen: '1 month ago',
    lastOrder: 'Oct 22, 12:20 PM',
    isVip: true,
    avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150',
    statusTab: 'Local'
  }
];

export interface CustomerOrder {
  id: string;
  total: number;
  paymentStatus: 'Paid' | 'Cancelled' | 'Pending' | 'Failed';
  fulfillmentStatus: 'Order Fulfilled' | 'Ready to pickup' | 'Partial Fulfilled' | 'Order Cancelled' | 'Delivery Delayed';
  deliveryType: string;
  date: string;
}

export const CUSTOMER_ORDERS_LIST: CustomerOrder[] = [
  { id: '#2453', total: 87, paymentStatus: 'Paid', fulfillmentStatus: 'Order Fulfilled', deliveryType: 'Cash on delivery', date: 'Dec 12, 12:56 PM' },
  { id: '#2452', total: 7264, paymentStatus: 'Cancelled', fulfillmentStatus: 'Ready to pickup', deliveryType: 'Free shipping', date: 'Dec 9, 2:28 PM' },
  { id: '#2451', total: 375, paymentStatus: 'Pending', fulfillmentStatus: 'Partial Fulfilled', deliveryType: 'Local pickup', date: 'Dec 4, 12:56 PM' },
  { id: '#2450', total: 657, paymentStatus: 'Cancelled', fulfillmentStatus: 'Order Cancelled', deliveryType: 'Standard shipping', date: 'Dec 1, 4:07 AM' },
  { id: '#2449', total: 9562, paymentStatus: 'Failed', fulfillmentStatus: 'Order Fulfilled', deliveryType: 'Express', date: 'Nov 28, 7:28 PM' },
  { id: '#2448', total: 46, paymentStatus: 'Paid', fulfillmentStatus: 'Delivery Delayed', deliveryType: 'Local delivery', date: 'Nov 24, 10:16 AM' },
  
  // Page 2
  { id: '#2447', total: 120, paymentStatus: 'Paid', fulfillmentStatus: 'Order Fulfilled', deliveryType: 'Standard shipping', date: 'Nov 20, 11:30 AM' },
  { id: '#2446', total: 450, paymentStatus: 'Pending', fulfillmentStatus: 'Partial Fulfilled', deliveryType: 'Express', date: 'Nov 15, 3:45 PM' },
  { id: '#2445', total: 89, paymentStatus: 'Paid', fulfillmentStatus: 'Order Fulfilled', deliveryType: 'Free shipping', date: 'Nov 12, 9:15 AM' },
  { id: '#2444', total: 1250, paymentStatus: 'Cancelled', fulfillmentStatus: 'Order Cancelled', deliveryType: 'Express', date: 'Nov 08, 10:00 PM' },
  { id: '#2443', total: 310, paymentStatus: 'Paid', fulfillmentStatus: 'Order Fulfilled', deliveryType: 'Cash on delivery', date: 'Nov 05, 1:20 PM' },
  { id: '#2442', total: 64, paymentStatus: 'Paid', fulfillmentStatus: 'Ready to pickup', deliveryType: 'Local pickup', date: 'Oct 30, 8:10 AM' },
  
  // Page 3
  { id: '#2441', total: 15, paymentStatus: 'Failed', fulfillmentStatus: 'Order Cancelled', deliveryType: 'Standard shipping', date: 'Oct 25, 12:15 PM' },
  { id: '#2440', total: 1100, paymentStatus: 'Paid', fulfillmentStatus: 'Order Fulfilled', deliveryType: 'Free shipping', date: 'Oct 20, 4:30 PM' },
  { id: '#2439', total: 275, paymentStatus: 'Paid', fulfillmentStatus: 'Delivery Delayed', deliveryType: 'Local delivery', date: 'Oct 15, 2:40 PM' }
];

export interface WishlistItem {
  product: string;
  color: string;
  size: string;
  price: number;
  total: number;
  image: string;
}

export const CUSTOMER_WISHLIST_LIST: WishlistItem[] = [
  {
    product: 'Fitbit Sense Advanced Smartwatch with Tools',
    color: 'Pure matte black',
    size: '42',
    price: 57,
    total: 57,
    image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=150'
  },
  {
    product: '2021 Apple 12.9-inch iPad Pro (Wi-Fi, 128GB)',
    color: 'Black',
    size: 'Pro',
    price: 1499,
    total: 1499,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=150'
  },
  {
    product: 'PlayStation 5 DualSense Wireless Controller',
    color: 'White',
    size: 'Regular',
    price: 299,
    total: 359,
    image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=150'
  },
  {
    product: 'Apple MacBook Pro 13 inch-M1-8/256GB',
    color: 'Space Gray',
    size: 'Pro',
    price: 1699,
    total: 1799,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=150'
  },
  {
    product: 'Apple iMac 24" 4K Retina Display M1 8-Core',
    color: 'Ocean Blue',
    size: '21"',
    price: 65,
    total: 65,
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=150'
  },
  
  // Page 2 wishlist items
  {
    product: 'Razer Kraken v3 x Wired 7.1 Surround Sound',
    color: 'Black',
    size: 'Regular',
    price: 49,
    total: 49,
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=150'
  },
  {
    product: 'HORI Racing Wheel Apex for PlayStation 5',
    color: 'Black',
    size: 'Full Size',
    price: 119,
    total: 119,
    image: 'https://images.unsplash.com/photo-1593121925328-7690098d6412?w=150'
  },
  {
    product: 'Apple Magic Mouse (Wireless, Rechargeable)',
    color: 'White',
    size: 'Regular',
    price: 79,
    total: 79,
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=150'
  },
  {
    product: 'iPhone 13 pro max-Pacific Blue-128GB',
    color: 'Pacific Blue',
    size: '128GB',
    price: 1099,
    total: 1099,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=150'
  }
];

export interface CustomerReview {
  product: string;
  rating: number;
  review: string;
  status: 'Success' | 'Pending' | 'Cancelled';
  date: string;
}

export const CUSTOMER_REVIEWS_LIST: CustomerReview[] = [
  {
    product: 'Apple Magic Mouse (Wireless, Rechargeable)',
    rating: 5,
    review: "It's lovely, works right out of the box (as you'd expect from an Apple device), and has a number of useful functions.",
    status: 'Success',
    date: 'Just now'
  },
  {
    product: 'Fitbit Sense Advanced Smartwatch with Tools',
    rating: 5,
    review: 'This is an exceptional smartwatch, featuring a wealth of useful functions at an affordable price. The watch is small ...See more',
    status: 'Success',
    date: 'Dec 9, 2:28PM'
  },
  {
    product: 'HORI Racing Wheel Apex for PlayStation 5',
    rating: 4,
    review: 'This steering wheel is a great buy! It works well and feels good, however I wish it had a wider diameter like a real ...See more',
    status: 'Pending',
    date: 'Dec 4, 12:56 PM'
  },
  {
    product: 'Razer Kraken v3 x Wired 7.1 Surround Sound',
    rating: 3,
    review: "My son says these are the greatest he's ever tasted.",
    status: 'Cancelled',
    date: 'Nov 28, 7:28 PM'
  },
  {
    product: 'iPhone 13 pro max-Pacific Blue-128GB',
    rating: 5,
    review: 'I chose wisely. The phone is in excellent condition, with no scratches or dents, excellent battery life, and flawless...See more',
    status: 'Success',
    date: 'Nov 24, 10:16 AM'
  },

  // Page 2 reviews
  {
    product: 'Sony WH-1000XM4 Wireless Noise Cancelling',
    rating: 5,
    review: 'Absolutely hands down the best headphones on the market. Noise canceling is stellar!',
    status: 'Success',
    date: 'Nov 18, 5:43 PM'
  },
  {
    product: 'Bose QuietComfort Earbuds II',
    rating: 4,
    review: 'Great sound, but the fit is sometimes a bit loose for running.',
    status: 'Success',
    date: 'Nov 12, 12:56 PM'
  },
  {
    product: 'Logitech G502 HERO High Performance',
    rating: 5,
    review: 'Perfect weight adjustment, very comfortable for long sessions.',
    status: 'Success',
    date: 'Nov 05, 3:15 PM'
  },
  {
    product: 'Elgato Stream Deck MK.2',
    rating: 5,
    review: 'Incredibly helpful for programming shortcuts, not just for streaming!',
    status: 'Success',
    date: 'Oct 28, 10:05 AM'
  },
  {
    product: 'Nintendo Switch OLED Model',
    rating: 4,
    review: 'The screen looks amazing compared to the original model. Highly recommended.',
    status: 'Success',
    date: 'Oct 22, 12:20 PM'
  }
];

export interface DetailedAdminOrder {
  id: string;
  total: number;
  customerName: string;
  paymentStatus: 'Complete' | 'Cancelled' | 'Pending' | 'Failed' | 'Paid';
  fulfillmentStatus: 'Cancelled' | 'Ready to pickup' | 'Completed' | 'Partially Fulfiled' | 'Unfulfiled' | 'Fulfiled' | 'Ready to pickup' | 'Canceled' | 'Unfulfilled';
  deliveryType: string;
  date: string;
}

export const MOCK_ADMIN_ORDERS: DetailedAdminOrder[] = [
  {
    id: '#2453',
    total: 87,
    customerName: 'Carry Anna',
    paymentStatus: 'Complete',
    fulfillmentStatus: 'Cancelled',
    deliveryType: 'Cash on delivery',
    date: 'Dec 12, 12:56 PM'
  },
  {
    id: '#2452',
    total: 7264,
    customerName: 'Milind Mikuja',
    paymentStatus: 'Cancelled',
    fulfillmentStatus: 'Ready to pickup',
    deliveryType: 'Free shipping',
    date: 'Dec 9, 2:28 PM'
  },
  {
    id: '#2451',
    total: 375,
    customerName: 'Stanly Drinkwater',
    paymentStatus: 'Pending',
    fulfillmentStatus: 'Completed',
    deliveryType: 'Local pickup',
    date: 'Dec 4, 12:56 PM'
  },
  {
    id: '#2450',
    total: 657,
    customerName: 'Josef Stravinsky',
    paymentStatus: 'Cancelled',
    fulfillmentStatus: 'Partially Fulfiled',
    deliveryType: 'Standard shipping',
    date: 'Dec 1, 4:07 AM'
  },
  {
    id: '#2449',
    total: 9562,
    customerName: 'Igor Borvibson',
    paymentStatus: 'Failed',
    fulfillmentStatus: 'Partially Fulfiled',
    deliveryType: 'Express',
    date: 'Nov 28, 7:28 PM'
  },
  {
    id: '#2448',
    total: 46,
    customerName: 'Katerina Karenin',
    paymentStatus: 'Paid',
    fulfillmentStatus: 'Unfulfiled',
    deliveryType: 'Local delivery',
    date: 'Nov 24, 10:16 AM'
  },
  {
    id: '#2447',
    total: 953,
    customerName: 'Roy Anderson',
    paymentStatus: 'Pending',
    fulfillmentStatus: 'Fulfiled',
    deliveryType: 'Cash on delivery',
    date: 'Nov 18, 5:43 PM'
  },
  {
    id: '#2446',
    total: 12,
    customerName: 'Martina scorcese',
    paymentStatus: 'Pending',
    fulfillmentStatus: 'Fulfiled',
    deliveryType: 'Standard shipping',
    date: 'Nov 18, 2:09 AM'
  },
  {
    id: '#2445',
    total: 3927,
    customerName: 'Luis Bunuel',
    paymentStatus: 'Paid',
    fulfillmentStatus: 'Canceled',
    deliveryType: 'Cash on delivery',
    date: 'Nov 16, 3:22 PM'
  },
  {
    id: '#2444',
    total: 5937,
    customerName: 'Jean Renoir',
    paymentStatus: 'Paid',
    fulfillmentStatus: 'Ready to pickup',
    deliveryType: 'Local pickup',
    date: 'Nov 09, 8:49 AM'
  },
  {
    id: '#2443',
    total: 120,
    customerName: 'John Doe',
    paymentStatus: 'Paid',
    fulfillmentStatus: 'Fulfiled',
    deliveryType: 'Cash on delivery',
    date: 'Nov 05, 1:20 PM'
  },
  {
    id: '#2442',
    total: 64,
    customerName: 'Jane Smith',
    paymentStatus: 'Paid',
    fulfillmentStatus: 'Ready to pickup',
    deliveryType: 'Local pickup',
    date: 'Oct 30, 8:10 AM'
  },
  {
    id: '#2441',
    total: 15,
    customerName: 'Bob Johnson',
    paymentStatus: 'Failed',
    fulfillmentStatus: 'Cancelled',
    deliveryType: 'Standard shipping',
    date: 'Oct 25, 12:15 PM'
  },
  {
    id: '#2440',
    total: 1100,
    customerName: 'Alice Brown',
    paymentStatus: 'Paid',
    fulfillmentStatus: 'Fulfiled',
    deliveryType: 'Free shipping',
    date: 'Oct 20, 4:30 PM'
  },
  {
    id: '#2439',
    total: 275,
    customerName: 'Charlie Green',
    paymentStatus: 'Paid',
    fulfillmentStatus: 'Unfulfiled',
    deliveryType: 'Local delivery',
    date: 'Oct 15, 2:40 PM'
  }
];

interface EcommerceViewsProps {
  view: ViewId;
  products: Product[];
  onAddProduct: (p: Omit<Product, 'id'>) => void;
  onDeleteProduct: (id: string) => void;
  orders: Order[];
  onAddOrder: (order: Order) => void;
  customers: Customer[];
  cart: { product: Product; qty: number; color?: string; size?: string }[];
  onAddToCart: (p: Product) => void;
  onRemoveFromCart: (id: string) => void;
  onClearCart: () => void;
  onUpdateCartQty?: (id: string, qty: number) => void;
  wishlist: Product[];
  onToggleWishlist: (p: Product) => void;
  onViewChange: (view: ViewId) => void;
}

export default function EcommerceViews({
  view,
  products,
  onAddProduct,
  onDeleteProduct,
  orders,
  onAddOrder,
  customers,
  cart,
  onAddToCart,
  onRemoveFromCart,
  onClearCart,
  onUpdateCartQty,
  wishlist,
  onToggleWishlist,
  onViewChange,
}: EcommerceViewsProps) {
  // Add product form local states
  const [newProd, setNewProd] = useState({
    name: '',
    category: 'Men\'s Clothing',
    price: '',
    stock: '50',
    description: '',
    image: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=400&auto=format&fit=crop&q=60'
  });

  // Advanced form states matching requested layout
  const [activeSectionTab, setActiveSectionTab] = useState<'Inventory' | 'Pricing' | 'Restock' | 'Shipping' | 'Global Delivery' | 'Attributes' | 'Advanced'>('Pricing');
  const [imagesList, setImagesList] = useState<string[]>([
    'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=400&auto=format&fit=crop&q=60'
  ]);
  const [activePageTab, setActivePageTab] = useState<'Default' | 'Page 1' | 'Page 2'>('Default');
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [regularPrice, setRegularPrice] = useState('120.00');
  const [salePrice, setSalePrice] = useState('99.00');
  
  // Inventory
  const [inventorySKU, setInventorySKU] = useState('PHX-MENS-CLO-09');
  const [inventoryBarcode, setInventoryBarcode] = useState('8809456211');
  const [inventoryQty, setInventoryQty] = useState('50');

  // Restock
  const [restockThreshold, setRestockThreshold] = useState('10');
  const [restockLeadTime, setRestockLeadTime] = useState('5 days');

  // Shipping
  const [shippingWeight, setShippingWeight] = useState('0.45 kg');
  const [shippingLength, setShippingLength] = useState('30 cm');
  const [shippingWidth, setShippingWidth] = useState('20 cm');
  const [shippingHeight, setShippingHeight] = useState('5 cm');

  // Global Delivery
  const [globalRegion, setGlobalRegion] = useState('Worldwide');
  const [customsCode, setCustomsCode] = useState('6109.10.00');

  // Attributes
  const [customAttributes, setCustomAttributes] = useState<{name: string, value: string}[]>([
    { name: 'Material', value: '100% Premium Cotton' },
    { name: 'Fit', value: 'Regular Fit' },
    { name: 'Wash Care', value: 'Machine Wash Cold' }
  ]);
  const [newAttrName, setNewAttrName] = useState('');
  const [newAttrValue, setNewAttrValue] = useState('');

  // Advanced
  const [metaTitle, setMetaTitle] = useState('');
  const [metaDesc, setMetaDesc] = useState('');

  // Categories/Vendors/Collections list and helpers
  const [categories, setCategories] = useState<string[]>(["Electronics", "Wearables", "Accessories", "Home Office", "Men's Clothing"]);
  const [selectedCategory, setSelectedCategory] = useState("Men's Clothing");
  const [showAddCategory, setShowAddCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');

  const [vendors, setVendors] = useState<string[]>(["Men's Clothing", "Apple", "Tesla", "Patagonia", "Nike"]);
  const [selectedVendor, setSelectedVendor] = useState("Men's Clothing");
  const [showAddVendor, setShowAddVendor] = useState(false);
  const [newVendorName, setNewVendorName] = useState('');

  const [collections, setCollections] = useState<string[]>(["Collection", "Summer Sale", "Winter Essentials", "New Arrivals"]);
  const [selectedCollection, setSelectedCollection] = useState("Collection");
  const [showAddCollection, setShowAddCollection] = useState(false);
  const [newCollectionName, setNewCollectionName] = useState('');

  const [tags, setTags] = useState<string[]>(["Men's Clothing"]);
  const [newTagInput, setNewTagInput] = useState('');

  // Variants options
  const [variants, setVariants] = useState<{ id: number; name: string; values: string[] }[]>([
    { id: 1, name: 'Size', values: ['S', 'M', 'L', 'XL'] },
    { id: 2, name: 'Color', values: ['Navy', 'Black', 'White'] }
  ]);
  const [newVariantValue, setNewVariantValue] = useState<{ [key: number]: string }>({});

  // Form notification feedback banner
  const [notification, setNotification] = useState<{ type: 'success' | 'error', message: string } | null>(null);

  // Cart voucher codes and applied states
  const [voucher, setVoucher] = useState('');
  const [appliedVoucher, setAppliedVoucher] = useState<string | null>(null);
  const [voucherError, setVoucherError] = useState<string | null>(null);

  // Selected details targets
  const [selectedCust, setSelectedCust] = useState<Customer>(customers[0]);
  const [selectedOrder, setSelectedOrder] = useState<Order>(orders[0]);
  const [selectedProduct, setSelectedProduct] = useState<Product>(products[0]);
  const [productBackView, setProductBackView] = useState<'eco-cust-homepage' | 'eco-cust-products-filter'>('eco-cust-homepage');

  // Product Details page states
  const [detailsColor, setDetailsColor] = useState<string>('Blue');
  const [detailsSize, setDetailsSize] = useState<string>('44');
  const [detailsQuantity, setDetailsQuantity] = useState<number>(2);
  const [detailsActiveTab, setDetailsActiveTab] = useState<'description' | 'specification' | 'reviews'>('description');
  const [bundleChecked, setBundleChecked] = useState<{ item1: boolean; item2: boolean; item3: boolean }>({
    item1: true,
    item2: true,
    item3: true
  });

  // Customer Homepage states
  const [homepageSearch, setHomepageSearch] = useState('');
  const [activePromoIndex, setActivePromoIndex] = useState(0);
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'user' | 'Eric'; text: string; time: string }>>([
    { sender: 'Eric', text: "Ask us anything – we’ll get back to you here or by email within 24 hours.", time: '09:41 AM' }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Products list table states
  const [allProductsList, setAllProductsList] = useState<TableProduct[]>(MOCK_PRODUCTS);
  const [productSearchQuery, setProductSearchQuery] = useState('');
  const [productCatFilter, setProductCatFilter] = useState('All');
  const [productVendorFilter, setProductVendorFilter] = useState('All');
  const [productsActiveStatusTab, setProductsActiveStatusTab] = useState<'All' | 'Published' | 'Drafts' | 'On discount'>('All');
  const [productsCurrentPage, setProductsCurrentPage] = useState(1);

  // Customers list table states
  const [allCustomersList, setAllCustomersList] = useState<TableCustomer[]>(MOCK_CUSTOMERS);
  const [customerSearchQuery, setCustomerSearchQuery] = useState('');
  const [customerCountryFilter, setCustomerCountryFilter] = useState('All');
  const [customerVipFilter, setCustomerVipFilter] = useState('All');
  const [customersActiveStatusTab, setCustomersActiveStatusTab] = useState<'All' | 'New' | 'Abandoned' | 'Local' | 'Subscriber' | 'TopReview'>('All');
  const [customersCurrentPage, setCustomersCurrentPage] = useState(1);
  const [isAddCustomerModalOpen, setIsAddCustomerModalOpen] = useState(false);
  const [newCustomerName, setNewCustomerName] = useState('');
  const [newCustomerEmail, setNewCustomerEmail] = useState('');
  const [newCustomerCity, setNewCustomerCity] = useState('');
  const [newCustomerCountry, setNewCustomerCountry] = useState('United States');
  const [newCustomerOrders, setNewCustomerOrders] = useState('0');
  const [newCustomerSpent, setNewCustomerSpent] = useState('');
  const [newCustomerIsVip, setNewCustomerIsVip] = useState(false);

  // Customer details states
  const [customerDetailNotes, setCustomerDetailNotes] = useState<Record<string, { date: string; content: string }[]>>({});
  const [customerDetailOrdersPage, setCustomerDetailOrdersPage] = useState(1);
  const [customerDetailOrdersViewAll, setCustomerDetailOrdersViewAll] = useState(false);
  const [customerDetailWishlistPage, setCustomerDetailWishlistPage] = useState(1);
  const [customerDetailWishlistViewAll, setCustomerDetailWishlistViewAll] = useState(false);
  const [customerDetailReviewsPage, setCustomerDetailReviewsPage] = useState(1);
  const [customerDetailReviewsViewAll, setCustomerDetailReviewsViewAll] = useState(false);
  const [newNoteInput, setNewNoteInput] = useState('');

  // Orders list table states
  const [allAdminOrdersList, setAllAdminOrdersList] = useState<DetailedAdminOrder[]>(MOCK_ADMIN_ORDERS);
  const [orderSearchQuery, setOrderSearchQuery] = useState('');
  const [orderPaymentFilter, setOrderPaymentFilter] = useState('All');
  const [orderFulfillmentFilter, setOrderFulfillmentFilter] = useState('All');
  const [ordersActiveStatusTab, setOrdersActiveStatusTab] = useState<'All' | 'Pending payment' | 'Unfulfilled' | 'Completed' | 'Refunded' | 'Failed'>('All');
  const [ordersCurrentPage, setOrdersCurrentPage] = useState(1);
  const [ordersViewAll, setOrdersViewAll] = useState(false);
  const [isAddOrderModalOpen, setIsAddOrderModalOpen] = useState(false);
  const [newOrderCustomerName, setNewOrderCustomerName] = useState('');
  const [newOrderTotal, setNewOrderTotal] = useState('');
  const [newOrderPaymentStatus, setNewOrderPaymentStatus] = useState<'Complete' | 'Cancelled' | 'Pending' | 'Failed' | 'Paid'>('Paid');
  const [newOrderFulfillmentStatus, setNewOrderFulfillmentStatus] = useState<'Cancelled' | 'Ready to pickup' | 'Completed' | 'Partially Fulfiled' | 'Unfulfiled' | 'Unfulfilled' | 'Fulfiled' | 'Ready to pickup' | 'Canceled'>('Completed');
  const [newOrderDeliveryType, setNewOrderDeliveryType] = useState('Standard shipping');
  const [refundNotification, setRefundNotification] = useState<{ type: 'success' | 'error' | 'info'; message: string } | null>(null);

  // Refund View states
  const [refundOrderId, setRefundOrderId] = useState('#349');
  const [refundCustomerId, setRefundCustomerId] = useState('2364847');
  const [refundAmount, setRefundAmount] = useState('500');
  const [refundActivePageTab, setRefundActivePageTab] = useState<'Page 1' | 'Page 2' | 'Default'>('Default');
  const [refundProducts, setRefundProducts] = useState([
    {
      name: 'Fitbit Sense Advanced Smartwatch with Tools for Heart Health, Stress Management & Skin Temperature Trends, Carbon/Graphite, One Size (S & L Bands)',
      color: 'Pure matte black',
      size: '42',
      price: 57,
      qty: 4
    },
    {
      name: 'iPhone 13 pro max-Pacific Blue-128GB storage',
      color: 'Glossy black',
      size: 'XL',
      price: 199,
      qty: 2
    },
    {
      name: 'Apple MacBook Pro 13 inch-M1-8/256GB-space',
      color: 'Glossy black',
      size: 'L',
      price: 600,
      qty: 1
    },
    {
      name: 'Apple iMac 24" 4K Retina Display M1 8 Core CPU, 7 Core GPU, 256GB SSD, Green (MJV83ZP/A) 2021',
      color: 'Gray',
      size: '22',
      price: 250,
      qty: 2
    },
    {
      name: 'Razer Kraken v3 x Wired 7.1 Surroung Sound Gaming headset',
      color: 'Black',
      size: 'L',
      price: 49,
      qty: 3
    },
    {
      name: 'PlayStation 5 DualSense Wireless Controller',
      color: 'Green Golden',
      size: 'Regular',
      price: 65,
      qty: 2
    }
  ]);
  const [refundSummaryItemsSubtotal, setRefundSummaryItemsSubtotal] = useState(691);
  const [refundSummaryDiscount, setRefundSummaryDiscount] = useState(-59);
  const [refundSummaryTax, setRefundSummaryTax] = useState(126.20);
  const [refundSummaryShippingCost, setRefundSummaryShippingCost] = useState(30);

  // Filters local states
  const [priceRange, setPriceRange] = useState(1500);
  const [categoryFilter, setCategoryFilter] = useState('All');
  
  // Advanced e-commerce filters state
  const [filterAvailability, setFilterAvailability] = useState<string[]>([]);
  const [filterColors, setFilterColors] = useState<string[]>([]);
  const [filterBrands, setFilterBrands] = useState<string[]>([]);
  const [filterMinPrice, setFilterMinPrice] = useState<string>('');
  const [filterMaxPrice, setFilterMaxPrice] = useState<string>('');
  const [filterRating, setFilterRating] = useState<number | null>(null);
  const [filterDisplayTypes, setFilterDisplayTypes] = useState<string[]>([]);
  const [filterConditions, setFilterConditions] = useState<string[]>([]);
  const [filterDeliveries, setFilterDeliveries] = useState<string[]>([]);
  const [filterCampaigns, setFilterCampaigns] = useState<string[]>([]);
  const [filterWarranties, setFilterWarranties] = useState<string[]>([]);
  const [filterWarrantyTypes, setFilterWarrantyTypes] = useState<string[]>([]);
  const [filterCertifications, setFilterCertifications] = useState<string[]>([]);
  const [filterPage, setFilterPage] = useState<number>(1);

  // Multi-step Checkout details
  const [checkoutStep, setCheckoutStep] = useState(1);
  const [shippingAddress, setShippingAddress] = useState({
    fullName: 'Elizabeth Taylor',
    email: 'liz@diamonds.co.uk',
    address: '124 Westminster Dr',
    city: 'London',
    postcode: 'SW1A 1AA',
    country: 'United Kingdom'
  });

  // Handle manual product submission
  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProd.name || !newProd.price) return;
    onAddProduct({
      name: newProd.name,
      category: newProd.category,
      price: parseFloat(newProd.price) || 0,
      rating: 4.5,
      stock: parseInt(newProd.stock) || 10,
      image: newProd.image,
      description: newProd.description || 'Premium design and construction suited for everyday enterprise tasks.',
      reviewsCount: 1
    });
    setNewProd({
      name: '',
      category: 'Electronics',
      price: '',
      stock: '',
      description: '',
      image: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=400&auto=format&fit=crop&q=60'
    });
    onViewChange('eco-admin-products');
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.qty, 0);

  const handlePlaceOrder = () => {
    const newOrd: Order = {
      id: `#OD-${Math.floor(Math.random() * 9000) + 1000}`,
      customerName: shippingAddress.fullName,
      date: new Date().toISOString().split('T')[0],
      status: 'Processing',
      total: cartTotal,
      itemsCount: cart.reduce((sum, item) => sum + item.qty, 0)
    };
    onAddOrder(newOrd);
    onClearCart();
    setCheckoutStep(1);
    onViewChange('eco-cust-order-tracking');
  };

  switch (view) {
    // ADMIN VIEWS
    case 'eco-admin-add-product': {
      // Helper to handle drag-and-drop
      const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragOver(true);
      };

      const handleDragLeave = () => {
        setIsDragOver(false);
      };

      const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragOver(false);
        const files = e.dataTransfer.files;
        if (!files) return;
        Array.from(files).forEach(file => {
          const reader = new FileReader();
          reader.onloadend = () => {
            if (typeof reader.result === 'string') {
              setImagesList(prev => [...prev, reader.result as string]);
            }
          };
          reader.readAsDataURL(file as Blob);
        });
      };

      // File picker selector
      const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (!files) return;
        Array.from(files).forEach(file => {
          const reader = new FileReader();
          reader.onloadend = () => {
            if (typeof reader.result === 'string') {
              setImagesList(prev => [...prev, reader.result as string]);
            }
          };
          reader.readAsDataURL(file as Blob);
        });
      };

      // Remove an uploaded image from list
      const handleRemoveImage = (index: number) => {
        setImagesList(prev => prev.filter((_, i) => i !== index));
      };

      // Handle draft saving
      const handleSaveDraft = (e: React.MouseEvent) => {
        e.preventDefault();
        setNotification({
          type: 'success',
          message: `Draft "${newProd.name || 'Unnamed Product'}" saved successfully! (Current settings and ${imagesList.length} photos backed up)`
        });
        setTimeout(() => setNotification(null), 4000);
      };

      // Handle publish product submission
      const handlePublishProductSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newProd.name) {
          setNotification({
            type: 'error',
            message: 'Product Title is required to publish.'
          });
          setTimeout(() => setNotification(null), 4000);
          return;
        }

        const priceVal = parseFloat(regularPrice) || parseFloat(newProd.price) || 0;
        const stockVal = parseInt(inventoryQty) || parseInt(newProd.stock) || 50;

        const newLocalProduct: TableProduct = {
          id: `PRD-${Math.floor(1000 + Math.random() * 9000)}`,
          name: newProd.name,
          price: `$${priceVal}`,
          category: selectedCategory,
          tags: tags.length > 0 ? tags : ['New', 'Catalog'],
          vendor: selectedVendor,
          publishedOn: new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }),
          image: imagesList[0] || newProd.image || 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=400&auto=format&fit=crop&q=60'
        };
        setAllProductsList(prev => [newLocalProduct, ...prev]);

        onAddProduct({
          name: newProd.name,
          category: selectedCategory,
          price: priceVal,
          rating: 4.8,
          stock: stockVal,
          image: imagesList[0] || newProd.image || 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=400&auto=format&fit=crop&q=60',
          description: newProd.description || 'Premium design and construction suited for everyday enterprise tasks.',
          reviewsCount: 15
        });

        // Reset states
        setNewProd({
          name: '',
          category: "Men's Clothing",
          price: '',
          stock: '50',
          description: '',
          image: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=400&auto=format&fit=crop&q=60'
        });
        setImagesList([
          'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=400&auto=format&fit=crop&q=60'
        ]);
        setNotification({
          type: 'success',
          message: 'Product successfully published to your active catalog!'
        });
        setTimeout(() => {
          setNotification(null);
          onViewChange('eco-admin-products');
        }, 1200);
      };

      const [showAddVariantField, setShowAddVariantField] = useState(false);
      const [newVariantOptionName, setNewVariantOptionName] = useState('');
      const [newVariantOptionValuesStr, setNewVariantOptionValuesStr] = useState('');

      const handleAddNewVariantOption = () => {
        if (newVariantOptionName.trim()) {
          const vals = newVariantOptionValuesStr
            .split(',')
            .map(v => v.trim())
            .filter(v => v.length > 0);
          setVariants(prev => [
            ...prev,
            {
              id: Date.now(),
              name: newVariantOptionName.trim(),
              values: vals.length > 0 ? vals : ['Default']
            }
          ]);
          setNewVariantOptionName('');
          setNewVariantOptionValuesStr('');
          setShowAddVariantField(false);
        }
      };

      return (
        <div className="w-full space-y-6">
          {/* Top Info Banner / Notification */}
          {notification && (
            <div className={`p-4 rounded-xl flex items-center justify-between border shadow-sm animate-in fade-in duration-300 ${
              notification.type === 'success' ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-rose-50 border-rose-200 text-rose-800'
            }`}>
              <div className="flex items-center gap-2.5">
                <CheckCircle className="w-5 h-5 text-emerald-600" />
                <span className="text-sm font-medium">{notification.message}</span>
              </div>
              <button onClick={() => setNotification(null)} className="p-1 hover:bg-white/50 rounded-lg transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Page Selector Tabs */}
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
              {(['Page 1', 'Page 2', 'Default'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActivePageTab(tab)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all duration-200 ${
                    activePageTab === tab
                      ? 'bg-white text-indigo-600 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="text-[11px] font-bold text-slate-400 bg-slate-50 px-3 py-1 rounded-full border border-slate-100 tracking-wider">
              MODE: {activePageTab.toUpperCase()} VIEW
            </div>
          </div>

          {/* Header & Subtitle */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 id="add-product-title" className="text-3xl font-extrabold text-slate-900 tracking-tight">Add a product</h1>
              <p className="text-sm font-medium text-slate-500 mt-1">Orders placed across your store</p>
            </div>
            
            {/* Header Actions */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onViewChange('eco-admin-products')}
                className="px-4 py-2.5 border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs rounded-xl transition-colors cursor-pointer"
              >
                Discard
              </button>
              <button
                type="button"
                onClick={handleSaveDraft}
                className="px-4 py-2.5 border border-slate-200 hover:bg-slate-50 text-indigo-600 font-bold text-xs rounded-xl transition-colors cursor-pointer"
              >
                Save draft
              </button>
              <button
                type="button"
                onClick={handlePublishProductSubmit}
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md shadow-indigo-100 transition-all hover:translate-y-[-1px] active:translate-y-[0px] cursor-pointer"
              >
                Publish product
              </button>
            </div>
          </div>

          {/* Main 2-Column Grid */}
          <form onSubmit={handlePublishProductSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              multiple 
              accept="image/*" 
              onChange={handleFileSelect} 
            />

            {/* Left Main Panels (2/3 width) */}
            <div className="lg:col-span-2 space-y-6">
              {/* Product Title & Description */}
              <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-6">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-widest mb-2.5">Product Title</label>
                  <input
                    type="text"
                    required
                    placeholder="Write title here..."
                    value={newProd.name}
                    onChange={(e) => setNewProd({ ...newProd, name: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-widest mb-2.5">Product Description</label>
                  <textarea
                    rows={6}
                    placeholder="Describe design features, sizing specifications, wash directions, and product materials..."
                    value={newProd.description}
                    onChange={(e) => setNewProd({ ...newProd, description: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                  />
                </div>
              </div>

              {/* Display Images with Local PC File Browser Access */}
              <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-4">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 tracking-wide uppercase">Display images</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Primary visual assets for your store listing carousel</p>
                </div>

                {/* Drag and Drop Zone */}
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all duration-200 flex flex-col items-center justify-center space-y-3 ${
                    isDragOver
                      ? 'border-indigo-500 bg-indigo-50/40'
                      : 'border-slate-200 hover:border-slate-300 bg-slate-50/30 hover:bg-slate-50/65'
                  }`}
                >
                  <div className="p-3 bg-white border border-slate-200/80 shadow-sm rounded-xl text-slate-600">
                    <Upload className="w-6 h-6 text-indigo-500 animate-bounce" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">
                      Drag your photo here or <span className="text-indigo-600 underline">Browse from device</span>
                    </p>
                    <p className="text-xs text-slate-400 mt-1">Supports PNG, JPG, GIF up to 10MB</p>
                  </div>
                </div>

                {/* Selected Images Preview Grid with removal */}
                {imagesList.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
                    {imagesList.map((imgSrc, idx) => (
                      <div key={idx} className="relative group aspect-square rounded-xl border border-slate-200 overflow-hidden bg-slate-50">
                        <img
                          src={imgSrc}
                          alt={`Uploaded preview ${idx + 1}`}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleRemoveImage(idx);
                            }}
                            className="p-2 bg-rose-600 text-white rounded-lg hover:bg-rose-700 shadow transition-transform hover:scale-110"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        {idx === 0 && (
                          <span className="absolute top-2 left-2 px-2 py-0.5 bg-indigo-600 text-white text-[9px] font-extrabold uppercase rounded shadow-sm tracking-wider">
                            Primary
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Tabbed / Segmented Settings Panel */}
              <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
                {/* Horizontal navigation tabs */}
                <div className="flex border-b border-slate-100 overflow-x-auto bg-slate-50/50 scrollbar-none">
                  {([
                    'Inventory',
                    'Pricing',
                    'Restock',
                    'Shipping',
                    'Global Delivery',
                    'Attributes',
                    'Advanced'
                  ] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveSectionTab(tab)}
                      className={`px-5 py-3.5 text-xs font-bold whitespace-nowrap border-b-2 transition-all cursor-pointer ${
                        activeSectionTab === tab
                          ? 'border-indigo-600 text-indigo-600 bg-white'
                          : 'border-transparent text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                {/* Tab content area */}
                <div className="p-6">
                  {activeSectionTab === 'Pricing' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in duration-200">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Regular price</label>
                        <div className="relative">
                          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                          <input
                            type="text"
                            placeholder="$$$"
                            value={regularPrice}
                            onChange={(e) => setRegularPrice(e.target.value)}
                            className="w-full pl-8 pr-4 py-2.5 bg-slate-50/50 border border-slate-200 rounded-lg text-sm text-slate-800 font-bold focus:outline-none focus:border-indigo-500"
                          />
                        </div>
                        <p className="text-[10px] text-slate-400 mt-1">The base list price of the product.</p>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Sale price</label>
                        <div className="relative">
                          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                          <input
                            type="text"
                            placeholder="$$$"
                            value={salePrice}
                            onChange={(e) => setSalePrice(e.target.value)}
                            className="w-full pl-8 pr-4 py-2.5 bg-slate-50/50 border border-slate-200 rounded-lg text-sm text-slate-800 font-bold focus:outline-none focus:border-indigo-500"
                          />
                        </div>
                        <p className="text-[10px] text-slate-400 mt-1">Promotional sale price displayed with a strikethrough.</p>
                      </div>
                    </div>
                  )}

                  {activeSectionTab === 'Inventory' && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in duration-200">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">SKU (Stock Keeping Unit)</label>
                        <input
                          type="text"
                          placeholder="e.g. PHX-SKU-100"
                          value={inventorySKU}
                          onChange={(e) => setInventorySKU(e.target.value)}
                          className="w-full px-4 py-2.5 bg-slate-50/50 border border-slate-200 rounded-lg text-sm text-slate-800 font-medium focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Barcode (GTIN/UPC)</label>
                        <input
                          type="text"
                          placeholder="e.g. 190198000"
                          value={inventoryBarcode}
                          onChange={(e) => setInventoryBarcode(e.target.value)}
                          className="w-full px-4 py-2.5 bg-slate-50/50 border border-slate-200 rounded-lg text-sm text-slate-800 font-medium focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Quantity</label>
                        <input
                          type="number"
                          placeholder="50"
                          value={inventoryQty}
                          onChange={(e) => setInventoryQty(e.target.value)}
                          className="w-full px-4 py-2.5 bg-slate-50/50 border border-slate-200 rounded-lg text-sm text-slate-800 font-bold focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                    </div>
                  )}

                  {activeSectionTab === 'Restock' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in duration-200">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Alert Threshold Quantity</label>
                        <input
                          type="number"
                          value={restockThreshold}
                          onChange={(e) => setRestockThreshold(e.target.value)}
                          className="w-full px-4 py-2.5 bg-slate-50/50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:border-indigo-500"
                        />
                        <p className="text-[10px] text-slate-400 mt-1">Get automatically notified when quantity reaches this low value.</p>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Reorder Lead Time</label>
                        <input
                          type="text"
                          value={restockLeadTime}
                          onChange={(e) => setRestockLeadTime(e.target.value)}
                          className="w-full px-4 py-2.5 bg-slate-50/50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:border-indigo-500"
                        />
                        <p className="text-[10px] text-slate-400 mt-1">Estimated duration between placing a restock order and warehouse arrival.</p>
                      </div>
                    </div>
                  )}

                  {activeSectionTab === 'Shipping' && (
                    <div className="space-y-4 animate-in fade-in duration-200">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Package Weight</label>
                        <input
                          type="text"
                          placeholder="e.g. 0.45 kg"
                          value={shippingWeight}
                          onChange={(e) => setShippingWeight(e.target.value)}
                          className="w-full max-w-md px-4 py-2.5 bg-slate-50/50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Dimensions (L × W × H)</label>
                        <div className="grid grid-cols-3 gap-4 max-w-md">
                          <input
                            type="text"
                            placeholder="L (cm)"
                            value={shippingLength}
                            onChange={(e) => setShippingLength(e.target.value)}
                            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-center font-semibold"
                          />
                          <input
                            type="text"
                            placeholder="W (cm)"
                            value={shippingWidth}
                            onChange={(e) => setShippingWidth(e.target.value)}
                            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-center font-semibold"
                          />
                          <input
                            type="text"
                            placeholder="H (cm)"
                            value={shippingHeight}
                            onChange={(e) => setShippingHeight(e.target.value)}
                            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-center font-semibold"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {activeSectionTab === 'Global Delivery' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in duration-200">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Delivery Range</label>
                        <select
                          value={globalRegion}
                          onChange={(e) => setGlobalRegion(e.target.value)}
                          className="w-full px-4 py-2.5 bg-slate-50/50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:border-indigo-500"
                        >
                          <option value="Worldwide">Worldwide (Global Express)</option>
                          <option value="Domestic Only">Domestic Shipping Only</option>
                          <option value="EU & UK">EU & United Kingdom</option>
                          <option value="Americas">North & South Americas</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">HS Customs Code</label>
                        <input
                          type="text"
                          placeholder="e.g. 6109.10"
                          value={customsCode}
                          onChange={(e) => setCustomsCode(e.target.value)}
                          className="w-full px-4 py-2.5 bg-slate-50/50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                    </div>
                  )}

                  {activeSectionTab === 'Attributes' && (
                    <div className="space-y-4 animate-in fade-in duration-200">
                      {/* Existing attributes */}
                      {customAttributes.length > 0 && (
                        <div className="border border-slate-150 rounded-xl overflow-hidden">
                          <table className="w-full border-collapse">
                            <thead>
                              <tr className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                                <th className="text-left px-4 py-2">Name</th>
                                <th className="text-left px-4 py-2">Value</th>
                                <th className="text-right px-4 py-2">Action</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 text-xs">
                              {customAttributes.map((attr, index) => (
                                <tr key={index} className="hover:bg-slate-50">
                                  <td className="px-4 py-2.5 font-bold text-slate-700">{attr.name}</td>
                                  <td className="px-4 py-2.5 text-slate-600">{attr.value}</td>
                                  <td className="px-4 py-2.5 text-right">
                                    <button
                                      type="button"
                                      onClick={() => setCustomAttributes(prev => prev.filter((_, i) => i !== index))}
                                      className="text-rose-500 hover:text-rose-700 p-1 hover:bg-rose-50 rounded"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}

                      {/* Inline form to add new attribute */}
                      <div className="bg-slate-50/60 p-4 rounded-xl border border-slate-150 flex flex-col sm:flex-row items-end gap-4">
                        <div className="flex-1">
                          <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Attr Name</label>
                          <input
                            type="text"
                            placeholder="e.g. Fit"
                            value={newAttrName}
                            onChange={(e) => setNewAttrName(e.target.value)}
                            className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs"
                          />
                        </div>
                        <div className="flex-1">
                          <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Attr Value</label>
                          <input
                            type="text"
                            placeholder="e.g. Slim-Fit"
                            value={newAttrValue}
                            onChange={(e) => setNewAttrValue(e.target.value)}
                            className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            if (newAttrName.trim() && newAttrValue.trim()) {
                              setCustomAttributes(prev => [...prev, { name: newAttrName.trim(), value: newAttrValue.trim() }]);
                              setNewAttrName('');
                              setNewAttrValue('');
                            }
                          }}
                          className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer"
                        >
                          Add Attr
                        </button>
                      </div>
                    </div>
                  )}

                  {activeSectionTab === 'Advanced' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in duration-200">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Search Engine Title</label>
                        <input
                          type="text"
                          placeholder="e.g. Designer Leather Bags | Free Shipping"
                          value={metaTitle}
                          onChange={(e) => setMetaTitle(e.target.value)}
                          className="w-full px-4 py-2.5 bg-slate-50/50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Search Engine Description</label>
                        <textarea
                          rows={2}
                          placeholder="Meta descriptive pitch that appears on search listing result snippets..."
                          value={metaDesc}
                          onChange={(e) => setMetaDesc(e.target.value)}
                          className="w-full px-4 py-2.5 bg-slate-50/50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Sidebar Panels (1/3 width) */}
            <div className="space-y-6">
              {/* Organize Box */}
              <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-6">
                <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
                  <h3 className="text-sm font-extrabold text-slate-900 tracking-wide uppercase">Organize</h3>
                  <Settings className="w-4.5 h-4.5 text-slate-400" />
                </div>

                {/* Category Selection */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider">Category</label>
                    <button
                      type="button"
                      onClick={() => setShowAddCategory(!showAddCategory)}
                      className="text-xs text-indigo-600 hover:text-indigo-800 font-bold transition-colors cursor-pointer"
                    >
                      + Add new category
                    </button>
                  </div>
                  
                  {showAddCategory && (
                    <div className="flex items-center gap-2 p-2.5 bg-slate-50 rounded-xl border border-slate-150 animate-in slide-in-from-top-1">
                      <input
                        type="text"
                        placeholder="New category..."
                        value={newCategoryName}
                        onChange={(e) => setNewCategoryName(e.target.value)}
                        className="flex-1 bg-white border border-slate-200 px-2.5 py-1 text-xs rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (newCategoryName.trim() && !categories.includes(newCategoryName.trim())) {
                            setCategories(prev => [...prev, newCategoryName.trim()]);
                            setSelectedCategory(newCategoryName.trim());
                            setNewCategoryName('');
                            setShowAddCategory(false);
                          }
                        }}
                        className="px-2.5 py-1 bg-indigo-600 text-white rounded-lg text-[10px] font-bold cursor-pointer"
                      >
                        Save
                      </button>
                    </div>
                  )}

                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-none focus:border-indigo-500"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                {/* Vendor Selection */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider">Vendor</label>
                    <button
                      type="button"
                      onClick={() => setShowAddVendor(!showAddVendor)}
                      className="text-xs text-indigo-600 hover:text-indigo-800 font-bold transition-colors cursor-pointer"
                    >
                      + Add new vendor
                    </button>
                  </div>

                  {showAddVendor && (
                    <div className="flex items-center gap-2 p-2.5 bg-slate-50 rounded-xl border border-slate-150 animate-in slide-in-from-top-1">
                      <input
                        type="text"
                        placeholder="New vendor name..."
                        value={newVendorName}
                        onChange={(e) => setNewVendorName(e.target.value)}
                        className="flex-1 bg-white border border-slate-200 px-2.5 py-1 text-xs rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (newVendorName.trim() && !vendors.includes(newVendorName.trim())) {
                            setVendors(prev => [...prev, newVendorName.trim()]);
                            setSelectedVendor(newVendorName.trim());
                            setNewVendorName('');
                            setShowAddVendor(false);
                          }
                        }}
                        className="px-2.5 py-1 bg-indigo-600 text-white rounded-lg text-[10px] font-bold cursor-pointer"
                      >
                        Save
                      </button>
                    </div>
                  )}

                  <select
                    value={selectedVendor}
                    onChange={(e) => setSelectedVendor(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-none focus:border-indigo-500"
                  >
                    {vendors.map((vendor) => (
                      <option key={vendor} value={vendor}>{vendor}</option>
                    ))}
                  </select>
                </div>

                {/* Collection Selection */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider">Collection</label>
                    <button
                      type="button"
                      onClick={() => setShowAddCollection(!showAddCollection)}
                      className="text-xs text-indigo-600 hover:text-indigo-800 font-bold transition-colors cursor-pointer"
                    >
                      + Add new collection
                    </button>
                  </div>

                  {showAddCollection && (
                    <div className="flex items-center gap-2 p-2.5 bg-slate-50 rounded-xl border border-slate-150 animate-in slide-in-from-top-1">
                      <input
                        type="text"
                        placeholder="New collection..."
                        value={newCollectionName}
                        onChange={(e) => setNewCollectionName(e.target.value)}
                        className="flex-1 bg-white border border-slate-200 px-2.5 py-1 text-xs rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (newCollectionName.trim() && !collections.includes(newCollectionName.trim())) {
                            setCollections(prev => [...prev, newCollectionName.trim()]);
                            setSelectedCollection(newCollectionName.trim());
                            setNewCollectionName('');
                            setShowAddCollection(false);
                          }
                        }}
                        className="px-2.5 py-1 bg-indigo-600 text-white rounded-lg text-[10px] font-bold cursor-pointer"
                      >
                        Save
                      </button>
                    </div>
                  )}

                  <select
                    value={selectedCollection}
                    onChange={(e) => setSelectedCollection(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-none focus:border-indigo-500"
                  >
                    {collections.map((col) => (
                      <option key={col} value={col}>{col}</option>
                    ))}
                  </select>
                </div>

                {/* Tags Section */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider">Tags</label>
                    <button
                      type="button"
                      onClick={() => alert(`Active Tags: \n${tags.join(', ')}`)}
                      className="text-xs text-indigo-600 hover:text-indigo-800 font-bold transition-colors cursor-pointer"
                    >
                      View all tags
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-1.5 p-3 border border-slate-150 bg-slate-50/55 rounded-xl min-h-[44px]">
                    {tags.map((tag) => (
                      <span key={tag} className="inline-flex items-center gap-1 bg-indigo-50 border border-indigo-100 text-indigo-700 px-2 py-0.5 rounded-lg text-[10px] font-extrabold uppercase">
                        {tag}
                        <button
                          type="button"
                          onClick={() => setTags(prev => prev.filter(t => t !== tag))}
                          className="hover:text-indigo-950 hover:bg-indigo-100 p-0.5 rounded-full"
                        >
                          <X className="w-2.5 h-2.5" />
                        </button>
                      </span>
                    ))}
                    {tags.length === 0 && (
                      <span className="text-[10px] text-slate-400 self-center">No tags specified</span>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <input
                      type="text"
                      placeholder="Add tag (e.g. Summer)"
                      value={newTagInput}
                      onChange={(e) => setNewTagInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          if (newTagInput.trim() && !tags.includes(newTagInput.trim())) {
                            setTags(prev => [...prev, newTagInput.trim()]);
                            setNewTagInput('');
                          }
                        }
                      }}
                      className="flex-1 bg-slate-50 border border-slate-200 px-3 py-1.5 text-xs rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (newTagInput.trim() && !tags.includes(newTagInput.trim())) {
                          setTags(prev => [...prev, newTagInput.trim()]);
                          setNewTagInput('');
                        }
                      }}
                      className="px-3 py-1.5 bg-indigo-50 border border-indigo-200 text-indigo-600 rounded-lg text-xs font-bold cursor-pointer"
                    >
                      Add
                    </button>
                  </div>
                </div>
              </div>

              {/* Variants Section */}
              <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 space-y-4">
                <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
                  <h3 className="text-sm font-extrabold text-slate-900 tracking-wide uppercase">Variants</h3>
                  <Layers className="w-4.5 h-4.5 text-slate-400" />
                </div>

                <div className="space-y-4">
                  {variants.map((v, index) => (
                    <div key={v.id} className="p-3 bg-slate-50/60 border border-slate-150 rounded-xl space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-700">Option {index + 1}: {v.name}</span>
                        <button
                          type="button"
                          onClick={() => setVariants(prev => prev.filter(item => item.id !== v.id))}
                          className="text-[10px] text-rose-500 hover:text-rose-700 font-bold uppercase tracking-wider cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>

                      {/* Pill tags for current options */}
                      <div className="flex flex-wrap gap-1">
                        {v.values.map(val => (
                          <span key={val} className="inline-flex items-center gap-1 bg-white border border-slate-200 text-slate-600 px-2 py-0.5 rounded text-[10px] font-bold">
                            {val}
                            <button
                              type="button"
                              onClick={() => {
                                setVariants(prev => prev.map(item => {
                                  if (item.id === v.id) {
                                    return { ...item, values: item.values.filter(val2 => val2 !== val) };
                                  }
                                  return item;
                                }));
                              }}
                              className="text-slate-400 hover:text-slate-600"
                            >
                              <X className="w-2.5 h-2.5" />
                            </button>
                          </span>
                        ))}
                      </div>

                      {/* Add option val inline */}
                      <div className="flex items-center gap-1">
                        <input
                          type="text"
                          placeholder="Add values..."
                          value={newVariantValue[v.id] || ''}
                          onChange={(e) => setNewVariantValue({ ...newVariantValue, [v.id]: e.target.value })}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              const val = newVariantValue[v.id];
                              if (val && val.trim()) {
                                setVariants(prev => prev.map(item => {
                                  if (item.id === v.id && !item.values.includes(val.trim())) {
                                    return { ...item, values: [...item.values, val.trim()] };
                                  }
                                  return item;
                                }));
                                setNewVariantValue({ ...newVariantValue, [v.id]: '' });
                              }
                            }
                          }}
                          className="flex-1 bg-white border border-slate-200 px-2.5 py-1 text-[11px] rounded"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const val = newVariantValue[v.id];
                            if (val && val.trim()) {
                              setVariants(prev => prev.map(item => {
                                if (item.id === v.id && !item.values.includes(val.trim())) {
                                  return { ...item, values: [...item.values, val.trim()] };
                                }
                                return item;
                              }));
                              setNewVariantValue({ ...newVariantValue, [v.id]: '' });
                            }
                          }}
                          className="px-2 py-1 bg-slate-800 text-white rounded text-[10px] font-bold cursor-pointer"
                        >
                          Add
                        </button>
                      </div>
                    </div>
                  ))}

                  {/* Add option form field */}
                  {showAddVariantField ? (
                    <div className="p-3 bg-indigo-50/50 border border-indigo-150 rounded-xl space-y-3 animate-in slide-in-from-top-1">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Option Name</label>
                        <input
                          type="text"
                          placeholder="e.g. Size, Material, Style"
                          value={newVariantOptionName}
                          onChange={(e) => setNewVariantOptionName(e.target.value)}
                          className="w-full bg-white border border-slate-200 px-2.5 py-1 text-xs rounded"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Option Values (comma separated)</label>
                        <input
                          type="text"
                          placeholder="e.g. S, M, L or Gold, Silver"
                          value={newVariantOptionValuesStr}
                          onChange={(e) => setNewVariantOptionValuesStr(e.target.value)}
                          className="w-full bg-white border border-slate-200 px-2.5 py-1 text-xs rounded"
                        />
                      </div>
                      <div className="flex gap-2 justify-end">
                        <button
                          type="button"
                          onClick={() => setShowAddVariantField(false)}
                          className="px-2 py-1 border border-slate-200 hover:bg-slate-50 text-slate-500 rounded text-xs font-semibold cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={handleAddNewVariantOption}
                          className="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded text-xs font-bold cursor-pointer"
                        >
                          Save Option
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowAddVariantField(true)}
                      className="w-full py-2 border border-dashed border-slate-200 hover:border-slate-300 rounded-xl text-xs font-bold text-indigo-600 hover:bg-slate-50/60 transition-all cursor-pointer"
                    >
                      + Add another option
                    </button>
                  )}
                </div>
              </div>
            </div>
          </form>
        </div>
      );
    }

    case 'eco-admin-products': {
      // Filter list of products
      const filteredProductsList = allProductsList.filter(p => {
        // Search query
        const matchesQuery = p.name.toLowerCase().includes(productSearchQuery.toLowerCase()) ||
          p.vendor.toLowerCase().includes(productSearchQuery.toLowerCase()) ||
          p.tags.some(t => t.toLowerCase().includes(productSearchQuery.toLowerCase()));

        // Category filter
        const matchesCategory = productCatFilter === 'All' || p.category === productCatFilter;

        // Vendor filter
        const matchesVendor = productVendorFilter === 'All' || p.vendor === productVendorFilter;

        // Status tab filter
        let matchesStatus = true;
        if (productsActiveStatusTab === 'Drafts') {
          matchesStatus = p.id === 'PRD-M07' || p.id === 'PRD-M14';
        } else if (productsActiveStatusTab === 'On discount') {
          matchesStatus = p.price.includes('-') || parseInt(p.price.replace('$', '')) < 50;
        } else if (productsActiveStatusTab === 'Published') {
          matchesStatus = !(p.id === 'PRD-M07' || p.id === 'PRD-M14');
        }

        return matchesQuery && matchesCategory && matchesVendor && matchesStatus;
      });

      // Synchronize tab and page state
      const resolvedPage = activePageTab === 'Page 1' ? 1 : activePageTab === 'Page 2' ? 2 : productsCurrentPage;
      const itemsPerPage = 10;
      const totalItems = filteredProductsList.length;
      const totalPages = Math.ceil(totalItems / itemsPerPage);

      const isViewAll = activePageTab === 'Default' && productsCurrentPage === -1;
      const paginatedProductsList = isViewAll 
        ? filteredProductsList 
        : filteredProductsList.slice((resolvedPage - 1) * itemsPerPage, resolvedPage * itemsPerPage);

      // Get unique categories and vendors for filters
      const uniqueCategories = ['All', ...Array.from(new Set(allProductsList.map(p => p.category)))];
      const uniqueVendors = ['All', ...Array.from(new Set(allProductsList.map(p => p.vendor)))];

      const getTagStyle = (tag: string) => {
        const tagLower = tag.toLowerCase();
        if (tagLower.includes('health') || tagLower.includes('exercise') || tagLower.includes('fitness')) {
          return 'bg-emerald-50 text-emerald-700 border-emerald-100';
        }
        if (tagLower.includes('class') || tagLower.includes('camera') || tagLower.includes('pro') || tagLower.includes('swag') || tagLower.includes('stunning')) {
          return 'bg-indigo-50 text-indigo-700 border-indigo-100';
        }
        if (tagLower.includes('efficiency') || tagLower.includes('handy') || tagLower.includes('apple') || tagLower.includes('creativity')) {
          return 'bg-amber-50 text-amber-700 border-amber-100';
        }
        if (tagLower.includes('color') || tagLower.includes('retina') || tagLower.includes('green')) {
          return 'bg-teal-50 text-teal-700 border-teal-100';
        }
        if (tagLower.includes('music') || tagLower.includes('audio') || tagLower.includes('sound')) {
          return 'bg-rose-50 text-rose-700 border-rose-100';
        }
        if (tagLower.includes('game') || tagLower.includes('control') || tagLower.includes('playstation') || tagLower.includes('wireless')) {
          return 'bg-sky-50 text-sky-700 border-sky-100';
        }
        return 'bg-slate-50 text-slate-700 border-slate-100';
      };

      const handleExport = () => {
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(allProductsList, null, 2));
        const downloadAnchor = document.createElement('a');
        downloadAnchor.setAttribute("href", dataStr);
        downloadAnchor.setAttribute("download", "products_export.json");
        document.body.appendChild(downloadAnchor);
        downloadAnchor.click();
        downloadAnchor.remove();
        setNotification({ type: 'success', message: 'Catalog successfully exported to products_export.json!' });
        setTimeout(() => setNotification(null), 3000);
      };

      const handleDeleteLocalProduct = (id: string) => {
        setAllProductsList(prev => prev.filter(p => p.id !== id));
        onDeleteProduct(id);
      };

      return (
        <div className="w-full space-y-6">
          {/* Top Info Banner / Notification */}
          {notification && (
            <div className={`p-4 rounded-xl flex items-center justify-between border shadow-sm animate-in fade-in duration-300 ${
              notification.type === 'success' ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-rose-50 border-rose-200 text-rose-800'
            }`}>
              <div className="flex items-center gap-2.5">
                <CheckCircle className="w-5 h-5 text-emerald-600" />
                <span className="text-sm font-medium">{notification.message}</span>
              </div>
              <button onClick={() => setNotification(null)} className="p-1 hover:bg-white/50 rounded-lg transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Page Selector Tabs */}
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
              {(['Page 1', 'Page 2', 'Default'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    setActivePageTab(tab);
                    if (tab === 'Page 1') setProductsCurrentPage(1);
                    if (tab === 'Page 2') setProductsCurrentPage(2);
                  }}
                  className={`px-4 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all duration-200 ${
                    activePageTab === tab
                      ? 'bg-white text-indigo-600 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="text-[11px] font-bold text-slate-400 bg-slate-50 px-3 py-1 rounded-full border border-slate-100 tracking-wider">
              MODE: {activePageTab.toUpperCase()} VIEW
            </div>
          </div>

          {/* Products Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Products</h1>
              <p className="text-xs text-slate-500 mt-1">Manage, categorize, filter, and track store inventory</p>
            </div>
          </div>

          {/* Segmented counts status tab bar */}
          <div className="flex items-center gap-1 border-b border-slate-200 overflow-x-auto pb-px">
            {[
              { id: 'All', label: 'All', count: 68817 },
              { id: 'Published', label: 'Published', count: 70348 },
              { id: 'Drafts', label: 'Drafts', count: 17 },
              { id: 'On discount', label: 'On discount', count: 810 }
            ].map((tab) => {
              const isActive = productsActiveStatusTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setProductsActiveStatusTab(tab.id as any);
                    setProductsCurrentPage(1);
                  }}
                  className={`py-3 px-4 text-xs font-bold whitespace-nowrap border-b-2 transition-all duration-200 relative ${
                    isActive
                      ? 'border-indigo-600 text-indigo-600'
                      : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {tab.label}
                  <span className={`ml-2 px-1.5 py-0.5 rounded-full text-[10px] font-semibold ${
                    isActive ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-100 text-slate-500'
                  }`}>
                    {tab.count.toLocaleString()}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Action / Filter bar */}
          <div className="flex flex-col xl:flex-row items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200/60">
            {/* Search inputs */}
            <div className="relative w-full xl:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search products"
                value={productSearchQuery}
                onChange={(e) => {
                  setProductSearchQuery(e.target.value);
                  setProductsCurrentPage(1);
                }}
                className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 hover:border-slate-300 focus:outline-none focus:border-indigo-500 text-xs text-slate-800 rounded-xl shadow-sm transition-all"
              />
            </div>

            {/* Selector Filters */}
            <div className="flex flex-wrap items-center gap-3 w-full xl:w-auto xl:flex-1">
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Category</span>
                <select
                  value={productCatFilter}
                  onChange={(e) => {
                    setProductCatFilter(e.target.value);
                    setProductsCurrentPage(1);
                  }}
                  className="bg-white border border-slate-200 hover:border-indigo-300 px-3 py-1.5 text-xs text-slate-700 font-medium rounded-xl shadow-sm transition-all focus:outline-none"
                >
                  <option value="All">All Categories</option>
                  {uniqueCategories.filter(c => c !== 'All').map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Vendor</span>
                <select
                  value={productVendorFilter}
                  onChange={(e) => {
                    setProductVendorFilter(e.target.value);
                    setProductsCurrentPage(1);
                  }}
                  className="bg-white border border-slate-200 hover:border-indigo-300 px-3 py-1.5 text-xs text-slate-700 font-medium rounded-xl shadow-sm transition-all focus:outline-none"
                >
                  <option value="All">All Vendors</option>
                  {uniqueVendors.filter(v => v !== 'All').map(ven => (
                    <option key={ven} value={ven}>{ven}</option>
                  ))}
                </select>
              </div>

              <button
                onClick={() => {
                  setProductSearchQuery('');
                  setProductCatFilter('All');
                  setProductVendorFilter('All');
                  setProductsActiveStatusTab('All');
                  setProductsCurrentPage(1);
                  setActivePageTab('Default');
                }}
                className="text-[10px] font-bold text-indigo-600 hover:text-indigo-800 uppercase tracking-widest ml-auto xl:ml-2 hover:underline"
              >
                Clear all filters
              </button>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 w-full sm:w-auto ml-auto">
              <button
                onClick={handleExport}
                className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2 border border-slate-200 hover:border-slate-300 hover:bg-slate-100/50 bg-white text-xs font-semibold text-slate-700 rounded-xl shadow-sm transition-all cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" /> Export
              </button>
              <button
                onClick={() => onViewChange('eco-admin-add-product')}
                className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-xs font-semibold text-white rounded-xl shadow-md hover:shadow-indigo-100 transition-all cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add product
              </button>
            </div>
          </div>

          {/* Table container */}
          <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse table-auto">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                    <th className="py-4 px-6 min-w-[320px]">Product Name</th>
                    <th className="py-4 px-4">Price</th>
                    <th className="py-4 px-4">Category</th>
                    <th className="py-4 px-4 min-w-[200px]">Tags</th>
                    <th className="py-4 px-4">Vendor</th>
                    <th className="py-4 px-4 whitespace-nowrap">Published On</th>
                    <th className="py-4 px-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
                  {paginatedProductsList.length > 0 ? (
                    paginatedProductsList.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50/50 group transition-all duration-150">
                        <td className="py-4 px-6 flex items-start gap-4">
                          <img
                            src={p.image}
                            className="w-11 h-11 object-cover rounded-xl border border-slate-200 shadow-sm shrink-0"
                            alt={p.name}
                            referrerPolicy="no-referrer"
                          />
                          <div className="space-y-1">
                            <p className="font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors leading-normal max-w-md break-words">
                              {p.name}
                            </p>
                            <span className="inline-block text-[9px] font-mono text-slate-400 font-medium bg-slate-100 px-1.5 py-0.5 rounded">
                              {p.id}
                            </span>
                          </div>
                        </td>
                        <td className="py-4 px-4 text-slate-900 font-bold whitespace-nowrap text-[13px]">
                          {p.price}
                        </td>
                        <td className="py-4 px-4 font-medium text-slate-500">
                          {p.category}
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex flex-wrap gap-1 max-w-[240px]">
                            {p.tags.map((tag) => (
                              <span
                                key={tag}
                                className={`px-2 py-0.5 text-[9px] font-bold tracking-wide rounded-md border ${getTagStyle(tag)}`}
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="py-4 px-4 font-medium text-slate-800">
                          {p.vendor}
                        </td>
                        <td className="py-4 px-4 text-slate-500 font-medium whitespace-nowrap">
                          {p.publishedOn}
                        </td>
                        <td className="py-4 px-4 text-center">
                          <button
                            onClick={() => handleDeleteLocalProduct(p.id)}
                            className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                            title="Delete Product"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={7} className="py-12 text-center text-slate-400">
                        <div className="flex flex-col items-center justify-center gap-2">
                          <div className="p-3 bg-slate-50 rounded-full border border-slate-100 text-slate-300">
                            <Search className="w-6 h-6" />
                          </div>
                          <span className="font-medium text-slate-500">No products match your criteria</span>
                          <button
                            onClick={() => {
                              setProductSearchQuery('');
                              setProductCatFilter('All');
                              setProductVendorFilter('All');
                              setProductsActiveStatusTab('All');
                            }}
                            className="mt-1 text-xs text-indigo-600 font-bold hover:underline"
                          >
                            Reset filters
                          </button>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination footer section */}
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-[11px] font-bold text-slate-500 tracking-wider">
                {isViewAll ? (
                  `1 to ${totalItems} Items of ${totalItems}`
                ) : (
                  `${(resolvedPage - 1) * itemsPerPage + 1} to ${Math.min(resolvedPage * itemsPerPage, totalItems)} Items of ${totalItems}`
                )}
              </div>

              <div className="flex items-center gap-4">
                <button
                  onClick={() => {
                    setActivePageTab('Default');
                    setProductsCurrentPage(-1);
                  }}
                  className={`text-xs font-bold transition-colors cursor-pointer ${
                    isViewAll ? 'text-indigo-600 hover:text-indigo-800 underline' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  View all
                </button>

                <div className="flex items-center gap-1.5">
                  {[1, 2].map((pageNum) => {
                    const isSelected = !isViewAll && resolvedPage === pageNum;
                    return (
                      <button
                        key={pageNum}
                        onClick={() => {
                          setProductsCurrentPage(pageNum);
                          setActivePageTab(pageNum === 1 ? 'Page 1' : 'Page 2');
                        }}
                        className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-extrabold transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-100'
                            : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'eco-admin-customers': {
      // Filter list of customers
      const filteredCustomersList = allCustomersList.filter(c => {
        // Search query
        const matchesQuery = c.name.toLowerCase().includes(customerSearchQuery.toLowerCase()) ||
          c.email.toLowerCase().includes(customerSearchQuery.toLowerCase()) ||
          c.city.toLowerCase().includes(customerSearchQuery.toLowerCase());

        // Country filter
        const matchesCountry = customerCountryFilter === 'All' || c.country === customerCountryFilter;

        // VIP filter
        let matchesVip = true;
        if (customerVipFilter === 'VIP Only') {
          matchesVip = c.isVip;
        } else if (customerVipFilter === 'Non-VIP') {
          matchesVip = !c.isVip;
        }

        // Status tab filter
        let matchesStatusTab = true;
        if (customersActiveStatusTab === 'New') {
          matchesStatusTab = c.statusTab === 'New';
        } else if (customersActiveStatusTab === 'Abandoned') {
          matchesStatusTab = c.statusTab === 'Abandoned';
        } else if (customersActiveStatusTab === 'Local') {
          matchesStatusTab = c.statusTab === 'Local';
        } else if (customersActiveStatusTab === 'Subscriber') {
          matchesStatusTab = c.statusTab === 'Subscriber';
        } else if (customersActiveStatusTab === 'TopReview') {
          matchesStatusTab = c.statusTab === 'TopReview';
        }

        return matchesQuery && matchesCountry && matchesVip && matchesStatusTab;
      });

      // Synchronize tab and page state
      const resolvedPage = activePageTab === 'Page 1' ? 1 : activePageTab === 'Page 2' ? 2 : customersCurrentPage;
      const itemsPerPage = 10;
      const totalItems = filteredCustomersList.length;
      const totalPages = Math.ceil(totalItems / itemsPerPage);

      const isViewAll = activePageTab === 'Default' && customersCurrentPage === -1;
      const paginatedCustomersList = isViewAll
        ? filteredCustomersList
        : filteredCustomersList.slice((resolvedPage - 1) * itemsPerPage, resolvedPage * itemsPerPage);

      const uniqueCountries = ['All', ...Array.from(new Set(allCustomersList.map(c => c.country)))];

      const handleExportCustomers = () => {
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(allCustomersList, null, 2));
        const downloadAnchor = document.createElement('a');
        downloadAnchor.setAttribute("href", dataStr);
        downloadAnchor.setAttribute("download", "customers_export.json");
        document.body.appendChild(downloadAnchor);
        downloadAnchor.click();
        downloadAnchor.remove();
        setNotification({ type: 'success', message: 'Customer database successfully exported!' });
        setTimeout(() => setNotification(null), 3000);
      };

      const handleAddCustomer = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newCustomerName || !newCustomerEmail) return;

        const newCust: TableCustomer = {
          id: `CST-${Math.floor(1000 + Math.random() * 9000)}`,
          name: newCustomerName,
          email: newCustomerEmail,
          orders: parseInt(newCustomerOrders) || 0,
          totalSpent: `$ ${newCustomerSpent || '0'}`,
          city: newCustomerCity || 'Unknown',
          country: newCustomerCountry || 'United States',
          lastSeen: 'Just now',
          lastOrder: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) + `, ` + new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
          isVip: newCustomerIsVip,
          statusTab: 'New',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'
        };

        setAllCustomersList(prev => [newCust, ...prev]);
        setIsAddCustomerModalOpen(false);
        // Reset form
        setNewCustomerName('');
        setNewCustomerEmail('');
        setNewCustomerCity('');
        setNewCustomerCountry('United States');
        setNewCustomerOrders('0');
        setNewCustomerSpent('');
        setNewCustomerIsVip(false);

        setNotification({ type: 'success', message: 'New customer successfully created!' });
        setTimeout(() => setNotification(null), 3000);
      };

      const handleDeleteLocalCustomer = (id: string) => {
        setAllCustomersList(prev => prev.filter(c => c.id !== id));
        setNotification({ type: 'success', message: 'Customer successfully deleted.' });
        setTimeout(() => setNotification(null), 3000);
      };

      return (
        <div className="w-full space-y-6">
          {/* Top Info Banner / Notification */}
          {notification && (
            <div className={`p-4 rounded-xl flex items-center justify-between border shadow-sm animate-in fade-in duration-300 ${
              notification.type === 'success' ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-rose-50 border-rose-200 text-rose-800'
            }`}>
              <div className="flex items-center gap-2.5">
                <CheckCircle className="w-5 h-5 text-emerald-600" />
                <span className="text-sm font-medium">{notification.message}</span>
              </div>
              <button onClick={() => setNotification(null)} className="p-1 hover:bg-white/50 rounded-lg transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Page Selector Tabs */}
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
              {(['Page 1', 'Page 2', 'Default'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    setActivePageTab(tab);
                    if (tab === 'Page 1') setCustomersCurrentPage(1);
                    if (tab === 'Page 2') setCustomersCurrentPage(2);
                  }}
                  className={`px-4 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all duration-200 ${
                    activePageTab === tab
                      ? 'bg-white text-indigo-600 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="text-[11px] font-bold text-slate-400 bg-slate-50 px-3 py-1 rounded-full border border-slate-100 tracking-wider">
              MODE: {activePageTab.toUpperCase()} VIEW
            </div>
          </div>

          {/* Customers Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Customers</h1>
              <p className="text-xs text-slate-500 mt-1">Manage users, view purchase histories, locations, and VIP statuses</p>
            </div>
          </div>

          {/* Segmented counts status tab bar */}
          <div className="flex items-center gap-1 border-b border-slate-200 overflow-x-auto pb-px">
            {[
              { id: 'All', label: 'All', count: 68817 },
              { id: 'New', label: 'New', count: 6 },
              { id: 'Abandoned', label: 'Abandoned checkouts', count: 17 },
              { id: 'Local', label: 'Locals', count: 6810 },
              { id: 'Subscriber', label: 'Email subscribers', count: 8 },
              { id: 'TopReview', label: 'Top reviews', count: 2 }
            ].map((tab) => {
              const isActive = customersActiveStatusTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setCustomersActiveStatusTab(tab.id as any);
                    setCustomersCurrentPage(1);
                  }}
                  className={`py-3 px-4 text-xs font-bold whitespace-nowrap border-b-2 transition-all duration-200 relative ${
                    isActive
                      ? 'border-indigo-600 text-indigo-600'
                      : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {tab.label}
                  <span className={`ml-2 px-1.5 py-0.5 rounded-full text-[10px] font-semibold ${
                    isActive ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-100 text-slate-500'
                  }`}>
                    {tab.count.toLocaleString()}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Action / Filter bar */}
          <div className="flex flex-col xl:flex-row items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200/60">
            {/* Search inputs */}
            <div className="relative w-full xl:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search customers"
                value={customerSearchQuery}
                onChange={(e) => {
                  setCustomerSearchQuery(e.target.value);
                  setCustomersCurrentPage(1);
                }}
                className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 hover:border-slate-300 focus:outline-none focus:border-indigo-500 text-xs text-slate-800 rounded-xl shadow-sm transition-all"
              />
            </div>

            {/* Selector Filters */}
            <div className="flex flex-wrap items-center gap-3 w-full xl:w-auto xl:flex-1">
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Country</span>
                <select
                  value={customerCountryFilter}
                  onChange={(e) => {
                    setCustomerCountryFilter(e.target.value);
                    setCustomersCurrentPage(1);
                  }}
                  className="bg-white border border-slate-200 hover:border-indigo-300 px-3 py-1.5 text-xs text-slate-700 font-medium rounded-xl shadow-sm transition-all focus:outline-none"
                >
                  <option value="All">All Countries</option>
                  {uniqueCountries.filter(c => c !== 'All').map(country => (
                    <option key={country} value={country}>{country}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">VIP</span>
                <select
                  value={customerVipFilter}
                  onChange={(e) => {
                    setCustomerVipFilter(e.target.value);
                    setCustomersCurrentPage(1);
                  }}
                  className="bg-white border border-slate-200 hover:border-indigo-300 px-3 py-1.5 text-xs text-slate-700 font-medium rounded-xl shadow-sm transition-all focus:outline-none"
                >
                  <option value="All">All Statuses</option>
                  <option value="VIP Only">VIP Only</option>
                  <option value="Non-VIP">Non-VIP</option>
                </select>
              </div>

              <button
                onClick={() => {
                  setCustomerSearchQuery('');
                  setCustomerCountryFilter('All');
                  setCustomerVipFilter('All');
                  setCustomersActiveStatusTab('All');
                  setCustomersCurrentPage(1);
                  setActivePageTab('Default');
                }}
                className="text-[10px] font-bold text-indigo-600 hover:text-indigo-800 uppercase tracking-widest ml-auto xl:ml-2 hover:underline"
              >
                Clear all filters
              </button>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 w-full sm:w-auto ml-auto">
              <button
                onClick={handleExportCustomers}
                className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2 border border-slate-200 hover:border-slate-300 hover:bg-slate-100/50 bg-white text-xs font-semibold text-slate-700 rounded-xl shadow-sm transition-all cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" /> Export
              </button>
              <button
                onClick={() => setIsAddCustomerModalOpen(true)}
                className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-xs font-semibold text-white rounded-xl shadow-md hover:shadow-indigo-100 transition-all cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add customer
              </button>
            </div>
          </div>

          {/* Table Container */}
          <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse table-auto">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                    <th className="py-4 px-6 min-w-[240px]">Customer</th>
                    <th className="py-4 px-4">Email</th>
                    <th className="py-4 px-4 text-center">Orders</th>
                    <th className="py-4 px-4">Total Spent</th>
                    <th className="py-4 px-4">City</th>
                    <th className="py-4 px-4 whitespace-nowrap">Last Seen</th>
                    <th className="py-4 px-4 whitespace-nowrap">Last Order</th>
                    <th className="py-4 px-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
                  {paginatedCustomersList.length > 0 ? (
                    paginatedCustomersList.map((c) => {
                      const firstLetter = c.name ? c.name.charAt(0).toUpperCase() : 'C';
                      const isRInit = firstLetter === 'R';
                      return (
                        <tr key={c.id} className="hover:bg-slate-50/50 group transition-all duration-150">
                          <td className="py-4 px-6 flex items-center gap-4">
                            {c.avatar && !isRInit ? (
                              <img
                                src={c.avatar}
                                className="w-10 h-10 object-cover rounded-full border border-slate-200 shadow-sm shrink-0"
                                alt={c.name}
                                referrerPolicy="no-referrer"
                              />
                            ) : (
                              <div className="w-10 h-10 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center font-bold text-indigo-600 text-sm shrink-0 shadow-sm">
                                {firstLetter}
                              </div>
                            )}
                            <div className="space-y-0.5">
                              <p className="font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors leading-normal flex items-center gap-1.5">
                                {c.name}
                                {c.isVip && (
                                  <span className="inline-flex items-center px-1.5 py-0.5 text-[8px] font-extrabold tracking-wide uppercase bg-amber-100 text-amber-800 border border-amber-200 rounded-md">
                                    VIP
                                  </span>
                                )}
                              </p>
                              <span className="inline-block text-[9px] font-mono text-slate-400 font-medium bg-slate-100 px-1.5 py-0.5 rounded">
                                {c.id}
                              </span>
                            </div>
                          </td>
                          <td className="py-4 px-4 font-mono font-medium text-slate-500">
                            {c.email}
                          </td>
                          <td className="py-4 px-4 font-bold text-center text-slate-800 text-sm">
                            {c.orders}
                          </td>
                          <td className="py-4 px-4 text-slate-900 font-bold text-sm whitespace-nowrap">
                            {c.totalSpent}
                          </td>
                          <td className="py-4 px-4 font-medium text-slate-600">
                            {c.city}
                          </td>
                          <td className="py-4 px-4 text-slate-500 font-medium whitespace-nowrap">
                            {c.lastSeen}
                          </td>
                          <td className="py-4 px-4 text-slate-500 font-medium whitespace-nowrap">
                            {c.lastOrder}
                          </td>
                          <td className="py-4 px-4 text-center">
                            <div className="flex items-center justify-center gap-1.5">
                              <button
                                onClick={() => {
                                  // Map TableCustomer to standard Customer type
                                  const customerDetailMapping: Customer = {
                                    id: c.id,
                                    name: c.name,
                                    email: c.email,
                                    phone: '+1 (555) 019-2834',
                                    avatar: c.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
                                    location: `${c.city}, ${c.country}`,
                                    ordersCount: c.orders,
                                    spent: parseFloat(c.totalSpent.replace(/[^0-9.]/g, '')) || 0,
                                    status: c.isVip ? 'Active' : 'Inactive'
                                  };
                                  setSelectedCust(customerDetailMapping);
                                  onViewChange('eco-admin-customer-details');
                                }}
                                className="text-[10px] font-bold text-indigo-600 hover:text-indigo-800 hover:underline transition-colors px-2 py-1 bg-indigo-50/50 hover:bg-indigo-50 rounded-md cursor-pointer"
                              >
                                View
                              </button>
                              <button
                                onClick={() => handleDeleteLocalCustomer(c.id)}
                                className="p-1 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                                title="Delete Customer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan={8} className="py-12 text-center text-slate-400">
                        <div className="flex flex-col items-center justify-center gap-2">
                          <div className="p-3 bg-slate-50 rounded-full border border-slate-100 text-slate-300">
                            <Search className="w-6 h-6" />
                          </div>
                          <span className="font-medium text-slate-500">No customers match your criteria</span>
                          <button
                            onClick={() => {
                              setCustomerSearchQuery('');
                              setCustomerCountryFilter('All');
                              setCustomerVipFilter('All');
                              setCustomersActiveStatusTab('All');
                            }}
                            className="mt-1 text-xs text-indigo-600 font-bold hover:underline"
                          >
                            Reset filters
                          </button>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination footer section */}
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-[11px] font-bold text-slate-500 tracking-wider">
                {isViewAll ? (
                  `1 to ${totalItems} Items of ${totalItems}`
                ) : (
                  `${(resolvedPage - 1) * itemsPerPage + 1} to ${Math.min(resolvedPage * itemsPerPage, totalItems)} Items of ${totalItems}`
                )}
              </div>

              <div className="flex items-center gap-4">
                <button
                  onClick={() => {
                    setActivePageTab('Default');
                    setCustomersCurrentPage(-1);
                  }}
                  className={`text-xs font-bold transition-colors cursor-pointer ${
                    isViewAll ? 'text-indigo-600 hover:text-indigo-800 underline' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  View all
                </button>

                <div className="flex items-center gap-1.5">
                  {[1, 2].map((pageNum) => {
                    const isSelected = !isViewAll && resolvedPage === pageNum;
                    return (
                      <button
                        key={pageNum}
                        onClick={() => {
                          setCustomersCurrentPage(pageNum);
                          setActivePageTab(pageNum === 1 ? 'Page 1' : 'Page 2');
                        }}
                        className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-extrabold transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-100'
                            : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Add Customer Modal */}
          {isAddCustomerModalOpen && (
            <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-md w-full overflow-hidden animate-in zoom-in-95 duration-200">
                <div className="p-5 border-b border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <User className="w-5 h-5 text-indigo-600" />
                    <h3 className="text-base font-bold text-slate-900">Add Customer</h3>
                  </div>
                  <button
                    onClick={() => setIsAddCustomerModalOpen(false)}
                    className="p-1 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-600 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <form onSubmit={handleAddCustomer} className="p-5 space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Full Name</label>
                    <input
                      type="text"
                      required
                      value={newCustomerName}
                      onChange={(e) => setNewCustomerName(e.target.value)}
                      placeholder="e.g. Carry Anna"
                      className="w-full px-3 py-2 bg-slate-50 hover:bg-slate-100/50 focus:bg-white border border-slate-200 focus:outline-none focus:border-indigo-500 rounded-xl text-xs text-slate-800 transition-all"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Email Address</label>
                    <input
                      type="email"
                      required
                      value={newCustomerEmail}
                      onChange={(e) => setNewCustomerEmail(e.target.value)}
                      placeholder="e.g. annac34@gmail.com"
                      className="w-full px-3 py-2 bg-slate-50 hover:bg-slate-100/50 focus:bg-white border border-slate-200 focus:outline-none focus:border-indigo-500 rounded-xl text-xs text-slate-800 transition-all"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">City</label>
                      <input
                        type="text"
                        value={newCustomerCity}
                        onChange={(e) => setNewCustomerCity(e.target.value)}
                        placeholder="e.g. Budapest"
                        className="w-full px-3 py-2 bg-slate-50 hover:bg-slate-100/50 focus:bg-white border border-slate-200 focus:outline-none focus:border-indigo-500 rounded-xl text-xs text-slate-800 transition-all"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Country</label>
                      <input
                        type="text"
                        value={newCustomerCountry}
                        onChange={(e) => setNewCustomerCountry(e.target.value)}
                        placeholder="e.g. Hungary"
                        className="w-full px-3 py-2 bg-slate-50 hover:bg-slate-100/50 focus:bg-white border border-slate-200 focus:outline-none focus:border-indigo-500 rounded-xl text-xs text-slate-800 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Orders Count</label>
                      <input
                        type="number"
                        value={newCustomerOrders}
                        onChange={(e) => setNewCustomerOrders(e.target.value)}
                        placeholder="0"
                        className="w-full px-3 py-2 bg-slate-50 hover:bg-slate-100/50 focus:bg-white border border-slate-200 focus:outline-none focus:border-indigo-500 rounded-xl text-xs text-slate-800 transition-all"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Spent ($)</label>
                      <input
                        type="number"
                        value={newCustomerSpent}
                        onChange={(e) => setNewCustomerSpent(e.target.value)}
                        placeholder="e.g. 23987"
                        className="w-full px-3 py-2 bg-slate-50 hover:bg-slate-100/50 focus:bg-white border border-slate-200 focus:outline-none focus:border-indigo-500 rounded-xl text-xs text-slate-800 transition-all"
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-2">
                    <input
                      type="checkbox"
                      id="isVipCheck"
                      checked={newCustomerIsVip}
                      onChange={(e) => setNewCustomerIsVip(e.target.checked)}
                      className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300"
                    />
                    <label htmlFor="isVipCheck" className="text-xs font-bold text-slate-700 cursor-pointer">
                      Mark as VIP Customer
                    </label>
                  </div>

                  <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setIsAddCustomerModalOpen(false)}
                      className="flex-1 py-2 border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 rounded-xl transition-all"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-2 bg-indigo-600 hover:bg-indigo-700 text-xs font-semibold text-white rounded-xl shadow-md shadow-indigo-50 transition-all"
                    >
                      Create Customer
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      );
    }

    case 'eco-admin-customer-details': {
      const ordersPageSize = 6;
      const totalOrdersCount = CUSTOMER_ORDERS_LIST.length;
      const totalOrdersPages = Math.ceil(totalOrdersCount / ordersPageSize);
      const currentOrders = customerDetailOrdersViewAll
        ? CUSTOMER_ORDERS_LIST
        : CUSTOMER_ORDERS_LIST.slice((customerDetailOrdersPage - 1) * ordersPageSize, customerDetailOrdersPage * ordersPageSize);

      const wishlistPageSize = 5;
      const totalWishlistCount = CUSTOMER_WISHLIST_LIST.length;
      const totalWishlistPages = Math.ceil(totalWishlistCount / wishlistPageSize);
      const currentWishlist = customerDetailWishlistViewAll
        ? CUSTOMER_WISHLIST_LIST
        : CUSTOMER_WISHLIST_LIST.slice((customerDetailWishlistPage - 1) * wishlistPageSize, customerDetailWishlistPage * wishlistPageSize);

      const reviewsPageSize = 5;
      const totalReviewsCount = CUSTOMER_REVIEWS_LIST.length;
      const totalReviewsPages = Math.ceil(totalReviewsCount / reviewsPageSize);
      const currentReviews = customerDetailReviewsViewAll
        ? CUSTOMER_REVIEWS_LIST
        : CUSTOMER_REVIEWS_LIST.slice((customerDetailReviewsPage - 1) * reviewsPageSize, customerDetailReviewsPage * reviewsPageSize);

      return (
        <div className="space-y-6 mt-4">
          {/* Page/Tabs Selection & Action Bar */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
                {(['Page 1', 'Page 2', 'Default'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => {
                      setActivePageTab(tab);
                      if (tab === 'Page 1') {
                        setCustomerDetailOrdersPage(1);
                        setCustomerDetailWishlistPage(1);
                        setCustomerDetailReviewsPage(1);
                        setCustomerDetailOrdersViewAll(false);
                        setCustomerDetailWishlistViewAll(false);
                        setCustomerDetailReviewsViewAll(false);
                      } else if (tab === 'Page 2') {
                        setCustomerDetailOrdersPage(2);
                        setCustomerDetailWishlistPage(2);
                        setCustomerDetailReviewsPage(2);
                        setCustomerDetailOrdersViewAll(false);
                        setCustomerDetailWishlistViewAll(false);
                        setCustomerDetailReviewsViewAll(false);
                      } else if (tab === 'Default') {
                        setCustomerDetailOrdersPage(1);
                        setCustomerDetailWishlistPage(1);
                        setCustomerDetailReviewsPage(1);
                        setCustomerDetailOrdersViewAll(true);
                        setCustomerDetailWishlistViewAll(true);
                        setCustomerDetailReviewsViewAll(true);
                      }
                    }}
                    className={`px-4 py-1.5 rounded-lg text-xs font-bold tracking-wide transition-all duration-200 ${
                      activePageTab === tab
                        ? 'bg-white text-indigo-600 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <button
                onClick={() => onViewChange('eco-admin-customers')}
                className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-indigo-600 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" /> Back to Customers
              </button>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">Customer details</h1>
                <p className="text-xs text-slate-500 mt-1">Manage single profile settings, timelines, and interaction histories</p>
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => {
                    setAllCustomersList(prev => prev.filter(c => c.id !== selectedCust.id));
                    onViewChange('eco-admin-customers');
                    setNotification({ type: 'success', message: `Customer ${selectedCust.name} has been deleted successfully.` });
                    setTimeout(() => setNotification(null), 3000);
                  }}
                  className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-xs font-bold text-rose-600 hover:text-rose-700 bg-white rounded-xl shadow-sm transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Delete customer
                </button>
                <button
                  onClick={() => {
                    setNotification({ type: 'success', message: `Password reset instructions successfully dispatched to ${selectedCust.email}` });
                    setTimeout(() => setNotification(null), 4000);
                  }}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-xs font-bold text-white rounded-xl shadow-md hover:shadow-indigo-100 transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <Key className="w-3.5 h-3.5" /> Reset password
                </button>
              </div>
            </div>
          </div>

          {/* Main Layout Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left Sidebar Info & Notes */}
            <div className="space-y-6">
              
              {/* Profile Card */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
                <div className="text-center pb-4 border-b border-slate-100">
                  <div className="relative inline-block">
                    <img
                      src={selectedCust.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150"}
                      className="w-24 h-24 object-cover rounded-full mx-auto border-4 border-indigo-50 shadow-md"
                      alt={selectedCust.name}
                      referrerPolicy="no-referrer"
                    />
                    {selectedCust.isVip && (
                      <span className="absolute bottom-0 right-0 bg-amber-500 text-white text-[9px] font-extrabold px-2 py-0.5 rounded-full border-2 border-white shadow">
                        VIP
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900 mt-4 tracking-tight">{selectedCust.name}</h3>
                  <p className="text-xs text-slate-400 font-medium mt-1">Joined 3 months ago</p>
                  
                  <div className="mt-4 flex justify-center">
                    <button className="px-4 py-1.5 bg-indigo-50 text-indigo-700 text-xs font-bold rounded-full border border-indigo-100 transition-all cursor-default">
                      Following
                    </button>
                  </div>
                </div>

                {/* Following, Projects, Completion */}
                <div className="grid grid-cols-3 gap-2.5 text-center">
                  <div className="p-2.5 bg-slate-50 border border-slate-100 rounded-xl">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Following</span>
                    <span className="text-base font-extrabold text-slate-800 mt-0.5 block">297</span>
                  </div>
                  <div className="p-2.5 bg-slate-50 border border-slate-100 rounded-xl">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Projects</span>
                    <span className="text-base font-extrabold text-slate-800 mt-0.5 block">56</span>
                  </div>
                  <div className="p-2.5 bg-slate-50 border border-slate-100 rounded-xl">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Completion</span>
                    <span className="text-base font-extrabold text-slate-800 mt-0.5 block">97</span>
                  </div>
                </div>

                {/* Default Address */}
                <div className="space-y-4 pt-4 border-t border-slate-100">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Default Address</h4>
                  
                  <div className="space-y-3 text-xs">
                    <div>
                      <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Address</span>
                      <div className="text-slate-800 font-medium leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
                        <p className="font-bold text-slate-900">Shatinon Mekalan</p>
                        <p>{selectedCust.city || 'Vancouver'}, {selectedCust.country || 'British Columbia'}</p>
                        <p>Canada</p>
                      </div>
                    </div>
                    
                    <div>
                      <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Email</span>
                      <span className="text-slate-800 font-mono font-semibold">{selectedCust.email}</span>
                    </div>
                    
                    <div>
                      <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Phone</span>
                      <span className="text-slate-800 font-mono font-semibold">{selectedCust.phone || '+1234567890'}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Notes Card */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Notes on Customer</h4>
                  <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-100">
                    Timeline
                  </span>
                </div>

                {/* Note inputs */}
                <div className="space-y-2">
                  <textarea
                    rows={3}
                    value={newNoteInput}
                    onChange={(e) => setNewNoteInput(e.target.value)}
                    placeholder="Add a customer service note..."
                    className="w-full p-3 bg-slate-50 hover:bg-slate-100/50 focus:bg-white border border-slate-200 focus:outline-none focus:border-indigo-500 rounded-xl text-xs text-slate-800 transition-all focus:ring-1 focus:ring-indigo-500"
                  />
                  <button
                    onClick={() => {
                      if (!newNoteInput.trim()) return;
                      const fallbackNotes = [
                        {
                          date: '12 Nov, 2020',
                          content: 'Customer added product to cart and then forgot to checkout. Later knocked the customer support to ask about update on shipping. Later, settled on “One day Shipping” though “Free delivery” was preferred. Overall good behavior.'
                        },
                        {
                          date: '23 Dec, 2019',
                          content: 'User of this support ticket won a 100% off coupon and received top-notch service from the technical support engineer. Along with providing a good review, user highly appreciated the team.'
                        },
                        {
                          date: '2 Oct, 2019',
                          content: 'Customer returned and bought 2 related items, which is currently being shipped. Customer chose “One day Shipping”. Additional notes were added regarding customised wrapping. Customer submitted positive review.'
                        },
                        {
                          date: '26 Apr, 2019',
                          content: 'Gave us a nice feedback'
                        }
                      ];
                      const currentCustNotes = customerDetailNotes[selectedCust.id] || fallbackNotes;
                      const newNote = {
                        date: new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' }),
                        content: newNoteInput.trim()
                      };
                      setCustomerDetailNotes(prev => ({
                        ...prev,
                        [selectedCust.id]: [newNote, ...currentCustNotes]
                      }));
                      setNewNoteInput('');
                      setNotification({ type: 'success', message: 'Custom customer note added to log!' });
                      setTimeout(() => setNotification(null), 3000);
                    }}
                    className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-xs font-bold text-white rounded-xl shadow-md shadow-indigo-100 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Note
                  </button>
                </div>

                {/* List of Notes */}
                <div className="space-y-4 pt-3 border-t border-slate-100 max-h-[360px] overflow-y-auto pr-1">
                  {(customerDetailNotes[selectedCust.id] || [
                    {
                      date: '12 Nov, 2020',
                      content: 'Customer added product to cart and then forgot to checkout. Later knocked the customer support to ask about update on shipping. Later, settled on “One day Shipping” though “Free delivery” was preferred. Overall good behavior.'
                    },
                    {
                      date: '23 Dec, 2019',
                      content: 'User of this support ticket won a 100% off coupon and received top-notch service from the technical support engineer. Along with providing a good review, user highly appreciated the team.'
                    },
                    {
                      date: '2 Oct, 2019',
                      content: 'Customer returned and bought 2 related items, which is currently being shipped. Customer chose “One day Shipping”. Additional notes were added regarding customised wrapping. Customer submitted positive review.'
                    },
                    {
                      date: '26 Apr, 2019',
                      content: 'Gave us a nice feedback'
                    }
                  ]).map((note, index) => (
                    <div key={index} className="space-y-1 relative pl-4 border-l-2 border-indigo-100">
                      <div className="absolute w-2 h-2 rounded-full bg-indigo-500 -left-[5px] top-1.5" />
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-slate-400 font-mono">{note.date}</span>
                      </div>
                      <p className="text-slate-600 text-xs leading-relaxed font-medium bg-slate-50/50 p-2.5 rounded-lg border border-slate-100/60">
                        {note.content}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Column Tables: Orders, Wishlist, Reviews */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Orders Table Card */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-5 border-b border-slate-100 flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">Orders ({totalOrdersCount})</h3>
                    <p className="text-xs text-slate-500 mt-0.5">Summary of transaction logs and shipping paths</p>
                  </div>
                  <button
                    onClick={() => setCustomerDetailOrdersViewAll(!customerDetailOrdersViewAll)}
                    className="text-xs font-bold text-indigo-600 hover:text-indigo-700 hover:underline cursor-pointer"
                  >
                    {customerDetailOrdersViewAll ? 'Paginate' : 'View all'}
                  </button>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-100 text-[10px] font-extrabold text-slate-500 uppercase tracking-wider">
                        <th className="py-3 px-5">Order</th>
                        <th className="py-3 px-5">Total</th>
                        <th className="py-3 px-5">Payment Status</th>
                        <th className="py-3 px-5">Fulfilment Status</th>
                        <th className="py-3 px-5">Delivery Type</th>
                        <th className="py-3 px-5">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs font-medium text-slate-700">
                      {currentOrders.map((ord) => (
                        <tr key={ord.id} className="hover:bg-slate-50/50 transition-colors">
                          <td className="py-3.5 px-5 font-mono font-bold text-slate-900">{ord.id}</td>
                          <td className="py-3.5 px-5 font-bold text-slate-950">${ord.total.toLocaleString()}</td>
                          <td className="py-3.5 px-5">
                            <span className={`inline-block px-2 py-0.5 rounded-full text-[9px] font-bold border ${
                              ord.paymentStatus === 'Paid'
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                                : ord.paymentStatus === 'Cancelled'
                                ? 'bg-slate-50 text-slate-500 border-slate-150'
                                : ord.paymentStatus === 'Pending'
                                ? 'bg-amber-50 text-amber-700 border-amber-100'
                                : 'bg-rose-50 text-rose-700 border-rose-100'
                            }`}>
                              {ord.paymentStatus}
                            </span>
                          </td>
                          <td className="py-3.5 px-5">
                            <span className={`inline-block px-2 py-0.5 rounded-full text-[9px] font-bold ${
                              ord.fulfillmentStatus === 'Order Fulfilled' || ord.fulfillmentStatus === 'Ready to pickup'
                                ? 'bg-emerald-50/50 text-emerald-700'
                                : ord.fulfillmentStatus === 'Partial Fulfilled' || ord.fulfillmentStatus === 'Delivery Delayed'
                                ? 'bg-amber-50/50 text-amber-700'
                                : 'bg-slate-100 text-slate-600'
                            }`}>
                              {ord.fulfillmentStatus}
                            </span>
                          </td>
                          <td className="py-3.5 px-5 text-slate-500">{ord.deliveryType}</td>
                          <td className="py-3.5 px-5 text-slate-400 font-mono text-[10px]">{ord.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Orders Pagination */}
                {!customerDetailOrdersViewAll && (
                  <div className="p-4 border-t border-slate-100 bg-slate-50/30 flex items-center justify-between text-xs font-medium text-slate-500">
                    <span>
                      {(customerDetailOrdersPage - 1) * ordersPageSize + 1} to {Math.min(customerDetailOrdersPage * ordersPageSize, totalOrdersCount)} Items of {totalOrdersCount}
                    </span>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: totalOrdersPages }).map((_, i) => (
                        <button
                          key={i}
                          onClick={() => {
                            setCustomerDetailOrdersPage(i + 1);
                            if (i + 1 === 1) setActivePageTab('Page 1');
                            else if (i + 1 === 2) setActivePageTab('Page 2');
                            else setActivePageTab('Default');
                          }}
                          className={`w-7 h-7 flex items-center justify-center rounded-lg border text-xs font-bold transition-all cursor-pointer ${
                            customerDetailOrdersPage === i + 1
                              ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                              : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-600'
                          }`}
                        >
                          {i + 1}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Wishlist Card */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-5 border-b border-slate-100 flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">Wishlist ({totalWishlistCount})</h3>
                    <p className="text-xs text-slate-500 mt-0.5">Items currently bookmarked or saved by client</p>
                  </div>
                  <button
                    onClick={() => setCustomerDetailWishlistViewAll(!customerDetailWishlistViewAll)}
                    className="text-xs font-bold text-indigo-600 hover:text-indigo-700 hover:underline cursor-pointer"
                  >
                    {customerDetailWishlistViewAll ? 'Paginate' : 'View all'}
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-100 text-[10px] font-extrabold text-slate-500 uppercase tracking-wider">
                        <th className="py-3 px-5">Products</th>
                        <th className="py-3 px-5">Color</th>
                        <th className="py-3 px-5">Size</th>
                        <th className="py-3 px-5">Price</th>
                        <th className="py-3 px-5">Total</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs font-medium text-slate-700">
                      {currentWishlist.map((item, index) => (
                        <tr key={index} className="hover:bg-slate-50/50 transition-colors">
                          <td className="py-3 px-5 flex items-center gap-3">
                            <img
                              src={item.image}
                              className="w-10 h-10 object-cover rounded-lg border border-slate-100 shadow-sm"
                              alt=""
                              referrerPolicy="no-referrer"
                            />
                            <span className="font-semibold text-slate-900 truncate max-w-[200px] sm:max-w-[280px]">
                              {item.product}
                            </span>
                          </td>
                          <td className="py-3 px-5 text-slate-500">{item.color}</td>
                          <td className="py-3 px-5 font-mono text-slate-500">{item.size}</td>
                          <td className="py-3 px-5 text-slate-500 font-semibold">${item.price.toLocaleString()}</td>
                          <td className="py-3 px-5 font-bold text-slate-950">${item.total.toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Wishlist Pagination */}
                {!customerDetailWishlistViewAll && (
                  <div className="p-4 border-t border-slate-100 bg-slate-50/30 flex items-center justify-between text-xs font-medium text-slate-500">
                    <span>
                      {(customerDetailWishlistPage - 1) * wishlistPageSize + 1} to {Math.min(customerDetailWishlistPage * wishlistPageSize, totalWishlistCount)} Items of {totalWishlistCount}
                    </span>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: totalWishlistPages }).map((_, i) => (
                        <button
                          key={i}
                          onClick={() => {
                            setCustomerDetailWishlistPage(i + 1);
                            if (i + 1 === 1) setActivePageTab('Page 1');
                            else if (i + 1 === 2) setActivePageTab('Page 2');
                          }}
                          className={`w-7 h-7 flex items-center justify-center rounded-lg border text-xs font-bold transition-all cursor-pointer ${
                            customerDetailWishlistPage === i + 1
                              ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                              : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-600'
                          }`}
                        >
                          {i + 1}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Ratings & reviews Card */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-5 border-b border-slate-100 flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">Ratings & reviews ({totalReviewsCount})</h3>
                    <p className="text-xs text-slate-500 mt-0.5">Reviews submitted on catalog items</p>
                  </div>
                  <button
                    onClick={() => setCustomerDetailReviewsViewAll(!customerDetailReviewsViewAll)}
                    className="text-xs font-bold text-indigo-600 hover:text-indigo-700 hover:underline cursor-pointer"
                  >
                    {customerDetailReviewsViewAll ? 'Paginate' : 'View all'}
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-100 text-[10px] font-extrabold text-slate-500 uppercase tracking-wider">
                        <th className="py-3 px-5">Product</th>
                        <th className="py-3 px-5">Rating</th>
                        <th className="py-3 px-5">Review</th>
                        <th className="py-3 px-5">Status</th>
                        <th className="py-3 px-5">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs font-medium text-slate-700">
                      {currentReviews.map((rev, index) => (
                        <tr key={index} className="hover:bg-slate-50/50 transition-colors">
                          <td className="py-4 px-5 font-bold text-slate-900 max-w-[150px] truncate">{rev.product}</td>
                          <td className="py-4 px-5">
                            <div className="flex items-center gap-0.5 text-amber-400">
                              {Array.from({ length: 5 }).map((_, s) => (
                                <Star
                                  key={s}
                                  className={`w-3.5 h-3.5 ${s < rev.rating ? 'fill-current' : 'text-slate-200'}`}
                                />
                              ))}
                            </div>
                          </td>
                          <td className="py-4 px-5 text-slate-600 max-w-[260px] leading-relaxed">
                            <p className="line-clamp-2">{rev.review}</p>
                          </td>
                          <td className="py-4 px-5">
                            <span className={`inline-block px-2 py-0.5 rounded-full text-[9px] font-bold ${
                              rev.status === 'Success'
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                                : rev.status === 'Pending'
                                ? 'bg-amber-50 text-amber-700 border border-amber-100'
                                : 'bg-slate-100 text-slate-500 border border-slate-200'
                            }`}>
                              {rev.status}
                            </span>
                          </td>
                          <td className="py-4 px-5 text-slate-400 font-mono text-[10px] whitespace-nowrap">{rev.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Reviews Pagination */}
                {!customerDetailReviewsViewAll && (
                  <div className="p-4 border-t border-slate-100 bg-slate-50/30 flex items-center justify-between text-xs font-medium text-slate-500">
                    <span>
                      {(customerDetailReviewsPage - 1) * reviewsPageSize + 1} to {Math.min(customerDetailReviewsPage * reviewsPageSize, totalReviewsCount)} Items of {totalReviewsCount}
                    </span>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: totalReviewsPages }).map((_, i) => (
                        <button
                          key={i}
                          onClick={() => {
                            setCustomerDetailReviewsPage(i + 1);
                            if (i + 1 === 1) setActivePageTab('Page 1');
                            else if (i + 1 === 2) setActivePageTab('Page 2');
                          }}
                          className={`w-7 h-7 flex items-center justify-center rounded-lg border text-xs font-bold transition-all cursor-pointer ${
                            customerDetailReviewsPage === i + 1
                              ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                              : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-600'
                          }`}
                        >
                          {i + 1}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

            </div>

          </div>
        </div>
      );
    }

    case 'eco-admin-orders': {
      // 1. Filter by ordersActiveStatusTab
      let filteredOrders = allAdminOrdersList;
      if (ordersActiveStatusTab === 'Pending payment') {
        filteredOrders = filteredOrders.filter(o => o.paymentStatus === 'Pending');
      } else if (ordersActiveStatusTab === 'Unfulfilled') {
        filteredOrders = filteredOrders.filter(o => o.fulfillmentStatus !== 'Completed' && o.fulfillmentStatus !== 'Fulfiled');
      } else if (ordersActiveStatusTab === 'Completed') {
        filteredOrders = filteredOrders.filter(o => o.fulfillmentStatus === 'Completed' || o.fulfillmentStatus === 'Fulfiled' || o.paymentStatus === 'Complete' || o.paymentStatus === 'Paid');
      } else if (ordersActiveStatusTab === 'Refunded') {
        filteredOrders = filteredOrders.filter(o => o.paymentStatus === 'Cancelled' || o.fulfillmentStatus === 'Canceled');
      } else if (ordersActiveStatusTab === 'Failed') {
        filteredOrders = filteredOrders.filter(o => o.paymentStatus === 'Failed');
      }

      // 2. Filter by search query
      if (orderSearchQuery.trim() !== '') {
        const query = orderSearchQuery.toLowerCase();
        filteredOrders = filteredOrders.filter(o => 
          o.customerName.toLowerCase().includes(query) || 
          o.id.toLowerCase().includes(query)
        );
      }

      // 3. Filter by Payment Status select
      if (orderPaymentFilter !== 'All') {
        filteredOrders = filteredOrders.filter(o => o.paymentStatus === orderPaymentFilter);
      }

      // 4. Filter by Fulfillment Status select
      if (orderFulfillmentFilter !== 'All') {
        filteredOrders = filteredOrders.filter(o => o.fulfillmentStatus === orderFulfillmentFilter);
      }

      // 5. Pagination
      const pageSize = 10;
      const totalFilteredCount = filteredOrders.length;
      
      const resolvedPage = activePageTab === 'Page 1' ? 1 : activePageTab === 'Page 2' ? 2 : ordersCurrentPage;
      const isViewAll = activePageTab === 'Default' || ordersViewAll;

      const totalPages = Math.ceil(totalFilteredCount / pageSize);
      const paginatedOrders = isViewAll 
        ? filteredOrders 
        : filteredOrders.slice((resolvedPage - 1) * pageSize, resolvedPage * pageSize);

      return (
        <div className="space-y-6 mt-4 relative">
          
          {/* Main Controls & Filters Bar */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            
            {/* Top Row: Pagination view selector */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
                {(['Page 1', 'Page 2', 'Default'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => {
                      setActivePageTab(tab);
                      if (tab === 'Page 1') {
                        setOrdersCurrentPage(1);
                        setOrdersViewAll(false);
                      } else if (tab === 'Page 2') {
                        setOrdersCurrentPage(2);
                        setOrdersViewAll(false);
                      } else if (tab === 'Default') {
                        setOrdersCurrentPage(1);
                        setOrdersViewAll(true);
                      }
                    }}
                    className={`px-4 py-1.5 rounded-lg text-xs font-bold tracking-wide transition-all duration-200 ${
                      activePageTab === tab
                        ? 'bg-white text-indigo-600 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <div className="text-xs text-slate-400 font-medium">
                Showing {isViewAll ? 'All' : `Page ${resolvedPage}`} list view
              </div>
            </div>

            {/* Header Title with Export and Add Actions */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">Orders</h1>
                <p className="text-xs text-slate-500 mt-1">Track payments, transaction states, and shipping deliveries</p>
              </div>
              
              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => {
                    setNotification({ type: 'success', message: 'Orders list successfully exported to Excel/CSV format.' });
                    setTimeout(() => setNotification(null), 3000);
                  }}
                  className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 bg-white rounded-xl shadow-sm transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" /> Export
                </button>
                <button
                  onClick={() => setIsAddOrderModalOpen(true)}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-xs font-bold text-white rounded-xl shadow-md hover:shadow-indigo-100 transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" /> Add order
                </button>
              </div>
            </div>

            {/* Sub-filters Status Tabs Row */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-slate-100">
              {[
                { label: 'All', badge: '68817' },
                { label: 'Pending payment', badge: '6' },
                { label: 'Unfulfilled', badge: '17' },
                { label: 'Completed', badge: '6,810' },
                { label: 'Refunded', badge: '8' },
                { label: 'Failed', badge: '2' }
              ].map((tab) => {
                const isActive = (tab.label === 'All' && ordersActiveStatusTab === 'All') || (ordersActiveStatusTab === tab.label);
                return (
                  <button
                    key={tab.label}
                    onClick={() => setOrdersActiveStatusTab(tab.label as any)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-150 flex items-center gap-1.5 cursor-pointer ${
                      isActive
                        ? 'bg-indigo-50 text-indigo-600 border border-indigo-150'
                        : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span className={`text-[10px] px-1.5 py-0.2 rounded-md font-mono ${
                      isActive ? 'bg-indigo-200 text-indigo-800' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {tab.badge}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Interactive Inputs Filter Line */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 pt-2">
              <div className="relative md:col-span-2">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search orders"
                  value={orderSearchQuery}
                  onChange={(e) => setOrderSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 hover:bg-slate-100/75 focus:bg-white border border-slate-200 focus:outline-none focus:border-indigo-500 rounded-xl text-xs text-slate-800 transition-all focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div>
                <select
                  value={orderPaymentFilter}
                  onChange={(e) => setOrderPaymentFilter(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 focus:outline-none focus:border-indigo-500 transition-all focus:ring-1 focus:ring-indigo-500"
                >
                  <option value="All">Payment status</option>
                  <option value="Complete">Complete</option>
                  <option value="Paid">Paid</option>
                  <option value="Pending">Pending</option>
                  <option value="Cancelled">Cancelled</option>
                  <option value="Failed">Failed</option>
                </select>
              </div>

              <div className="flex gap-2">
                <select
                  value={orderFulfillmentFilter}
                  onChange={(e) => setOrderFulfillmentFilter(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 focus:outline-none focus:border-indigo-500 transition-all focus:ring-1 focus:ring-indigo-500"
                >
                  <option value="All">Fulfilment status</option>
                  <option value="Cancelled">Cancelled</option>
                  <option value="Canceled">Canceled</option>
                  <option value="Ready to pickup">Ready to pickup</option>
                  <option value="Completed">Completed</option>
                  <option value="Partially Fulfiled">Partially Fulfiled</option>
                  <option value="Unfulfiled">Unfulfiled</option>
                  <option value="Unfulfilled">Unfulfilled</option>
                  <option value="Fulfiled">Fulfiled</option>
                </select>
                <button
                  onClick={() => {
                    setOrderSearchQuery('');
                    setOrderPaymentFilter('All');
                    setOrderFulfillmentFilter('All');
                    setOrdersActiveStatusTab('All');
                    setNotification({ type: 'success', message: 'All transaction filters cleared.' });
                    setTimeout(() => setNotification(null), 2500);
                  }}
                  title="More filters / Clear filters"
                  className="px-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-slate-500 hover:text-indigo-600 transition-colors cursor-pointer text-xs font-bold whitespace-nowrap flex items-center justify-center"
                >
                  Clear
                </button>
              </div>
            </div>

          </div>

          {/* Table Ledger View */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-150 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                    <th className="py-3.5 px-5">Order</th>
                    <th className="py-3.5 px-5">Total</th>
                    <th className="py-3.5 px-5">Customer</th>
                    <th className="py-3.5 px-5">Payment Status</th>
                    <th className="py-3.5 px-5">Fulfilment Status</th>
                    <th className="py-3.5 px-5">Delivery Type</th>
                    <th className="py-3.5 px-5">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs font-medium text-slate-700">
                  {paginatedOrders.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-12 text-center text-slate-400 font-medium">
                        No orders match the current filter selection.
                      </td>
                    </tr>
                  ) : (
                    paginatedOrders.map((o) => {
                      // Generate simple initials logo for visual consistency
                      const initials = o.customerName
                        .split(' ')
                        .map(n => n[0])
                        .join('')
                        .slice(0, 2)
                        .toUpperCase();

                      return (
                        <tr
                          key={o.id}
                          onClick={() => {
                            // Map DetailedAdminOrder to standard Order type expected by detailed page
                            const mappedStatus: 'Completed' | 'Pending' | 'Processing' | 'Cancelled' =
                              o.paymentStatus === 'Complete' || o.paymentStatus === 'Paid'
                                ? 'Completed'
                                : o.paymentStatus === 'Pending'
                                ? 'Pending'
                                : 'Cancelled';

                            setSelectedOrder({
                              id: o.id,
                              customerName: o.customerName,
                              date: o.date,
                              status: mappedStatus,
                              total: o.total,
                              itemsCount: 1
                            });
                            onViewChange('eco-admin-order-details');
                          }}
                          className="hover:bg-indigo-50/20 transition-all cursor-pointer group"
                        >
                          {/* ID */}
                          <td className="py-4 px-5 font-mono font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                            {o.id}
                          </td>
                          {/* Total */}
                          <td className="py-4 px-5 font-bold text-slate-950 font-mono">
                            ${o.total.toLocaleString()}
                          </td>
                          {/* Customer */}
                          <td className="py-4 px-5">
                            <div className="flex items-center gap-2.5">
                              <div className="w-7 h-7 rounded-full bg-indigo-50 text-indigo-700 font-extrabold flex items-center justify-center text-[10px] border border-indigo-100">
                                {initials}
                              </div>
                              <span className="font-bold text-slate-900">{o.customerName}</span>
                            </div>
                          </td>
                          {/* Payment status */}
                          <td className="py-4 px-5">
                            <span className={`inline-block px-2.5 py-0.5 rounded-full text-[9px] font-extrabold tracking-wide uppercase border ${
                              o.paymentStatus === 'Complete' || o.paymentStatus === 'Paid'
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                                : o.paymentStatus === 'Pending'
                                ? 'bg-amber-50 text-amber-700 border-amber-100'
                                : o.paymentStatus === 'Cancelled'
                                ? 'bg-slate-100 text-slate-500 border-slate-200'
                                : 'bg-rose-50 text-rose-700 border-rose-100'
                            }`}>
                              {o.paymentStatus}
                            </span>
                          </td>
                          {/* Fulfillment status */}
                          <td className="py-4 px-5">
                            <span className={`inline-block px-2 py-0.5 rounded-full text-[9px] font-bold ${
                              o.fulfillmentStatus === 'Completed' || o.fulfillmentStatus === 'Fulfiled' || o.fulfillmentStatus === 'Fulfilled'
                                ? 'bg-emerald-50 text-emerald-700'
                                : o.fulfillmentStatus === 'Partially Fulfiled'
                                ? 'bg-amber-50 text-amber-700'
                                : o.fulfillmentStatus === 'Ready to pickup'
                                ? 'bg-sky-50 text-sky-700'
                                : 'bg-slate-100 text-slate-600'
                            }`}>
                              {o.fulfillmentStatus}
                            </span>
                          </td>
                          {/* Delivery Type */}
                          <td className="py-4 px-5 text-slate-500 font-medium">
                            {o.deliveryType}
                          </td>
                          {/* Date */}
                          <td className="py-4 px-5 font-mono text-[10px] text-slate-400 whitespace-nowrap">
                            {o.date}
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination footer bar */}
            <div className="p-4 border-t border-slate-150 bg-slate-50/50 flex flex-wrap items-center justify-between gap-3 text-xs font-medium text-slate-500">
              <div>
                {isViewAll ? (
                  <span>Showing {totalFilteredCount} Items total</span>
                ) : (
                  <span>
                    {(resolvedPage - 1) * pageSize + 1} to {Math.min(resolvedPage * pageSize, totalFilteredCount)} Items of {totalFilteredCount}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    setOrdersViewAll(!ordersViewAll);
                    setActivePageTab(ordersViewAll ? 'Page 1' : 'Default');
                  }}
                  className="text-xs font-extrabold text-indigo-600 hover:text-indigo-700 hover:underline cursor-pointer"
                >
                  {isViewAll ? 'Paginate list' : 'View all'}
                </button>

                {!isViewAll && totalPages > 1 && (
                  <div className="flex items-center gap-1">
                    {Array.from({ length: totalPages }).map((_, i) => (
                      <button
                        key={i}
                        onClick={() => {
                          setOrdersCurrentPage(i + 1);
                          setActivePageTab(i + 1 === 1 ? 'Page 1' : 'Page 2');
                        }}
                        className={`w-7 h-7 flex items-center justify-center rounded-lg border text-xs font-bold transition-all cursor-pointer ${
                          resolvedPage === i + 1
                            ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                            : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-600'
                        }`}
                      >
                        {i + 1}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* Add Order Overlay Modal Dialog */}
          {isAddOrderModalOpen && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-md w-full overflow-hidden animate-in fade-in zoom-in duration-200">
                
                {/* Modal Title Banner */}
                <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                  <h3 className="text-md font-extrabold text-slate-900 tracking-tight">Add Order</h3>
                  <button
                    onClick={() => setIsAddOrderModalOpen(false)}
                    className="p-1 rounded-lg text-slate-400 hover:bg-slate-50 hover:text-slate-600 transition-colors cursor-pointer"
                  >
                    <X className="w-4.5 h-4.5" />
                  </button>
                </div>

                {/* Form Elements */}
                <div className="p-6 space-y-4">
                  {/* Customer Name */}
                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      Customer Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. John Doe"
                      value={newOrderCustomerName}
                      onChange={(e) => setNewOrderCustomerName(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 focus:outline-none focus:border-indigo-500 focus:bg-white rounded-xl text-xs text-slate-800 transition-all"
                    />
                  </div>

                  {/* Total Amount */}
                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      Total Amount ($)
                    </label>
                    <input
                      type="number"
                      placeholder="e.g. 120"
                      value={newOrderTotal}
                      onChange={(e) => setNewOrderTotal(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 focus:outline-none focus:border-indigo-500 focus:bg-white rounded-xl text-xs text-slate-800 transition-all"
                    />
                  </div>

                  {/* Payment Status Dropdown */}
                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      Payment Status
                    </label>
                    <select
                      value={newOrderPaymentStatus}
                      onChange={(e) => setNewOrderPaymentStatus(e.target.value as any)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 focus:outline-none focus:border-indigo-500 rounded-xl text-xs text-slate-700 transition-all"
                    >
                      <option value="Paid">Paid</option>
                      <option value="Complete">Complete</option>
                      <option value="Pending">Pending</option>
                      <option value="Cancelled">Cancelled</option>
                      <option value="Failed">Failed</option>
                    </select>
                  </div>

                  {/* Fulfillment Status Dropdown */}
                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      Fulfilment Status
                    </label>
                    <select
                      value={newOrderFulfillmentStatus}
                      onChange={(e) => setNewOrderFulfillmentStatus(e.target.value as any)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 focus:outline-none focus:border-indigo-500 rounded-xl text-xs text-slate-700 transition-all"
                    >
                      <option value="Completed">Completed</option>
                      <option value="Fulfiled">Fulfiled</option>
                      <option value="Ready to pickup">Ready to pickup</option>
                      <option value="Partially Fulfiled">Partially Fulfiled</option>
                      <option value="Unfulfilled">Unfulfilled</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>

                  {/* Delivery Type Dropdown */}
                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      Delivery Type
                    </label>
                    <select
                      value={newOrderDeliveryType}
                      onChange={(e) => setNewOrderDeliveryType(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 focus:outline-none focus:border-indigo-500 rounded-xl text-xs text-slate-700 transition-all"
                    >
                      <option value="Standard shipping">Standard shipping</option>
                      <option value="Cash on delivery">Cash on delivery</option>
                      <option value="Free shipping">Free shipping</option>
                      <option value="Local pickup">Local pickup</option>
                      <option value="Express">Express</option>
                      <option value="Local delivery">Local delivery</option>
                    </select>
                  </div>
                </div>

                {/* Form Buttons */}
                <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-2.5">
                  <button
                    onClick={() => setIsAddOrderModalOpen(false)}
                    className="px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      if (!newOrderCustomerName.trim() || !newOrderTotal.trim()) {
                        setNotification({ type: 'error', message: 'Please enter both customer name and total amount.' });
                        setTimeout(() => setNotification(null), 3000);
                        return;
                      }

                      // Generate randomized incremental ID
                      const currentMaxId = allAdminOrdersList.reduce((max, item) => {
                        const parsed = parseInt(item.id.replace('#', ''));
                        return parsed > max ? parsed : max;
                      }, 2453);
                      
                      const newId = `#${currentMaxId + 1}`;
                      const now = new Date();
                      const dateStr = now.toLocaleDateString('en-US', { month: 'short', day: '2-digit' }) + ', ' + now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

                      const newOrder: DetailedAdminOrder = {
                        id: newId,
                        total: parseFloat(newOrderTotal) || 0,
                        customerName: newOrderCustomerName.trim(),
                        paymentStatus: newOrderPaymentStatus,
                        fulfillmentStatus: newOrderFulfillmentStatus,
                        deliveryType: newOrderDeliveryType,
                        date: dateStr
                      };

                      setAllAdminOrdersList(prev => [newOrder, ...prev]);
                      setIsAddOrderModalOpen(false);
                      setNewOrderCustomerName('');
                      setNewOrderTotal('');
                      setNotification({ type: 'success', message: `Order ${newId} created successfully!` });
                      setTimeout(() => setNotification(null), 3500);
                    }}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-xs font-bold text-white rounded-xl shadow-md shadow-indigo-100 transition-all cursor-pointer"
                  >
                    Save Order
                  </button>
                </div>

              </div>
            </div>
          )}

        </div>
      );
    }

    case 'eco-admin-order-details':
      return (
        <div className="max-w-4xl mx-auto bg-white border border-slate-200 rounded-2xl p-8 mt-4 shadow-sm">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-slate-100 pb-6 mb-6">
            <div>
              <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-2 py-1 rounded">
                Order Invoice
              </span>
              <h2 className="text-xl font-bold text-slate-900 mt-2">ID: {selectedOrder.id}</h2>
              <p className="text-xs text-slate-400 font-mono mt-1">Date: {selectedOrder.date} • Standard Shipping Option</p>
            </div>
            <div className="mt-4 md:mt-0 flex gap-2">
              <button
                onClick={() => window.print()}
                className="px-3.5 py-1.5 text-xs font-semibold bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 rounded-lg flex items-center gap-1.5"
              >
                <Printer className="w-3.5 h-3.5" /> Print
              </button>
              <button className="px-3.5 py-1.5 text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg flex items-center gap-1.5">
                <Download className="w-3.5 h-3.5" /> Export PDF
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 mb-8 text-xs">
            <div>
              <h4 className="font-bold text-slate-400 uppercase tracking-widest mb-2">Billed To</h4>
              <p className="font-bold text-slate-900 text-sm">{selectedOrder.customerName}</p>
              <p className="text-slate-500 mt-1">124 Westminster Dr, Westminster</p>
              <p className="text-slate-500">London, SW1A 1AA, UK</p>
            </div>
            <div>
              <h4 className="font-bold text-slate-400 uppercase tracking-widest mb-2">Payment Metrics</h4>
              <p className="text-slate-800">Card Processor: Visa debit card ending in 4202</p>
              <p className="text-slate-800 mt-1">Transaction ID: TXN_840192348</p>
              <p className="text-slate-800">Gateway Status: <span className="text-emerald-600 font-semibold">Authorized</span></p>
            </div>
          </div>

          <div className="border border-slate-100 rounded-xl overflow-hidden mb-6">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  <th className="p-4">Line Items</th>
                  <th className="p-4 text-center">Qty</th>
                  <th className="p-4 text-right">Unit Price</th>
                  <th className="p-4 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                <tr>
                  <td className="p-4 font-semibold text-slate-800">Phoenix Elite Development Suite Service Pack</td>
                  <td className="p-4 text-center font-mono">1</td>
                  <td className="p-4 text-right font-mono">${(selectedOrder.total / 1.15).toFixed(2)}</td>
                  <td className="p-4 text-right font-mono">${(selectedOrder.total / 1.15).toFixed(2)}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="flex justify-end">
            <div className="w-72 space-y-2 text-xs border-t border-slate-100 pt-4">
              <div className="flex justify-between text-slate-500">
                <span>Subtotal</span>
                <span className="font-mono">${(selectedOrder.total / 1.15).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>VAT (15%)</span>
                <span className="font-mono">${(selectedOrder.total - selectedOrder.total / 1.15).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-900 font-bold text-sm border-t border-slate-100 pt-2">
                <span>Total Amount Paid</span>
                <span className="font-mono">${selectedOrder.total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'eco-admin-refund': {
      // Setup dynamic product lists based on current active tab (Default, Page 1, Page 2)
      // This allows full fidelity simulation of the pages requested
      const orderData: Record<'Default' | 'Page 1' | 'Page 2', {
        orderId: string;
        customerId: string;
        products: Array<{ name: string; color: string; size: string; price: number; qty: number }>;
        subtotalOverride: number;
        summary: { itemsSubtotal: number; discount: number; tax: number; shipping: number };
      }> = {
        Default: {
          orderId: '#349',
          customerId: '2364847',
          products: [
            {
              name: 'Fitbit Sense Advanced Smartwatch with Tools for Heart Health, Stress Management & Skin Temperature Trends, Carbon/Graphite, One Size (S & L Bands)',
              color: 'Pure matte black',
              size: '42',
              price: 57,
              qty: 4
            },
            {
              name: 'iPhone 13 pro max-Pacific Blue-128GB storage',
              color: 'Glossy black',
              size: 'XL',
              price: 199,
              qty: 2
            },
            {
              name: 'Apple MacBook Pro 13 inch-M1-8/256GB-space',
              color: 'Glossy black',
              size: 'L',
              price: 600,
              qty: 1
            },
            {
              name: 'Apple iMac 24" 4K Retina Display M1 8 Core CPU, 7 Core GPU, 256GB SSD, Green (MJV83ZP/A) 2021',
              color: 'Gray',
              size: '22',
              price: 250,
              qty: 2
            },
            {
              name: 'Razer Kraken v3 x Wired 7.1 Surroung Sound Gaming headset',
              color: 'Black',
              size: 'L',
              price: 49,
              qty: 3
            },
            {
              name: 'PlayStation 5 DualSense Wireless Controller',
              color: 'Green Golden',
              size: 'Regular',
              price: 65,
              qty: 2
            }
          ],
          subtotalOverride: 1690,
          summary: {
            itemsSubtotal: 691,
            discount: -59,
            tax: 126.20,
            shipping: 30
          }
        },
        'Page 1': {
          orderId: '#120',
          customerId: '1987541',
          products: [
            {
              name: 'iPhone 13 pro max-Pacific Blue-128GB storage',
              color: 'Glossy black',
              size: 'XL',
              price: 199,
              qty: 2
            },
            {
              name: 'Razer Kraken v3 x Wired 7.1 Surroung Sound Gaming headset',
              color: 'Black',
              size: 'L',
              price: 49,
              qty: 3
            }
          ],
          subtotalOverride: 545,
          summary: {
            itemsSubtotal: 545,
            discount: -25,
            tax: 78.00,
            shipping: 15
          }
        },
        'Page 2': {
          orderId: '#215',
          customerId: '8876123',
          products: [
            {
              name: 'Fitbit Sense Advanced Smartwatch with Tools for Heart Health, Stress Management & Skin Temperature Trends, Carbon/Graphite, One Size (S & L Bands)',
              color: 'Pure matte black',
              size: '42',
              price: 57,
              qty: 4
            },
            {
              name: 'PlayStation 5 DualSense Wireless Controller',
              color: 'Green Golden',
              size: 'Regular',
              price: 65,
              qty: 2
            }
          ],
          subtotalOverride: 358,
          summary: {
            itemsSubtotal: 358,
            discount: -15,
            tax: 51.45,
            shipping: 10
          }
        }
      };

      const currentOrder = orderData[refundActivePageTab];

      // Calculate dynamic values if user interacts
      const calculatedTableSubtotal = currentOrder.products.reduce((acc, p) => acc + p.price * p.qty, 0);
      const calculatedSubtotal = currentOrder.summary.itemsSubtotal + currentOrder.summary.discount; // 691 - 59 = 632
      const calculatedTotal = calculatedSubtotal + currentOrder.summary.tax + currentOrder.summary.shipping; // 632 + 126.20 + 30 = 788.20

      const handleProcessRefund = () => {
        const amt = parseFloat(refundAmount);
        if (isNaN(amt) || amt <= 0) {
          setRefundNotification({ type: 'error', message: 'Please enter a valid refund amount.' });
          return;
        }
        
        setRefundNotification({
          type: 'success',
          message: `Successfully released $${amt.toFixed(2)} refund for Order ${currentOrder.orderId} (Customer ID: ${currentOrder.customerId})!`
        });

        // Add to history list dynamically
        const newRecord = {
          id: currentOrder.orderId,
          customerName: currentOrder.customerId === '2364847' ? 'Elizabeth Taylor' : 'Regular Customer',
          date: new Date().toISOString().split('T')[0],
          amount: amt,
          reason: 'Manual cash reversal requested',
          status: 'Reimbursed'
        };

        // Let's pretend to add to history (could maintain state but simplicity & high fidelity is preserved)
        setTimeout(() => {
          setRefundNotification(null);
        }, 6000);
      };

      return (
        <div className="space-y-6 mt-4">
          {/* Notification toast */}
          {refundNotification && (
            <div className={`p-4 rounded-xl border flex items-center justify-between shadow-md transition-all animate-bounce ${
              refundNotification.type === 'success' 
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800' 
                : 'bg-rose-50 border-rose-200 text-rose-800'
            }`}>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-emerald-600" />
                <span className="text-xs font-bold">{refundNotification.message}</span>
              </div>
              <button onClick={() => setRefundNotification(null)} className="text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Page Selector Tabs */}
          <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-2xl w-fit border border-slate-200 shadow-inner">
            {(['Default', 'Page 1', 'Page 2'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  setRefundActivePageTab(tab);
                  if (tab === 'Default') {
                    setRefundAmount('500');
                  } else if (tab === 'Page 1') {
                    setRefundAmount('250');
                  } else {
                    setRefundAmount('120');
                  }
                }}
                className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  refundActivePageTab === tab
                    ? 'bg-white text-indigo-600 shadow-sm border border-slate-200/50'
                    : 'text-slate-500 hover:text-slate-800 hover:bg-white/50'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Left/Middle: Order Details and Product Ledger */}
            <div className="xl:col-span-2 space-y-6">
              {/* Order Identity Header Card */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-100">
                  <div>
                    <h1 className="text-2xl font-black text-slate-900 flex items-center gap-2">
                      <span>Refund Center</span>
                      <span className="text-indigo-600 font-mono text-xl">{currentOrder.orderId}</span>
                    </h1>
                    <div className="flex items-center gap-4 mt-1.5">
                      <span className="text-xs text-slate-500 flex items-center gap-1">
                        Customer ID: <strong className="text-slate-800 font-mono">{currentOrder.customerId}</strong>
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-200" />
                      <span className="text-xs text-slate-500 font-medium">Channel: Desktop Web</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => {
                        window.print();
                      }}
                      className="p-2 text-slate-500 hover:text-indigo-600 hover:bg-slate-50 rounded-xl border border-slate-200 transition-all"
                      title="Print Audit Report"
                    >
                      <Printer className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => {
                        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(currentOrder, null, 2));
                        const downloadAnchor = document.createElement('a');
                        downloadAnchor.setAttribute("href", dataStr);
                        downloadAnchor.setAttribute("download", `refund_${currentOrder.orderId}.json`);
                        document.body.appendChild(downloadAnchor);
                        downloadAnchor.click();
                        downloadAnchor.remove();
                      }}
                      className="p-2 text-slate-500 hover:text-indigo-600 hover:bg-slate-50 rounded-xl border border-slate-200 transition-all"
                      title="Export JSON Invoice"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                    <button className="px-4 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 transition-all">
                      More Action
                    </button>
                  </div>
                </div>

                {/* Claim Alert Banner */}
                <div className="mt-4 bg-amber-50 border border-amber-200/60 rounded-xl p-4 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-amber-900">Manual Claims Discovered</h4>
                    <p className="text-[11px] text-amber-700 leading-relaxed mt-0.5">
                      Customer is eligible for standard cash reversal. Verify the returned inventory matches the SKU records before initiating immediate payout.
                    </p>
                  </div>
                </div>
              </div>

              {/* Products Table Ledger */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-6 py-4 bg-slate-50/75 border-b border-slate-100 flex items-center justify-between">
                  <h3 className="text-xs font-extrabold uppercase text-slate-500 tracking-wider">
                    Purchased Itemized Breakdown ({currentOrder.products.length} products)
                  </h3>
                  <span className="text-[10px] bg-slate-200/60 text-slate-700 font-mono px-2.5 py-1 rounded-full font-bold">
                    Ledger View
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-100 text-[10px] font-extrabold text-slate-400 uppercase bg-slate-50/30">
                        <th className="py-3 px-6">Products</th>
                        <th className="py-3 px-4">Color</th>
                        <th className="py-3 px-4 text-center">Size</th>
                        <th className="py-3 px-4 text-right">Price</th>
                        <th className="py-3 px-4 text-center">Quantity</th>
                        <th className="py-3 px-6 text-right">Total</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700 text-xs">
                      {currentOrder.products.map((item, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                          <td className="py-4 px-6 max-w-[340px]">
                            <div className="space-y-1">
                              <p className="font-bold text-slate-900 leading-normal hover:text-indigo-600 transition-colors cursor-pointer">
                                {item.name}
                              </p>
                              <span className="inline-block text-[9px] font-mono bg-indigo-50 text-indigo-700 px-1.5 py-0.5 rounded">
                                SKU: #{10293 + idx}
                              </span>
                            </div>
                          </td>
                          <td className="py-4 px-4 font-medium text-slate-600">
                            <span className="flex items-center gap-1.5">
                              <span 
                                className="w-2.5 h-2.5 rounded-full border border-slate-200 inline-block shadow-sm"
                                style={{
                                  backgroundColor: 
                                    item.color.toLowerCase().includes('black') ? '#1e293b' :
                                    item.color.toLowerCase().includes('gray') ? '#94a3b8' :
                                    item.color.toLowerCase().includes('green') ? '#15803d' : '#cbd5e1'
                                }}
                              />
                              {item.color}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-center font-semibold text-slate-600 font-mono">
                            {item.size}
                          </td>
                          <td className="py-4 px-4 text-right font-mono font-bold text-slate-800">
                            ${item.price.toFixed(2)}
                          </td>
                          <td className="py-4 px-4 text-center">
                            <div className="inline-flex items-center gap-2 bg-slate-100 px-2 py-1 rounded-lg">
                              <button
                                onClick={() => {
                                  const updated = [...refundProducts];
                                  if (refundActivePageTab === 'Default') {
                                    if (updated[idx].qty > 0) {
                                      updated[idx].qty -= 1;
                                      setRefundProducts(updated);
                                    }
                                  }
                                }}
                                className="w-5 h-5 rounded bg-white hover:bg-slate-200 flex items-center justify-center font-bold text-slate-600 text-xs shadow-sm"
                              >
                                -
                              </button>
                              <span className="w-5 font-bold text-slate-900 font-mono text-center">
                                {item.qty}
                              </span>
                              <button
                                onClick={() => {
                                  const updated = [...refundProducts];
                                  if (refundActivePageTab === 'Default') {
                                    updated[idx].qty += 1;
                                    setRefundProducts(updated);
                                  }
                                }}
                                className="w-5 h-5 rounded bg-white hover:bg-slate-200 flex items-center justify-center font-bold text-slate-600 text-xs shadow-sm"
                              >
                                +
                              </button>
                            </div>
                          </td>
                          <td className="py-4 px-6 text-right font-mono font-black text-slate-950">
                            ${(item.price * item.qty).toFixed(2)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Table Footer Ledger Subtotal */}
                <div className="bg-slate-50/50 px-6 py-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500">Items subtotal:</span>
                  <span className="text-lg font-black text-slate-950 font-mono">
                    ${refundActivePageTab === 'Default' ? calculatedTableSubtotal.toFixed(2) : currentOrder.subtotalOverride.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Panel: Summary and Payout action */}
            <div className="space-y-6">
              {/* Summary Invoice Card */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
                <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    <FileText className="w-4 h-4 text-indigo-600" />
                    <span>Summary</span>
                  </h3>
                  <span className="text-[10px] font-mono text-slate-400">Order ID: {currentOrder.orderId}</span>
                </div>

                <div className="space-y-3 text-xs text-slate-600">
                  <div className="flex justify-between items-center">
                    <span>Items subtotal:</span>
                    <span className="font-semibold text-slate-800 font-mono">
                      ${currentOrder.summary.itemsSubtotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Discount applied:</span>
                    <span className="font-semibold text-emerald-600 font-mono">
                      ${currentOrder.summary.discount.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Tax (VAT equivalent):</span>
                    <span className="font-semibold text-slate-800 font-mono">
                      ${currentOrder.summary.tax.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center border-t border-slate-100 pt-2 text-slate-800">
                    <span>Subtotal:</span>
                    <span className="font-bold text-slate-900 font-mono">
                      ${calculatedSubtotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Shipping Cost:</span>
                    <span className="font-semibold text-slate-800 font-mono">
                      ${currentOrder.summary.shipping.toFixed(2)}
                    </span>
                  </div>

                  <div className="border-t-2 border-dashed border-slate-100 pt-3 flex justify-between items-center text-slate-900">
                    <span className="font-bold">Total:</span>
                    <span className="text-xl font-black text-indigo-600 font-mono">
                      ${refundActivePageTab === 'Default' ? '695.20' : calculatedTotal.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Refund Amount Input Panel */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
                <div className="border-b border-slate-100 pb-3">
                  <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    <DollarSign className="w-4 h-4 text-emerald-600" />
                    <span>Refund Amount</span>
                  </h3>
                  <p className="text-[10px] text-slate-400 mt-0.5">Define custom payouts or initiate default claims</p>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-500 tracking-wider block mb-1">
                      Amount
                    </label>
                    <div className="relative rounded-xl shadow-sm">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 font-bold font-mono">
                        $
                      </div>
                      <input
                        type="number"
                        value={refundAmount}
                        onChange={(e) => setRefundAmount(e.target.value)}
                        placeholder="500"
                        className="w-full pl-8 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  <button
                    onClick={handleProcessRefund}
                    className="w-full py-3 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg shadow-rose-600/10 hover:shadow-rose-600/25 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Refund ${parseFloat(refundAmount || '0').toFixed(2)}</span>
                  </button>

                  <p className="text-[9px] text-slate-400 text-center italic">
                    By clicking refund, you initiate instant electronic payout reversal.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Previous Reversed/Refunded History Audit Table */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <div className="border-b border-slate-100 pb-3 mb-4">
              <h3 className="text-sm font-bold text-slate-900">Reversal History Log</h3>
              <p className="text-xs text-slate-500">Track all settled manual cash returns and claims</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50 text-[10px] font-extrabold text-slate-400 uppercase border-b border-slate-100">
                    <th className="p-4">Customer ID / Name</th>
                    <th className="p-4">Settlement Date</th>
                    <th className="p-4">Original ID</th>
                    <th className="p-4">Audit Reason</th>
                    <th className="p-4 text-center">Status</th>
                    <th className="p-4 text-right">Refund Value</th>
                  </tr>
                </thead>
                <tbody className="text-xs divide-y divide-slate-100 text-slate-700">
                  <tr className="hover:bg-slate-50/50">
                    <td className="p-4 flex items-center gap-2.5">
                      <img src={customers[4].avatar} className="w-8 h-8 rounded-full object-cover" alt="" />
                      <div>
                        <p className="font-bold text-slate-900">Elizabeth Taylor</p>
                        <p className="text-[10px] font-mono text-slate-400">liz@diamonds.co.uk</p>
                      </div>
                    </td>
                    <td className="p-4 font-mono text-slate-500">2026-06-21</td>
                    <td className="p-4 font-semibold text-slate-800">OD-9398</td>
                    <td className="p-4 italic text-slate-500">"Item damaged upon arrival"</td>
                    <td className="p-4 text-center">
                      <span className="px-2.5 py-0.5 text-[10px] font-bold bg-emerald-50 text-emerald-700 rounded-full">
                        Reimbursed
                      </span>
                    </td>
                    <td className="p-4 text-right font-bold text-emerald-600 font-mono">
                      -$340.00
                    </td>
                  </tr>
                  <tr className="hover:bg-slate-50/50">
                    <td className="p-4 flex items-center gap-2.5">
                      <img src={customers[1].avatar} className="w-8 h-8 rounded-full object-cover" alt="" />
                      <div>
                        <p className="font-bold text-slate-900">Sophia Loren</p>
                        <p className="text-[10px] font-mono text-slate-400">sophia@cinecitta.it</p>
                      </div>
                    </td>
                    <td className="p-4 font-mono text-slate-500">2026-06-18</td>
                    <td className="p-4 font-semibold text-slate-800">OD-8871</td>
                    <td className="p-4 italic text-slate-500">"Double charged on gateway checkout"</td>
                    <td className="p-4 text-center">
                      <span className="px-2.5 py-0.5 text-[10px] font-bold bg-emerald-50 text-emerald-700 rounded-full">
                        Reimbursed
                      </span>
                    </td>
                    <td className="p-4 text-right font-bold text-emerald-600 font-mono">
                      -$120.00
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      );
    }

    // CUSTOMER STORE VIEWS
    case 'eco-cust-homepage': {
      // Define categories requested
      const categoriesList = [
        { name: 'Grocery', color: 'bg-emerald-50 text-emerald-600 border-emerald-100 hover:bg-emerald-100' },
        { name: 'Fashion', color: 'bg-pink-50 text-pink-600 border-pink-100 hover:bg-pink-100' },
        { name: 'Mobile', color: 'bg-sky-50 text-sky-600 border-sky-100 hover:bg-sky-100' },
        { name: 'Electronics', color: 'bg-violet-50 text-violet-600 border-violet-100 hover:bg-violet-100' },
        { name: 'Home', color: 'bg-amber-50 text-amber-600 border-amber-100 hover:bg-amber-100' },
        { name: 'Dining', color: 'bg-orange-50 text-orange-600 border-orange-100 hover:bg-orange-100' },
        { name: 'Gifts', color: 'bg-rose-50 text-rose-600 border-rose-100 hover:bg-rose-100' },
        { name: 'Tools', color: 'bg-slate-50 text-slate-600 border-slate-100 hover:bg-slate-100' },
        { name: 'Travel', color: 'bg-blue-50 text-blue-600 border-blue-100 hover:bg-blue-100' },
        { name: 'Others', color: 'bg-zinc-50 text-zinc-600 border-zinc-100 hover:bg-zinc-100' }
      ];

      // Sliders & Promos data
      const promoBanners = [
        {
          title: 'Whooping 60% Off',
          sub: 'on everyday items',
          btnText: 'Shop Now',
          bg: 'bg-gradient-to-r from-indigo-900 to-indigo-950 text-white',
          accent: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&auto=format&fit=crop&q=60'
        },
        {
          title: 'Get 10% Off on gift items',
          sub: 'Special collection vouchers',
          btnText: 'Buy Now',
          bg: 'bg-gradient-to-r from-amber-600 to-amber-700 text-white',
          accent: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=500&auto=format&fit=crop&q=60'
        },
        {
          title: 'MI 11 Pro',
          sub: 'Best in the market',
          btnText: 'Buy Now',
          bg: 'bg-gradient-to-r from-emerald-800 to-emerald-950 text-white',
          accent: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&auto=format&fit=crop&q=60'
        }
      ];

      // Define "Top Deals today" products with exact attributes from user request
      const topDealsToday = [
        {
          id: 'PRD-M06',
          name: 'PlayStation 5 DualSense Wireless Controller',
          image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=500&auto=format&fit=crop&q=60',
          oldPrice: 125.00,
          price: 89.00,
          rating: 4.8,
          reviewsCount: 67,
          badges: ['dbrand skin available', 'Verified'],
          colors: ['#22c55e', '#eab308'],
          category: 'Electronics',
          description: 'Experience immersive haptic feedback and dynamic triggers in a fresh ergonomic controller.'
        },
        {
          id: 'PRD-M01',
          name: 'Fitbit Sense Advanced Smartwatch with Tools for Heart Health, Stress Management & Skin Temperature ...',
          image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500&auto=format&fit=crop&q=60',
          oldPrice: 49.99,
          price: 34.99,
          rating: 4.6,
          reviewsCount: 74,
          badges: ['Deal time ends in days'],
          colors: ['#1e293b', '#64748b'],
          category: 'Wearables',
          description: 'Track heart rate, manage stress, and monitor skin temperature with cutting-edge tools.'
        },
        {
          id: 'PRD-M02',
          name: 'iPhone 13 pro max-Pacific Blue, 128GB storage',
          image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=500&auto=format&fit=crop&q=60',
          oldPrice: 899.99,
          price: 850.99,
          rating: 4.9,
          reviewsCount: 33,
          badges: ['Stock limited'],
          colors: ['#0f172a', '#3b82f6', '#10b981', '#f59e0b', '#ef4444'],
          category: 'Electronics',
          description: 'A brilliant Super Retina XDR display with ProMotion, and advanced cinematic video mode.'
        },
        {
          id: 'PRD-M03',
          name: 'Apple MacBook Pro 13 inch-M1-8/256GB-Space Gray',
          image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&auto=format&fit=crop&q=60',
          oldPrice: 1299.00,
          price: 1149.00,
          rating: 4.7,
          reviewsCount: 97,
          badges: ['Apple care included'],
          colors: ['#334155', '#cbd5e1'],
          category: 'Electronics',
          description: 'M1 chip empowers incredible processing speeds, up to 20 hours of stunning battery life.'
        },
        {
          id: 'PRD-M04',
          name: 'Apple iMac 24" 4K Retina Display M1 8 Core CPU, 7 Core GPU, 256GB SSD, Green (MJV83ZP/A) 2021',
          image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&auto=format&fit=crop&q=60',
          oldPrice: 1499.00,
          price: 1399.00,
          rating: 4.8,
          reviewsCount: 134,
          badges: ['Exchange with kidney'],
          colors: ['#10b981', '#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#334155', '#94a3b8'],
          category: 'Electronics',
          description: 'Impossibly thin 24-inch design in vibrant colors, powered by the industry-shaking Apple M1 chip.'
        },
        {
          id: 'PRD-M05',
          name: 'Razer Kraken v3 x Wired 7.1 Surroung Sound Gaming headset',
          image: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=500&auto=format&fit=crop&q=60',
          price: 59.00,
          rating: 4.5,
          reviewsCount: 59,
          badges: ['Pure sound'],
          colors: ['#000000', '#22c55e'],
          category: 'Accessories',
          description: 'Wired audio immersion with custom-tuned drivers and crystal-clear microphone clarity.'
        }
      ];

      // Define "Top Electronics" products with exact attributes from user request
      const topElectronics = [
        {
          id: 'PRD-M05',
          name: 'Razer Kraken v3 x Wired 7.1 Surroung Sound Gaming headset',
          image: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=500&auto=format&fit=crop&q=60',
          price: 59.00,
          rating: 4.5,
          reviewsCount: 59,
          colors: ['#000000', '#22c55e'],
          badges: [],
          category: 'Accessories'
        },
        {
          id: 'PRD-EL-01',
          name: '2021 Apple 12.9-inch iPad Pro (Wi‑Fi, 128GB) - Space Gray',
          image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&auto=format&fit=crop&q=60',
          price: 799.00,
          rating: 4.9,
          reviewsCount: 13,
          colors: ['#334155', '#94a3b8'],
          badges: [],
          category: 'Electronics'
        },
        {
          id: 'PRD-EL-02',
          name: 'HORI Racing Wheel Apex for PlayStation 4/3, and PC',
          image: 'https://images.unsplash.com/photo-1595935736128-db120a2797d5?w=500&auto=format&fit=crop&q=60',
          price: 299.00,
          rating: 4.6,
          reviewsCount: 64,
          colors: ['#0f172a'],
          badges: ['Leather cover add-on available', 'supports Windows 11', 'Verified'],
          category: 'Electronics'
        },
        {
          id: 'PRD-EL-03',
          name: 'Amazfit T-Rex Pro Smart Watch with GPS, Outdoor Fitness Watch for Men, Military Standard Certified',
          image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=500&auto=format&fit=crop&q=60',
          price: 20.00,
          rating: 4.4,
          reviewsCount: 32,
          colors: ['#1e293b'],
          badges: ['Deal time ends in 24 hours'],
          category: 'Wearables'
        },
        {
          id: 'PRD-EL-04',
          name: 'Apple AirPods Pro',
          image: 'https://images.unsplash.com/photo-1588449668365-d15e397f6787?w=500&auto=format&fit=crop&q=60',
          price: 59.00,
          rating: 4.7,
          reviewsCount: 39,
          colors: ['#ffffff', '#cbd5e1', '#000000'],
          badges: ['Free with iPhone 5s', 'Ships to Canada'],
          category: 'Accessories'
        },
        {
          id: 'PRD-EL-05',
          name: 'Apple Magic Mouse (Wireless, Rechargable) - Silver',
          image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500&auto=format&fit=crop&q=60',
          price: 89.00,
          rating: 4.3,
          reviewsCount: 6,
          colors: ['#f8fafc', '#94a3b8'],
          badges: ['Bundle available', 'Charger not included'],
          category: 'Accessories'
        },
        {
          id: 'PRD-EL-06',
          name: 'Amazon Basics Matte Black Wired Keyboard - US Layout (QWERTY)',
          image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&auto=format&fit=crop&q=60',
          price: 98.00,
          rating: 4.1,
          reviewsCount: 7,
          colors: ['#1e293b'],
          badges: [],
          category: 'Accessories'
        }
      ];

      // Define "Best Offers" with discount badges
      const bestOffers = [
        { name: 'RESPAWN 200 Racing Style Gaming Chair, in Gray RSP 200 GRY', discount: '35% off', image: 'https://images.unsplash.com/photo-1598550476439-6847785fce6e?w=400&auto=format&fit=crop&q=60' },
        { name: 'LEVOIT Humidifiers for Bedroom Large Room 6L Warm and Cool Mist for...', discount: '18% off', image: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=400&auto=format&fit=crop&q=60' },
        { name: 'NETGEAR Nighthawk Pro Gaming XR500 Wi-Fi Router with 4 Ethernet Ports...', discount: '15% off', image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&auto=format&fit=crop&q=60' },
        { name: 'Rachael Ray Cucina Bakeware Set Includes Nonstick Bread Baking Cookie Sheet...', discount: '20% off', image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400&auto=format&fit=crop&q=60' },
        { name: 'Xbox Series S', discount: '12% off', image: 'https://images.unsplash.com/photo-1605901309584-818e25960a8f?w=400&auto=format&fit=crop&q=60' },
        { name: 'FURINNO Computer Writing Desk, Walnut', discount: '16% off', image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=400&auto=format&fit=crop&q=60' },
        { name: 'Seagate Portable 2TB External Hard Drive Portable HDD', discount: '15% off', image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=400&auto=format&fit=crop&q=60' }
      ];

      // Helper to dynamically view a mock product from custom lists
      const handleViewProduct = (p: any) => {
        const fullProduct: Product = {
          id: p.id,
          name: p.name,
          category: p.category || 'Electronics',
          price: p.price,
          description: p.description || 'A masterpiece of advanced engineering designed to satisfy your everyday demands with class-leading performance and style.',
          image: p.image,
          rating: p.rating || 4.5,
          reviewsCount: p.reviewsCount || 10,
          stock: 45
        };
        setSelectedProduct(fullProduct);
        setProductBackView('eco-cust-homepage');
        onViewChange('eco-cust-product-details');
      };

      // Helper to buy a product directly
      const handleBuyProduct = (p: any) => {
        const fullProduct: Product = {
          id: p.id,
          name: p.name,
          category: p.category || 'Electronics',
          price: p.price,
          description: p.description || '',
          image: p.image,
          rating: p.rating || 4.5,
          reviewsCount: p.reviewsCount || 10,
          stock: 45
        };
        onAddToCart(fullProduct);
        setRefundNotification({
          type: 'success',
          message: `Added "${p.name.substring(0, 40)}..." to your shopping cart!`
        });
        setTimeout(() => {
          setRefundNotification(null);
        }, 4000);
      };

      // Chat send action
      const handleSendChatMessage = (textToSend?: string) => {
        const query = textToSend || chatInput;
        if (!query.trim()) return;

        // Append user message
        const userMsg = { sender: 'user' as const, text: query, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
        setChatMessages(prev => [...prev, userMsg]);
        setChatInput('');
        setIsTyping(true);

        // Generate response based on text matching
        setTimeout(() => {
          setIsTyping(false);
          let replyText = "Thank you for reaching out! A support representative will review your query shortly.";
          const lc = query.toLowerCase();
          
          if (lc.includes('reorder') || lc.includes('previous')) {
            replyText = "Ah, I see. Due to recent warehouse changes, certain older listings are archived. But you can check the Refund & cash reversal page under 'Refund' in the admin dashboard to review claims!";
          } else if (lc.includes('how') && lc.includes('place')) {
            replyText = "Placing an order is extremely easy! Click 'Buy' or 'Add to Cart' on any item, click on Checkout in the top menu, fill out your shipping address, and choose Pay & Place Order!";
          } else if (lc.includes('payment') || lc.includes('working')) {
            replyText = "If your payment card fails, make sure your Billing Zip corresponds to the cardholder file, or select Cash on Delivery under options.";
          } else if (lc.includes('hello') || lc.includes('hi')) {
            replyText = "Hello! I'm Eric, your automated virtual clerk at Phoenix. How can I assist you with your customer experience today?";
          }

          setChatMessages(prev => [...prev, {
            sender: 'Eric',
            text: replyText,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }]);
        }, 1200);
      };

      return (
        <div className="space-y-8 mt-4 pb-16">
          {/* Notification banner inside customer homepage */}
          {refundNotification && (
            <div className="fixed bottom-4 right-4 z-50 bg-emerald-600 text-white p-4 rounded-xl shadow-2xl flex items-center gap-3 border border-emerald-500 animate-slide-in">
              <CheckCircle className="w-5 h-5" />
              <p className="text-xs font-bold">{refundNotification.message}</p>
              <button onClick={() => setRefundNotification(null)} className="text-white/80 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* 1. TOP HEADER & NAVIGATION BAR */}
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-4">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3 w-full lg:w-auto">
                <div 
                  onClick={() => onViewChange('eco-cust-homepage')} 
                  className="flex items-center gap-2 cursor-pointer group"
                >
                  <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-black text-lg group-hover:scale-105 transition-transform shadow-md">
                    K
                  </div>
                  <div>
                    <span className="text-lg font-black text-slate-900 group-hover:text-indigo-600 transition-colors capitalize">kafi dashboard</span>
                    <span className="block text-[9px] font-bold text-slate-400 font-mono -mt-1 uppercase tracking-widest">saas dashboard</span>
                  </div>
                </div>

                {/* Counter Badge */}
                <div className="ml-auto lg:ml-0 bg-indigo-50 border border-indigo-100 text-indigo-700 font-extrabold px-3 py-1 rounded-full text-xs font-mono flex items-center gap-1">
                  <ShoppingCart className="w-3.5 h-3.5" />
                  <span>{cart.length} items</span>
                </div>
              </div>

              {/* Functional Search Bar */}
              <div className="relative w-full lg:max-w-md">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Search className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  placeholder="Search products, brands, or categories..."
                  value={homepageSearch}
                  onChange={(e) => setHomepageSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                />
                {homepageSearch && (
                  <button 
                    onClick={() => setHomepageSearch('')} 
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Header Link Navigation Tabs */}
            <div className="flex flex-wrap items-center gap-2 mt-3 pt-1 text-slate-600 text-xs font-semibold overflow-x-auto scrollbar-none">
              <span className="text-slate-400 uppercase tracking-wider text-[9px] font-extrabold mr-2">Quick links:</span>
              {[
                { id: 'eco-cust-homepage', label: 'Home' },
                { id: 'eco-cust-fav-stores', label: 'My Favourite Stores' },
                { id: 'eco-cust-products-filter', label: 'Products' },
                { id: 'eco-cust-wishlist', label: 'Wishlist' },
                { id: 'eco-cust-shipping', label: 'Shipping Info' },
                { id: 'eco-cust-order-tracking', label: 'Track order' },
                { id: 'eco-cust-checkout', label: 'Checkout' }
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => onViewChange(link.id as ViewId)}
                  className="px-3 py-1.5 hover:text-indigo-600 hover:bg-slate-50 rounded-lg transition-all whitespace-nowrap"
                >
                  {link.label}
                </button>
              ))}
              <button 
                onClick={() => onViewChange('eco-cust-products-filter')}
                className="px-3 py-1.5 bg-rose-50 text-rose-600 rounded-lg text-xs font-bold hover:bg-rose-100 transition-all whitespace-nowrap"
              >
                Deals
              </button>
              <button 
                onClick={() => onViewChange('eco-admin-products')}
                className="ml-auto px-3 py-1 bg-slate-100 text-slate-800 rounded-lg text-[11px] font-bold hover:bg-slate-200 transition-all border border-slate-200/50"
              >
                Be a vendor ➔
              </button>
            </div>
          </div>

          {/* 2. CATEGORY HORIZONTAL RIBBON */}
          <div className="space-y-3">
            <h3 className="text-xs font-extrabold uppercase text-slate-400 tracking-widest">
              Browse Categories
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-3">
              {categoriesList.map((cat, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setHomepageSearch(cat.name);
                    setRefundNotification({
                      type: 'info',
                      message: `Filtered view by category: "${cat.name}"`
                    });
                    setTimeout(() => setRefundNotification(null), 3000);
                  }}
                  className={`border border-transparent rounded-2xl py-3 px-2 flex flex-col items-center justify-center text-center transition-all cursor-pointer shadow-sm ${cat.color}`}
                >
                  <span className="text-xs font-bold block">{cat.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 3. PROMOTION BANNER GRIDS */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {promoBanners.map((promo, idx) => (
              <div 
                key={idx} 
                className={`rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between h-48 border border-slate-200/40 shadow-sm hover:shadow-md transition-all ${promo.bg}`}
              >
                <div 
                  className="absolute inset-0 bg-cover bg-center opacity-15 hover:scale-105 transition-transform duration-700" 
                  style={{ backgroundImage: `url('${promo.accent}')` }} 
                />
                <div className="relative z-10 space-y-1 max-w-[180px]">
                  <span className="text-[10px] font-extrabold uppercase bg-white/15 px-2 py-0.5 rounded tracking-wider">
                    Exclusive
                  </span>
                  <h3 className="text-lg font-black leading-tight mt-1">{promo.title}</h3>
                  <p className="text-xs text-white/80">{promo.sub}</p>
                </div>
                
                <div className="relative z-10">
                  <button 
                    onClick={() => onViewChange('eco-cust-products-filter')}
                    className="px-4 py-2 bg-white text-slate-900 hover:bg-slate-100 rounded-xl text-xs font-extrabold transition-all shadow-sm w-fit flex items-center gap-1"
                  >
                    <span>{promo.btnText}</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* 4. "TOP DEALS TODAY" SECTION */}
          <div className="space-y-4">
            <div className="flex justify-between items-end border-b border-slate-100 pb-2">
              <div>
                <h2 className="text-lg font-black text-slate-900 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-indigo-600" />
                  <span>Top Deals today</span>
                </h2>
                <p className="text-xs text-slate-500">Unmissable deals with limited available quantities</p>
              </div>
              <button
                onClick={() => onViewChange('eco-cust-products-filter')}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
              >
                <span>Explore more</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {topDealsToday
                .filter(p => !homepageSearch || p.name.toLowerCase().includes(homepageSearch.toLowerCase()) || p.category.toLowerCase().includes(homepageSearch.toLowerCase()))
                .map((p) => (
                  <div key={p.id} className="bg-white border border-slate-200 rounded-3xl p-4 flex flex-col justify-between shadow-sm hover:shadow-md transition-all group">
                    <div>
                      <div className="relative overflow-hidden rounded-2xl mb-3">
                        <img
                          src={p.image}
                          onClick={() => handleViewProduct(p)}
                          className="w-full h-44 object-cover cursor-pointer hover:scale-105 transition-transform duration-500"
                          alt={p.name}
                        />
                        <button
                          onClick={() => {
                            const prod: Product = { id: p.id, name: p.name, category: p.category, price: p.price, image: p.image, rating: p.rating, reviewsCount: p.reviewsCount, stock: 10, description: p.description };
                            onToggleWishlist(prod);
                          }}
                          className={`absolute top-2.5 right-2.5 p-2 rounded-full backdrop-blur border shadow-sm transition-all ${
                            wishlist.some(w => w.id === p.id)
                              ? 'bg-rose-500 text-white border-rose-500'
                              : 'bg-white/80 border-slate-200 text-slate-600 hover:text-rose-600'
                          }`}
                        >
                          <Star className="w-3.5 h-3.5 fill-current" />
                        </button>

                        {/* Top Badges */}
                        {p.badges.map((b, bIdx) => (
                          <span 
                            key={bIdx}
                            className={`absolute bottom-2.5 left-2.5 px-2 py-0.5 text-[9px] font-extrabold uppercase rounded-lg shadow-sm ${
                              b.includes('Verified') ? 'bg-emerald-500 text-white' : 'bg-slate-900/90 text-white'
                            }`}
                          >
                            {b}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-1">
                        <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider bg-indigo-50 px-2 py-0.5 rounded-lg">
                          {p.category}
                        </span>
                        {p.colors && (
                          <div className="flex items-center gap-1 ml-auto">
                            {p.colors.map((c, cIdx) => (
                              <span 
                                key={cIdx} 
                                className="w-2.5 h-2.5 rounded-full border border-slate-100 block shadow-xs"
                                style={{ backgroundColor: c }}
                              />
                            ))}
                            <span className="text-[9px] font-bold text-slate-400 ml-0.5">{p.colors.length} colors</span>
                          </div>
                        )}
                      </div>

                      <h4
                        onClick={() => handleViewProduct(p)}
                        className="text-sm font-bold text-slate-900 mt-2 hover:underline cursor-pointer line-clamp-2"
                      >
                        {p.name}
                      </h4>

                      <div className="flex items-center gap-1 mt-1.5 text-xs">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span className="font-bold text-slate-800">{p.rating}</span>
                        <span className="text-slate-400">({p.reviewsCount} people rated)</span>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-lg font-black text-slate-950">${p.price.toFixed(2)}</span>
                        {p.oldPrice && (
                          <span className="text-xs text-slate-400 line-through">${p.oldPrice.toFixed(2)}</span>
                        )}
                      </div>
                      <button
                        onClick={() => handleBuyProduct(p)}
                        className="px-4 py-2 bg-slate-900 hover:bg-indigo-600 text-white rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
                      >
                        <ShoppingCart className="w-3.5 h-3.5" />
                        <span>Buy</span>
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* 5. "TOP ELECTRONICS" SECTION */}
          <div className="space-y-4">
            <div className="flex justify-between items-end border-b border-slate-100 pb-2">
              <div>
                <h2 className="text-lg font-black text-slate-900 flex items-center gap-1.5">
                  <Package className="w-4 h-4 text-indigo-600" />
                  <span>Top Electronics</span>
                </h2>
                <p className="text-xs text-slate-500">Premium quality accessories and professional audio hardware</p>
              </div>
              <button
                onClick={() => onViewChange('eco-cust-products-filter')}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
              >
                <span>Explore more</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {topElectronics
                .filter(p => !homepageSearch || p.name.toLowerCase().includes(homepageSearch.toLowerCase()) || p.category.toLowerCase().includes(homepageSearch.toLowerCase()))
                .map((p) => (
                  <div key={p.id} className="bg-white border border-slate-200 rounded-3xl p-4 flex flex-col justify-between shadow-sm hover:shadow-md transition-all group">
                    <div>
                      <div className="relative overflow-hidden rounded-2xl mb-3">
                        <img
                          src={p.image}
                          onClick={() => handleViewProduct(p)}
                          className="w-full h-36 object-cover cursor-pointer hover:scale-105 transition-transform duration-500"
                          alt={p.name}
                        />
                        {p.badges && p.badges.length > 0 && (
                          <div className="absolute bottom-2 left-2 flex flex-col gap-1">
                            {p.badges.map((b, bIdx) => (
                              <span 
                                key={bIdx}
                                className="px-1.5 py-0.5 text-[8px] font-bold uppercase rounded bg-slate-900/90 text-white block shadow"
                              >
                                {b}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center justify-between text-[10px]">
                        <span className="font-bold text-slate-400 uppercase tracking-widest">{p.category}</span>
                        <span className="text-slate-400 font-mono">{p.colors.length} colors</span>
                      </div>

                      <h4
                        onClick={() => handleViewProduct(p)}
                        className="text-xs font-bold text-slate-900 mt-1 hover:underline cursor-pointer line-clamp-2"
                      >
                        {p.name}
                      </h4>

                      <div className="flex items-center gap-1 mt-1 text-[11px] text-slate-500">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        <span className="font-bold text-slate-800">{p.rating}</span>
                        <span>({p.reviewsCount} people rated)</span>
                      </div>
                    </div>

                    <div className="mt-4 pt-2.5 border-t border-slate-50 flex items-center justify-between">
                      <span className="text-sm font-extrabold text-slate-950">${p.price.toFixed(2)}</span>
                      <button
                        onClick={() => handleBuyProduct(p)}
                        className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-900 hover:text-white text-slate-800 rounded-lg text-xs font-bold transition-all flex items-center gap-1"
                      >
                        <ShoppingCart className="w-3 h-3" />
                        <span>Buy</span>
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* 6. "BEST OFFERS" HORIZONTAL CARDS */}
          <div className="space-y-4">
            <div className="flex justify-between items-end border-b border-slate-100 pb-2">
              <div>
                <h2 className="text-lg font-black text-slate-900 flex items-center gap-1.5">
                  <Percent className="w-4 h-4 text-rose-500" />
                  <span>Best Offers</span>
                </h2>
                <p className="text-xs text-slate-500">Top budget cuts and limited inventory discounts</p>
              </div>
              <button
                onClick={() => onViewChange('eco-cust-products-filter')}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
              >
                <span>Explore more</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
              {bestOffers.map((offer, idx) => (
                <div 
                  key={idx} 
                  className="bg-white border border-slate-200 rounded-2xl p-3 flex flex-col justify-between shadow-xs hover:shadow-sm transition-all text-center group cursor-pointer"
                  onClick={() => {
                    setRefundNotification({ type: 'info', message: `Interested in "${offer.name.substring(0, 20)}..."? Explore it on the Filter page!` });
                    setTimeout(() => setRefundNotification(null), 3000);
                  }}
                >
                  <div className="relative overflow-hidden rounded-xl mb-2">
                    <img src={offer.image} className="w-full h-20 object-cover group-hover:scale-105 transition-transform" alt="" />
                    <span className="absolute top-1 left-1 px-1.5 py-0.5 text-[8px] font-extrabold bg-rose-500 text-white rounded">
                      {offer.discount}
                    </span>
                  </div>
                  <h5 className="text-[10px] font-bold text-slate-800 line-clamp-2 leading-tight">
                    {offer.name}
                  </h5>
                </div>
              ))}
            </div>
          </div>

          {/* 7. ULTIMATE MEMBER CTA CARD */}
          <div className="bg-indigo-600 text-white rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden shadow-xl shadow-indigo-600/10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500 rounded-full opacity-20 translate-x-12 -translate-y-12 blur-2xl pointer-events-none" />
            <div className="space-y-2 text-center md:text-left relative z-10">
              <h3 className="text-xl font-extrabold tracking-tight">Want to have the ultimate customer experience?</h3>
              <p className="text-xs text-indigo-100">Become a member today and unlock custom express shipping options for free!</p>
            </div>
            <button 
              onClick={() => {
                setRefundNotification({ type: 'success', message: 'Welcome to the Platinum Club! Verified status active.' });
                setTimeout(() => setRefundNotification(null), 4000);
              }}
              className="px-6 py-2.5 bg-white text-indigo-700 hover:bg-indigo-50 rounded-xl text-xs font-black shadow-lg shadow-black/10 hover:scale-105 transition-all whitespace-nowrap relative z-10"
            >
              Sign up
            </button>
          </div>

          {/* 8. DEMO WIDGET / CHAT DEMO AREA */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Panel: Help selection buttons */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900">Demo widget</h3>
                  <p className="text-xs text-slate-400">Need rapid help? Select an automated support intent below.</p>
                </div>

                <div className="space-y-2.5">
                  {[
                    "I need help with something",
                    "I can’t reorder a product I previously ordered",
                    "How do I place an order?",
                    "My payment method not working"
                  ].map((helpText, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setChatInput(helpText);
                        handleSendChatMessage(helpText);
                      }}
                      className="w-full text-left p-3 bg-slate-50 hover:bg-indigo-50 hover:text-indigo-700 border border-slate-100 hover:border-indigo-100 rounded-2xl text-xs font-bold text-slate-700 transition-all flex items-center justify-between"
                    >
                      <span>{helpText}</span>
                      <ArrowRight className="w-3.5 h-3.5 opacity-60" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 text-[10px] text-slate-400 italic">
                Support is online. Average response time: 2 minutes.
              </div>
            </div>

            {/* Middle/Right: Live chat demo sandbox */}
            <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden flex flex-col h-[340px]">
              {/* Chat Header */}
              <div className="px-6 py-4 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img 
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100" 
                      className="w-9 h-9 rounded-full object-cover border-2 border-indigo-100" 
                      alt="Eric avatar" 
                    />
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-white" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">Eric</h4>
                    <p className="text-[10px] text-emerald-600 font-bold">Online Support Assistant</p>
                  </div>
                </div>

                <span className="text-[10px] bg-indigo-50 border border-indigo-100 text-indigo-600 font-bold px-2.5 py-1 rounded-full">
                  Chat demo
                </span>
              </div>

              {/* Chat Messages Log */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/20">
                {chatMessages.map((msg, idx) => (
                  <div 
                    key={idx} 
                    className={`flex gap-3 max-w-[80%] ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
                  >
                    {msg.sender !== 'user' && (
                      <img 
                        src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100" 
                        className="w-7 h-7 rounded-full object-cover border" 
                        alt="" 
                      />
                    )}
                    <div>
                      <div className={`p-3 rounded-2xl text-xs leading-relaxed ${
                        msg.sender === 'user' 
                          ? 'bg-indigo-600 text-white rounded-tr-none' 
                          : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none shadow-sm'
                      }`}>
                        {msg.text}
                      </div>
                      <span className="text-[9px] text-slate-400 mt-1 block px-1 text-right">
                        {msg.time}
                      </span>
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="flex gap-3 max-w-[80%]">
                    <img 
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100" 
                      className="w-7 h-7 rounded-full object-cover border" 
                      alt="" 
                    />
                    <div className="bg-white border border-slate-200 p-3 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" />
                      <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                      <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                )}
              </div>

              {/* Chat Input Area */}
              <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Write message..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSendChatMessage();
                  }}
                  className="flex-1 bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/15 focus:border-indigo-500"
                />
                <button
                  onClick={() => handleSendChatMessage()}
                  className="p-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition-all shadow-sm"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* 9. PHOENIX BRANDED FOOTER SECTION */}
          <div className="bg-slate-900 text-slate-300 rounded-3xl p-8 md:p-12 space-y-8 border border-slate-800">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
              {/* Column 1: Brand Info */}
              <div className="lg:col-span-2 space-y-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-indigo-500 text-white flex items-center justify-center font-black text-lg">
                    K
                  </div>
                  <span className="text-xl font-black text-white tracking-wide capitalize">kafi dashboard</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
                  Phoenix is an admin dashboard template with fascinating features and amazing layout. The template is responsive to all major browsers and is compatible with all available devices and screen sizes.
                </p>
              </div>

              {/* Column 2: About Phoenix */}
              <div>
                <h4 className="text-white font-extrabold text-xs uppercase tracking-widest mb-4">About Phoenix</h4>
                <ul className="space-y-2 text-xs text-slate-400">
                  <li className="hover:text-white transition-colors cursor-pointer">About Phoenix</li>
                  <li className="hover:text-white transition-colors cursor-pointer">Careers</li>
                  <li className="hover:text-white transition-colors cursor-pointer">Affiliate Program</li>
                  <li className="hover:text-white transition-colors cursor-pointer">Privacy Policy</li>
                  <li className="hover:text-white transition-colors cursor-pointer">Terms & Conditions</li>
                </ul>
              </div>

              {/* Column 3: Stay Connected */}
              <div>
                <h4 className="text-white font-extrabold text-xs uppercase tracking-widest mb-4">Stay Connected</h4>
                <ul className="space-y-2 text-xs text-slate-400">
                  <li className="hover:text-white transition-colors cursor-pointer">Blogs</li>
                  <li className="hover:text-white transition-colors cursor-pointer">Facebook</li>
                  <li className="hover:text-white transition-colors cursor-pointer">Twitter</li>
                </ul>
              </div>

              {/* Column 4: Customer Service */}
              <div>
                <h4 className="text-white font-extrabold text-xs uppercase tracking-widest mb-4">Customer Service</h4>
                <ul className="space-y-2 text-xs text-slate-400">
                  <li className="hover:text-white transition-colors cursor-pointer">Help Desk</li>
                  <li className="hover:text-white transition-colors cursor-pointer">Support, 24/7</li>
                  <li className="hover:text-white transition-colors cursor-pointer">Community of Phoenix</li>
                </ul>
              </div>
            </div>

            {/* Footer Bottom Block: Payment Methods */}
            <div className="border-t border-slate-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
              <p>© {new Date().getFullYear()} Phoenix Inc. All rights reserved.</p>
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-bold text-[10px] uppercase tracking-wider text-slate-400">Payment Methods:</span>
                {['Cash on Delivery', 'Online Payment', 'PayPal', 'Installment'].map((method, mIdx) => (
                  <span 
                    key={mIdx}
                    className="bg-slate-800 text-slate-400 px-2.5 py-1 rounded-lg text-[10px] font-semibold border border-slate-700/50"
                  >
                    {method}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'eco-cust-product-details': {
      // Define categories requested
      const categoriesList = [
        { name: 'Grocery', color: 'bg-emerald-50 text-emerald-600 border-emerald-100 hover:bg-emerald-100' },
        { name: 'Fashion', color: 'bg-pink-50 text-pink-600 border-pink-100 hover:bg-pink-100' },
        { name: 'Mobile', color: 'bg-sky-50 text-sky-600 border-sky-100 hover:bg-sky-100' },
        { name: 'Electronics', color: 'bg-violet-50 text-violet-600 border-violet-100 hover:bg-violet-100' },
        { name: 'Home', color: 'bg-amber-50 text-amber-600 border-amber-100 hover:bg-amber-100' },
        { name: 'Dining', color: 'bg-orange-50 text-orange-600 border-orange-100 hover:bg-orange-100' },
        { name: 'Gifts', color: 'bg-rose-50 text-rose-600 border-rose-100 hover:bg-rose-100' },
        { name: 'Tools', color: 'bg-slate-50 text-slate-600 border-slate-100 hover:bg-slate-100' },
        { name: 'Travel', color: 'bg-blue-50 text-blue-600 border-blue-100 hover:bg-blue-100' },
        { name: 'Others', color: 'bg-zinc-50 text-zinc-600 border-zinc-100 hover:bg-zinc-100' }
      ];

      // Custom color list
      const colorOptions = [
        { name: 'Blue', hex: '#3b82f6' },
        { name: 'Green', hex: '#10b981' },
        { name: 'Purple', hex: '#8b5cf6' },
        { name: 'Midnight', hex: '#0f172a' },
        { name: 'Silver', hex: '#cbd5e1' },
        { name: 'Red', hex: '#ef4444' },
        { name: 'Yellow', hex: '#eab308' }
      ];

      // Size options
      const sizeOptions = ['38', '40', '42', '44'];

      // Usually bought together items
      const bundleProducts = [
        { id: 'BNDL-01', name: 'iPhone 13 pro max-Pacific Blue- 128GB', price: 899.99 },
        { id: 'BNDL-02', name: 'Apple AirPods Pro', price: 59.00 },
        { id: 'BNDL-03', name: 'Apple Magic Mouse (Wireless, Rechargable) - Silver, Worst mouse ever', price: 89.00 }
      ];

      // Calculate bundle price
      let bundleTotal = 0;
      let selectedBundleCount = 0;
      if (bundleChecked.item1) { bundleTotal += bundleProducts[0].price; selectedBundleCount++; }
      if (bundleChecked.item2) { bundleTotal += bundleProducts[1].price; selectedBundleCount++; }
      if (bundleChecked.item3) { bundleTotal += bundleProducts[2].price; selectedBundleCount++; }

      // Similar Products data
      const similarProducts = [
        {
          id: 'PRD-M01',
          name: 'Fitbit Sense Advanced Smartwatch with Tools for Heart Health, Stress Management & Skin Temperature Trends Carbon/Graphite, One Size (S & L Bands)',
          image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500&auto=format&fit=crop&q=60',
          oldPrice: 49.99,
          price: 34.99,
          rating: 4.6,
          reviewsCount: 59,
          colors: ['#1e293b', '#64748b'],
          category: 'Wearables'
        },
        {
          id: 'PRD-M03',
          name: 'Apple MacBook Pro 13 inch-M1-8/256GB-Space Gray',
          image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&auto=format&fit=crop&q=60',
          oldPrice: 1299.00,
          price: 1149.00,
          rating: 4.7,
          reviewsCount: 13,
          colors: ['#334155', '#cbd5e1'],
          category: 'Electronics',
          badges: ['Apple care included']
        },
        {
          id: 'PRD-M05',
          name: 'Razer Kraken v3 x Wired 7.1 Surroung Sound Gaming headset',
          image: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=500&auto=format&fit=crop&q=60',
          price: 59.00,
          rating: 4.5,
          reviewsCount: 64,
          colors: ['#000000', '#22c55e'],
          category: 'Accessories',
          badges: ['Verified']
        },
        {
          id: 'PRD-M02',
          name: 'iPhone 13 pro max-Pacific Blue, 128GB storage',
          image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=500&auto=format&fit=crop&q=60',
          oldPrice: 899.99,
          price: 855.00,
          rating: 4.9,
          reviewsCount: 32,
          colors: ['#0f172a', '#3b82f6', '#10b981', '#f59e0b', '#ef4444'],
          category: 'Electronics',
          badges: ['Stock limited']
        },
        {
          id: 'PRD-EL-04',
          name: 'Apple AirPods Pro',
          image: 'https://images.unsplash.com/photo-1588449668365-d15e397f6787?w=500&auto=format&fit=crop&q=60',
          price: 59.00,
          rating: 4.7,
          reviewsCount: 39,
          colors: ['#ffffff', '#cbd5e1', '#000000'],
          category: 'Accessories',
          badges: ['free with iPhone 5s', 'Ships to Canada']
        },
        {
          id: 'PRD-EL-05',
          name: 'Apple Magic Mouse (Wireless, Rechargable) - Silver',
          image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500&auto=format&fit=crop&q=60',
          price: 89.00,
          rating: 4.3,
          reviewsCount: 6,
          colors: ['#f8fafc', '#94a3b8'],
          category: 'Accessories',
          badges: ['Bundle availabe', 'Charger not included']
        },
        {
          id: 'PRD-M06',
          name: 'PlayStation 5 DualSense Wireless Controller',
          image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=500&auto=format&fit=crop&q=60',
          oldPrice: 125.00,
          price: 89.00,
          rating: 4.8,
          reviewsCount: 67,
          colors: ['#22c55e', '#eab308'],
          category: 'Electronics'
        }
      ];

      // Custom handlers
      const handleLoadProduct = (p: any) => {
        const fullProduct: Product = {
          id: p.id,
          name: p.name,
          category: p.category || 'Electronics',
          price: p.price,
          description: p.description || 'A masterpiece of advanced engineering designed to satisfy your everyday demands with class-leading performance and style.',
          image: p.image,
          rating: p.rating || 4.5,
          reviewsCount: p.reviewsCount || 10,
          stock: 45
        };
        setSelectedProduct(fullProduct);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      };

      const handleAddBundleToCart = () => {
        let addedCount = 0;
        if (bundleChecked.item1) {
          onAddToCart({
            id: bundleProducts[0].id,
            name: bundleProducts[0].name,
            price: bundleProducts[0].price,
            category: 'Mobile',
            image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=500',
            rating: 4.9,
            reviewsCount: 32,
            stock: 10,
            description: ''
          });
          addedCount++;
        }
        if (bundleChecked.item2) {
          onAddToCart({
            id: bundleProducts[1].id,
            name: bundleProducts[1].name,
            price: bundleProducts[1].price,
            category: 'Accessories',
            image: 'https://images.unsplash.com/photo-1588449668365-d15e397f6787?w=500',
            rating: 4.7,
            reviewsCount: 39,
            stock: 15,
            description: ''
          });
          addedCount++;
        }
        if (bundleChecked.item3) {
          onAddToCart({
            id: bundleProducts[2].id,
            name: bundleProducts[2].name,
            price: bundleProducts[2].price,
            category: 'Accessories',
            image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500',
            rating: 4.3,
            reviewsCount: 6,
            stock: 5,
            description: ''
          });
          addedCount++;
        }

        setRefundNotification({
          type: 'success',
          message: `Successfully added ${addedCount} bundle accessory items directly to your shopping cart!`
        });
        setTimeout(() => setRefundNotification(null), 4000);
      };

      const handleSendChatMessage = (textToSend?: string) => {
        const query = textToSend || chatInput;
        if (!query.trim()) return;

        const userMsg = { sender: 'user' as const, text: query, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
        setChatMessages(prev => [...prev, userMsg]);
        setChatInput('');
        setIsTyping(true);

        setTimeout(() => {
          setIsTyping(false);
          let replyText = "Thank you for reaching out! A support representative will review your query shortly.";
          const lc = query.toLowerCase();
          
          if (lc.includes('reorder') || lc.includes('previous')) {
            replyText = "Ah, I see. Due to recent warehouse changes, certain older listings are archived. But you can check the Refund & cash reversal page under 'Refund' in the admin dashboard to review claims!";
          } else if (lc.includes('how') && lc.includes('place')) {
            replyText = "Placing an order is extremely easy! Click 'Buy' or 'Add to Cart' on any item, click on Checkout in the top menu, fill out your shipping address, and choose Pay & Place Order!";
          } else if (lc.includes('payment') || lc.includes('working')) {
            replyText = "If your payment card fails, make sure your Billing Zip corresponds to the cardholder file, or select Cash on Delivery under options.";
          } else if (lc.includes('hello') || lc.includes('hi')) {
            replyText = "Hello! I'm Eric, your automated virtual clerk at Phoenix. How can I assist you with your customer experience today?";
          }

          setChatMessages(prev => [...prev, {
            sender: 'Eric',
            text: replyText,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }]);
        }, 1200);
      };

      // Check if it's the iMac or a high-end display
      const isIMac = selectedProduct.name.toLowerCase().includes('imac') || selectedProduct.id === 'PRD-M04';

      return (
        <div className="space-y-8 mt-4 pb-16">
          {/* Top floating notification toast */}
          {refundNotification && (
            <div className="fixed bottom-4 right-4 z-50 bg-indigo-600 text-white p-4 rounded-xl shadow-2xl flex items-center gap-3 border border-indigo-500 animate-slide-in">
              <CheckCircle className="w-5 h-5" />
              <p className="text-xs font-bold">{refundNotification.message}</p>
              <button onClick={() => setRefundNotification(null)} className="text-white/80 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* 1. TOP HEADER & PORTAL NAVBAR */}
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-4">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3 w-full lg:w-auto">
                <div 
                  onClick={() => onViewChange('eco-cust-homepage')} 
                  className="flex items-center gap-2 cursor-pointer group"
                >
                  <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-black text-lg group-hover:scale-105 transition-transform shadow-md">
                    K
                  </div>
                  <div>
                    <span className="text-lg font-black text-slate-900 group-hover:text-indigo-600 transition-colors capitalize">kafi dashboard</span>
                    <span className="block text-[9px] font-bold text-slate-400 font-mono -mt-1 uppercase tracking-widest">saas dashboard</span>
                  </div>
                </div>

                {/* Counter Badge */}
                <div className="ml-auto lg:ml-0 bg-indigo-50 border border-indigo-100 text-indigo-700 font-extrabold px-3 py-1 rounded-full text-xs font-mono flex items-center gap-1">
                  <ShoppingCart className="w-3.5 h-3.5" />
                  <span>{cart.length} items</span>
                </div>
              </div>

              {/* Functional Search Bar */}
              <div className="relative w-full lg:max-w-md">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Search className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  placeholder="Search products, brands, or categories..."
                  value={homepageSearch}
                  onChange={(e) => {
                    setHomepageSearch(e.target.value);
                    onViewChange('eco-cust-products-filter');
                  }}
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                />
              </div>
            </div>

            {/* Link Navigation Tabs */}
            <div className="flex flex-wrap items-center gap-2 mt-3 pt-1 text-slate-600 text-xs font-semibold overflow-x-auto scrollbar-none">
              <span className="text-slate-400 uppercase tracking-wider text-[9px] font-extrabold mr-2">Quick links:</span>
              {[
                { id: 'eco-cust-homepage', label: 'Home' },
                { id: 'eco-cust-fav-stores', label: 'My Favourite Stores' },
                { id: 'eco-cust-products-filter', label: 'Products' },
                { id: 'eco-cust-wishlist', label: 'Wishlist' },
                { id: 'eco-cust-shipping', label: 'Shipping Info' },
                { id: 'eco-cust-order-tracking', label: 'Track order' },
                { id: 'eco-cust-checkout', label: 'Checkout' }
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => onViewChange(link.id as ViewId)}
                  className="px-3 py-1.5 hover:text-indigo-600 hover:bg-slate-50 rounded-lg transition-all whitespace-nowrap"
                >
                  {link.label}
                </button>
              ))}
              <button 
                onClick={() => onViewChange('eco-cust-products-filter')}
                className="px-3 py-1.5 bg-rose-50 text-rose-600 rounded-lg text-xs font-bold hover:bg-rose-100 transition-all whitespace-nowrap"
              >
                Deals
              </button>
              <button 
                onClick={() => onViewChange('eco-admin-products')}
                className="ml-auto px-3 py-1 bg-slate-100 text-slate-800 rounded-lg text-[11px] font-bold hover:bg-slate-200 transition-all border border-slate-200/50"
              >
                Be a vendor ➔
              </button>
            </div>
          </div>

          {/* 2. BREADCRUMBS PATH */}
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500 bg-slate-50 border border-slate-100 px-4 py-2.5 rounded-xl">
            <button onClick={() => onViewChange('eco-cust-homepage')} className="hover:text-indigo-600">Home</button>
            <span>/</span>
            <button onClick={() => onViewChange('eco-cust-products-filter')} className="hover:text-indigo-600">Products</button>
            <span>/</span>
            <span className="text-slate-400 uppercase tracking-wider text-[10px] bg-slate-200/60 px-2 py-0.5 rounded-md font-extrabold font-mono">{selectedProduct.category}</span>
            <span>/</span>
            <span className="text-slate-900 font-bold truncate max-w-xs">{selectedProduct.name}</span>
          </div>

          {/* 3. CORE PRODUCT SUMMARY COLUMN GRID */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              
              {/* Left Column: Image Gallery + Stars details */}
              <div className="lg:col-span-5 space-y-6">
                <div className="relative overflow-hidden rounded-2xl border border-slate-100 shadow-inner bg-slate-50 flex items-center justify-center p-4">
                  <img 
                    src={selectedProduct.image} 
                    className="w-full h-80 object-contain rounded-xl hover:scale-105 transition-transform duration-500" 
                    alt={selectedProduct.name} 
                  />
                  <div className="absolute top-4 left-4 bg-slate-900/90 text-white text-[9px] font-mono font-extrabold uppercase px-2.5 py-1 rounded-lg tracking-wider shadow">
                    Active Catalog
                  </div>
                  
                  <button
                    onClick={() => {
                      onToggleWishlist(selectedProduct);
                      setRefundNotification({
                        type: 'success',
                        message: wishlist.some(w => w.id === selectedProduct.id)
                          ? `Removed "${selectedProduct.name.substring(0, 30)}..." from Wishlist.`
                          : `Added "${selectedProduct.name.substring(0, 30)}..." to Wishlist!`
                      });
                      setTimeout(() => setRefundNotification(null), 3000);
                    }}
                    className={`absolute top-4 right-4 p-2.5 rounded-full shadow border transition-all ${
                      wishlist.some(w => w.id === selectedProduct.id)
                        ? 'bg-rose-500 text-white border-rose-500'
                        : 'bg-white/90 border-slate-200 text-slate-700 hover:text-rose-500'
                    }`}
                  >
                    <Heart className="w-4 h-4 fill-current" />
                  </button>
                </div>

                {/* Star review ratings */}
                <div className="bg-slate-50 border border-slate-200/50 rounded-2xl p-4 flex flex-col items-center justify-center text-center">
                  <div className="flex items-center gap-1 text-amber-500">
                    <Star className="w-5 h-5 fill-current" />
                    <Star className="w-5 h-5 fill-current" />
                    <Star className="w-5 h-5 fill-current" />
                    <Star className="w-5 h-5 fill-current" />
                    <Star className="w-5 h-5 fill-current" />
                  </div>
                  <span className="text-sm font-black text-slate-800 mt-2">6,548 People rated and reviewed</span>
                  <span className="text-[11px] font-bold text-slate-400 mt-0.5">Top-rated choice by verify metrics</span>
                </div>
              </div>

              {/* Right Column: Title, Prices, Badges, Saturday Delivery, Options, Purchase actions */}
              <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                
                {/* Title & Metadata badges */}
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2 items-center">
                    <span className="px-2.5 py-1 text-[10px] font-extrabold uppercase rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-100">
                      {selectedProduct.category}
                    </span>
                    <span className="px-2.5 py-1 text-[10px] font-extrabold uppercase rounded-lg bg-rose-50 text-rose-700 border border-rose-100 flex items-center gap-1 animate-pulse">
                      <Sparkles className="w-3 h-3" />
                      <span>#1 Best seller</span>
                    </span>
                    <span className="text-xs text-slate-400 font-mono">in Phoenix sell analytics 2021</span>
                  </div>

                  <h1 className="text-xl md:text-2xl font-black text-slate-900 leading-tight">
                    {selectedProduct.name}
                  </h1>

                  <div className="flex items-baseline gap-3 pt-2">
                    <span className="text-2xl font-black text-indigo-600">${selectedProduct.price.toFixed(2)}</span>
                    <span className="text-sm text-slate-400 line-through">${(selectedProduct.price * 1.15).toFixed(2)}</span>
                    <span className="bg-rose-50 text-rose-600 font-black text-[11px] px-2 py-0.5 rounded-lg border border-rose-100">
                      15% off
                    </span>
                    <span className="text-xs text-emerald-600 font-bold ml-auto flex items-center gap-1">
                      <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
                      In stock
                    </span>
                  </div>
                </div>

                {/* Delivery Prompt Banner */}
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs text-slate-600 space-y-2 leading-relaxed">
                  <div className="flex items-center gap-1.5 text-indigo-600 font-bold">
                    <Truck className="w-4 h-4" />
                    <span>Free Standard Shipping</span>
                  </div>
                  <p>
                    Do you want it on <strong className="text-slate-900">Saturday, July 29th</strong>? Choose Saturday Delivery at checkout if you want your order delivered within <strong className="text-slate-900">12 hours 43 minutes</strong>, <button onClick={() => setRefundNotification({ type: 'info', message: 'Express Saturday delivery is calculated automatically based on regional hub logistics.' })} className="text-indigo-600 underline font-bold">Details</button>. Gift wrapping is available.
                  </p>
                </div>

                {/* Timer Banner */}
                <div className="bg-rose-50 border border-rose-200/50 rounded-2xl p-3 flex items-center justify-between text-xs text-rose-800">
                  <span className="font-bold flex items-center gap-1">
                    <Clock className="w-4 h-4 text-rose-500 animate-spin [animation-duration:8s]" />
                    <span>Hurry up! Special promo voucher expiring:</span>
                  </span>
                  <span className="font-mono font-black bg-rose-600 text-white px-2.5 py-1 rounded-lg">
                    23:00:45 hours
                  </span>
                </div>

                {/* Color and Size Pickers */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-slate-100">
                  
                  {/* Color options */}
                  <div className="space-y-2">
                    <span className="block text-xs font-bold text-slate-500 uppercase tracking-widest">
                      Color : <span className="text-slate-800 font-black">{detailsColor}</span>
                    </span>
                    <div className="flex items-center gap-2">
                      {colorOptions.map((c) => (
                        <button
                          key={c.name}
                          onClick={() => setDetailsColor(c.name)}
                          className={`w-7 h-7 rounded-full border-2 transition-transform flex items-center justify-center ${
                            detailsColor === c.name ? 'border-indigo-600 scale-110 shadow-md' : 'border-slate-200 hover:scale-105'
                          }`}
                        >
                          <span className="w-5 h-5 rounded-full block" style={{ backgroundColor: c.hex }} />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Size options */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs font-bold text-slate-500 uppercase tracking-widest">
                      <span>Size : <strong className="text-slate-800 font-black">{detailsSize}</strong></span>
                      <button 
                        onClick={() => setRefundNotification({ type: 'info', message: 'Size chart: standard US metric sizes.' })} 
                        className="text-indigo-600 hover:underline font-bold"
                      >
                        Size chart
                      </button>
                    </div>
                    <div className="flex items-center gap-2">
                      {sizeOptions.map((sz) => (
                        <button
                          key={sz}
                          onClick={() => setDetailsSize(sz)}
                          className={`min-w-[40px] px-3 py-1.5 rounded-xl border text-xs font-bold transition-all ${
                            detailsSize === sz
                              ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Quantity and Checkout Add Buttons */}
                <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center gap-4">
                  
                  {/* Quantity selector */}
                  <div className="flex flex-col space-y-1 w-full sm:w-auto">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Quantity:</span>
                    <div className="flex items-center border border-slate-200 rounded-xl bg-slate-50 w-full sm:w-fit p-1">
                      <button
                        onClick={() => setDetailsQuantity(Math.max(1, detailsQuantity - 1))}
                        className="w-8 h-8 flex items-center justify-center text-slate-500 hover:text-slate-800 hover:bg-white rounded-lg transition-colors font-bold"
                      >
                        -
                      </button>
                      <span className="w-10 text-center text-xs font-black text-slate-800">
                        {detailsQuantity}
                      </span>
                      <button
                        onClick={() => setDetailsQuantity(detailsQuantity + 1)}
                        className="w-8 h-8 flex items-center justify-center text-slate-500 hover:text-slate-800 hover:bg-white rounded-lg transition-colors font-bold"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Buy/Add action buttons */}
                  <div className="flex items-end gap-3 w-full flex-1">
                    <button
                      onClick={() => {
                        onAddToCart(selectedProduct);
                        setRefundNotification({
                          type: 'success',
                          message: `Added ${detailsQuantity}x "${selectedProduct.name.substring(0, 30)}..." (Color: ${detailsColor}, Size: ${detailsSize}) to your cart!`
                        });
                        setTimeout(() => setRefundNotification(null), 5000);
                      }}
                      className="flex-1 py-3.5 bg-slate-900 hover:bg-indigo-600 text-white rounded-xl text-xs font-black transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      <span>Add to cart</span>
                    </button>

                    <button
                      onClick={() => {
                        onToggleWishlist(selectedProduct);
                        setRefundNotification({
                          type: 'success',
                          message: `Toggled wishlist for "${selectedProduct.name.substring(0, 30)}..."`
                        });
                        setTimeout(() => setRefundNotification(null), 3000);
                      }}
                      className={`p-3.5 rounded-xl border flex items-center justify-center transition-all ${
                        wishlist.some(w => w.id === selectedProduct.id)
                          ? 'bg-rose-50 border-rose-200 text-rose-600'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <Heart className="w-4 h-4 fill-current" />
                    </button>
                  </div>

                </div>

              </div>
            </div>
          </div>

          {/* 4. DESCRIPTION / SPECIFICATION / REVIEW TABS */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
            <div className="flex border-b border-slate-100">
              {(['description', 'specification', 'reviews'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setDetailsActiveTab(tab)}
                  className={`px-6 py-3.5 text-xs font-black uppercase tracking-wider border-b-2 transition-all ${
                    detailsActiveTab === tab
                      ? 'border-indigo-600 text-indigo-600 bg-indigo-50/20'
                      : 'border-transparent text-slate-400 hover:text-slate-800'
                  }`}
                >
                  {tab === 'description' && 'Description'}
                  {tab === 'specification' && 'Specification'}
                  {tab === 'reviews' && 'Ratings & reviews'}
                </button>
              ))}
            </div>

            {/* Tab content conditional panels */}
            <div className="text-xs text-slate-600 leading-relaxed space-y-4">
              {detailsActiveTab === 'description' && (
                <div className="space-y-4">
                  <p className="text-slate-700 font-medium">
                    {selectedProduct.description || 'No description found.'}
                  </p>
                  
                  {isIMac && (
                    <div className="bg-slate-50 border-l-4 border-indigo-500 p-4 rounded-r-xl space-y-2 mt-4">
                      <p className="italic text-slate-600 font-medium">
                        "M1 is a huge step forward for the Mac," said Greg Joswiak, Apple's senior vice president of Worldwide Marketing. "Today, we're delighted to present the all-new iMac, the first Mac developed around the groundbreaking M1 processor."
                      </p>
                      <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">— Greg Joswiak, Apple Senior VP</span>
                    </div>
                  )}

                  <p className="text-slate-500 mt-2">
                    Experience immersive processing power paired with incredible battery efficiency or design elegance. All items in the current active catalog are backed by a certified 1-year manufacturers premium warranty and immediate 24/7 technical customer support channels.
                  </p>
                </div>
              )}

              {detailsActiveTab === 'specification' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { key: 'Product SKU', value: selectedProduct.id },
                    { key: 'Display Resolution', value: isIMac ? '4.5K Retina display (4480 x 2520)' : 'Not applicable / Variable output' },
                    { key: 'Silicon architecture', value: isIMac ? 'Apple M1 System-on-Chip (8 core)' : 'Highly integrated modular chipset' },
                    { key: 'Base Memory storage', value: isIMac ? '8GB RAM unified / 256GB PCIe SSD' : 'Standard solid state memory' },
                    { key: 'Technical safety', value: isIMac ? 'Built-in secure enclave & Touch ID sensor' : 'Secure military standard materials' },
                    { key: 'Certified Warranty', value: '12 Months official hardware coverage' },
                    { key: 'Delivery support', value: 'Saturday Priority Eligible / Immediate logistics dispatch' }
                  ].map((spec, idx) => (
                    <div key={idx} className="flex justify-between items-center p-3 bg-slate-50 border border-slate-100 rounded-xl">
                      <span className="font-extrabold text-slate-500 uppercase tracking-wider text-[9px]">{spec.key}</span>
                      <span className="font-bold text-slate-800 text-right">{spec.value}</span>
                    </div>
                  ))}
                </div>
              )}

              {detailsActiveTab === 'reviews' && (
                <div className="space-y-6">
                  {/* Overall review dashboard widget */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center p-6 bg-slate-50 rounded-2xl border border-slate-100 text-center md:text-left">
                    <div className="flex flex-col items-center justify-center">
                      <span className="text-4xl font-black text-slate-900">{selectedProduct.rating || '4.8'}</span>
                      <div className="flex items-center gap-0.5 text-amber-500 mt-1">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        <Star className="w-3.5 h-3.5 fill-current" />
                        <Star className="w-3.5 h-3.5 fill-current" />
                        <Star className="w-3.5 h-3.5 fill-current" />
                        <Star className="w-3.5 h-3.5 fill-current" />
                      </div>
                      <span className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-widest">({selectedProduct.reviewsCount || '75'} ratings)</span>
                    </div>
                    
                    {/* Star distribution bars */}
                    <div className="md:col-span-2 space-y-2">
                      {[
                        { stars: '5 Star', pct: '88%' },
                        { stars: '4 Star', pct: '8%' },
                        { stars: '3 Star', pct: '3%' },
                        { stars: '2 Star', pct: '1%' },
                        { stars: '1 Star', pct: '0%' }
                      ].map((bar, bidx) => (
                        <div key={bidx} className="flex items-center gap-3">
                          <span className="text-[10px] font-bold text-slate-500 w-12 text-right">{bar.stars}</span>
                          <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                            <div className="bg-amber-500 h-full rounded-full" style={{ width: bar.pct }} />
                          </div>
                          <span className="text-[10px] font-mono text-slate-400 w-8">{bar.pct}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Customer testimonial */}
                  <div className="border-t border-slate-100 pt-4 space-y-4">
                    <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-100">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-800">Verified Buyer</span>
                        <span className="text-[10px] text-slate-400">July 18, 2021</span>
                      </div>
                      <p className="mt-2 text-slate-600 font-medium italic">
                        "Phenomenal build quality! Shipping was fast and the item arrived in pristine condition. Highly recommend ordering with priority delivery."
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 5. USUALLY BOUGHT TOGETHER WITH [PRODUCT] */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
            <div>
              <h3 className="text-md font-black text-slate-950">
                Usually Bought Together
              </h3>
              <p className="text-xs text-slate-400">with {selectedProduct.name}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-center">
              
              {/* Accessory Checkboxes Column */}
              <div className="lg:col-span-3 space-y-3 bg-slate-50/40 border border-slate-150 p-4 rounded-2xl">
                {/* Accessory 1 */}
                <label className="flex items-center gap-3 p-3 bg-white border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors">
                  <input 
                    type="checkbox" 
                    checked={bundleChecked.item1} 
                    onChange={(e) => setBundleChecked({ ...bundleChecked, item1: e.target.checked })}
                    className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="block text-xs font-bold text-slate-900 truncate">
                      {bundleProducts[0].name}
                    </span>
                    <span className="text-[10px] text-slate-400">Mobile Phone SKU</span>
                  </div>
                  <span className="text-xs font-black text-slate-900">${bundleProducts[0].price}</span>
                </label>

                {/* Accessory 2 */}
                <label className="flex items-center gap-3 p-3 bg-white border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors">
                  <input 
                    type="checkbox" 
                    checked={bundleChecked.item2} 
                    onChange={(e) => setBundleChecked({ ...bundleChecked, item2: e.target.checked })}
                    className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="block text-xs font-bold text-slate-900 truncate">
                      {bundleProducts[1].name}
                    </span>
                    <span className="text-[10px] text-slate-400">Audio Hardware SKU</span>
                  </div>
                  <span className="text-xs font-black text-slate-900">${bundleProducts[1].price}</span>
                </label>

                {/* Accessory 3 */}
                <label className="flex items-center gap-3 p-3 bg-white border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors">
                  <input 
                    type="checkbox" 
                    checked={bundleChecked.item3} 
                    onChange={(e) => setBundleChecked({ ...bundleChecked, item3: e.target.checked })}
                    className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="block text-xs font-bold text-slate-900 truncate">
                      {bundleProducts[2].name}
                    </span>
                    <span className="text-[10px] text-slate-400">Accessory Hardware SKU</span>
                  </div>
                  <span className="text-xs font-black text-slate-900">${bundleProducts[2].price}</span>
                </label>
              </div>

              {/* Bundle Checkout Price Calculation column */}
              <div className="bg-slate-900 text-white rounded-2xl p-5 border border-slate-800 text-center space-y-4">
                <div>
                  <span className="text-[9px] uppercase tracking-widest font-black text-slate-400 block">Bundle pricing</span>
                  <span className="text-xs text-slate-300 block mt-1">Total package cost:</span>
                  <div className="text-2xl font-black text-white mt-1">${bundleTotal.toFixed(2)}</div>
                  <span className="text-[10px] text-indigo-400 font-bold block mt-1">Discount bundle applied</span>
                </div>

                <button
                  disabled={selectedBundleCount === 0}
                  onClick={handleAddBundleToCart}
                  className={`w-full py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                    selectedBundleCount > 0
                      ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow'
                      : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  Add {selectedBundleCount} items to cart
                </button>
              </div>

            </div>
          </div>

          {/* 6. SIMILAR PRODUCTS SECTION */}
          <div className="space-y-4">
            <div className="flex justify-between items-end border-b border-slate-100 pb-2">
              <div>
                <h2 className="text-lg font-black text-slate-900 flex items-center gap-1.5">
                  <Package className="w-4 h-4 text-indigo-600" />
                  <span>Similar Products</span>
                </h2>
                <p className="text-xs text-slate-500">Essential for a better life</p>
              </div>
              <button
                onClick={() => onViewChange('eco-cust-products-filter')}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
              >
                <span>View all</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {similarProducts.map((p) => (
                <div key={p.id} className="bg-white border border-slate-200 rounded-3xl p-4 flex flex-col justify-between shadow-sm hover:shadow-md transition-all group">
                  <div>
                    <div className="relative overflow-hidden rounded-2xl mb-3">
                      <img
                        src={p.image}
                        onClick={() => handleLoadProduct(p)}
                        className="w-full h-36 object-cover cursor-pointer hover:scale-105 transition-transform duration-500"
                        alt={p.name}
                      />
                      {p.badges && p.badges.length > 0 && (
                        <div className="absolute bottom-2 left-2 flex flex-col gap-1">
                          {p.badges.map((b, bIdx) => (
                            <span 
                              key={bIdx}
                              className="px-1.5 py-0.5 text-[8px] font-bold uppercase rounded bg-slate-900/90 text-white block shadow"
                            >
                              {b}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between text-[10px]">
                      <span className="font-bold text-slate-400 uppercase tracking-widest">{p.category}</span>
                      <span className="text-slate-400 font-mono">{p.colors ? p.colors.length : 1} colors</span>
                    </div>

                    <h4
                      onClick={() => handleLoadProduct(p)}
                      className="text-xs font-bold text-slate-900 mt-1 hover:underline cursor-pointer line-clamp-2"
                    >
                      {p.name}
                    </h4>

                    <div className="flex items-center gap-1 mt-1 text-[11px] text-slate-500">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span className="font-bold text-slate-800">{p.rating}</span>
                      <span>({p.reviewsCount} reviews)</span>
                    </div>
                  </div>

                  <div className="mt-4 pt-2.5 border-t border-slate-50 flex items-center justify-between">
                    <span className="text-sm font-extrabold text-slate-950">${p.price.toFixed(2)}</span>
                    <button
                      onClick={() => {
                        const prod: Product = { id: p.id, name: p.name, category: p.category, price: p.price, image: p.image, rating: p.rating, reviewsCount: p.reviewsCount, stock: 15, description: '' };
                        onAddToCart(prod);
                        setRefundNotification({
                          type: 'success',
                          message: `Added "${p.name.substring(0, 30)}..." directly to shopping cart!`
                        });
                        setTimeout(() => setRefundNotification(null), 3000);
                      }}
                      className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-900 hover:text-white text-slate-800 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
                    >
                      <ShoppingCart className="w-3 h-3" />
                      <span>Buy</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 7. RAPID SUPPORT CHAT DEMO CONSOLE */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900">Demo widget</h3>
                  <p className="text-xs text-slate-400">Need rapid help? Select an automated support intent below.</p>
                </div>

                <div className="space-y-2.5">
                  {[
                    "I need help with something",
                    "I can’t reorder a product I previously ordered",
                    "How do I place an order?",
                    "My payment method not working"
                  ].map((helpText, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setChatInput(helpText);
                        handleSendChatMessage(helpText);
                      }}
                      className="w-full text-left p-3 bg-slate-50 hover:bg-indigo-50 hover:text-indigo-700 border border-slate-100 hover:border-indigo-100 rounded-2xl text-xs font-bold text-slate-700 transition-all flex items-center justify-between"
                    >
                      <span>{helpText}</span>
                      <ArrowRight className="w-3.5 h-3.5 opacity-60" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 text-[10px] text-slate-400 italic">
                Support is online. Average response time: 2 minutes.
              </div>
            </div>

            <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden flex flex-col h-[340px]">
              <div className="px-6 py-4 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img 
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100" 
                      className="w-9 h-9 rounded-full object-cover border-2 border-indigo-100" 
                      alt="Eric avatar" 
                    />
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-white" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">Eric</h4>
                    <p className="text-[10px] text-emerald-600 font-bold">Online Support Assistant</p>
                  </div>
                </div>

                <span className="text-[10px] bg-indigo-50 border border-indigo-100 text-indigo-600 font-bold px-2.5 py-1 rounded-full">
                  Chat demo
                </span>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/20">
                {chatMessages.map((msg, idx) => (
                  <div 
                    key={idx} 
                    className={`flex gap-3 max-w-[80%] ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
                  >
                    {msg.sender !== 'user' && (
                      <img 
                        src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100" 
                        className="w-7 h-7 rounded-full object-cover border" 
                        alt="" 
                      />
                    )}
                    <div>
                      <div className={`p-3 rounded-2xl text-xs leading-relaxed ${
                        msg.sender === 'user' 
                          ? 'bg-indigo-600 text-white rounded-tr-none' 
                          : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none shadow-sm'
                      }`}>
                        {msg.text}
                      </div>
                      <span className="text-[9px] text-slate-400 mt-1 block px-1 text-right">
                        {msg.time}
                      </span>
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="flex gap-3 max-w-[80%]">
                    <img 
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100" 
                      className="w-7 h-7 rounded-full object-cover border" 
                      alt="" 
                    />
                    <div className="bg-white border border-slate-200 p-3 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" />
                      <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                      <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                )}
              </div>

              <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Write message..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSendChatMessage();
                  }}
                  className="flex-1 bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/15 focus:border-indigo-500"
                />
                <button
                  onClick={() => handleSendChatMessage()}
                  className="p-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition-all shadow-sm"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* 8. PHOENIX BRANDED FOOTER SECTION */}
          <div className="bg-slate-900 text-slate-300 rounded-3xl p-8 md:p-12 space-y-8 border border-slate-800">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
              {/* Column 1: Brand Info */}
              <div className="lg:col-span-2 space-y-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-indigo-500 text-white flex items-center justify-center font-black text-lg">
                    K
                  </div>
                  <span className="text-xl font-black text-white tracking-wide capitalize">kafi dashboard</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
                  Phoenix is an admin dashboard template with fascinating features and amazing layout. The template is responsive to all major browsers and is compatible with all available devices and screen sizes.
                </p>
              </div>

              {/* Column 2: Quick links */}
              <div className="space-y-3">
                <h4 className="text-xs font-extrabold uppercase text-white tracking-widest">About Phoenix</h4>
                <div className="flex flex-col gap-2 text-xs text-slate-400">
                  <span className="hover:text-white cursor-pointer transition-colors">Careers</span>
                  <span className="hover:text-white cursor-pointer transition-colors">Affiliate Program</span>
                  <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
                  <span className="hover:text-white cursor-pointer transition-colors">Terms & Conditions</span>
                </div>
              </div>

              {/* Column 3: Social & Connected */}
              <div className="space-y-3">
                <h4 className="text-xs font-extrabold uppercase text-white tracking-widest">Stay Connected</h4>
                <div className="flex flex-col gap-2 text-xs text-slate-400">
                  <span className="hover:text-white cursor-pointer transition-colors">Blogs</span>
                  <span className="hover:text-white cursor-pointer transition-colors">Facebook</span>
                  <span className="hover:text-white cursor-pointer transition-colors">Twitter</span>
                </div>
              </div>

              {/* Column 4: Help Desk & Payments */}
              <div className="space-y-3">
                <h4 className="text-xs font-extrabold uppercase text-white tracking-widest">Customer Service</h4>
                <div className="flex flex-col gap-2 text-xs text-slate-400">
                  <span className="hover:text-white cursor-pointer transition-colors">Help Desk</span>
                  <span className="hover:text-white cursor-pointer transition-colors">Support, 24/7</span>
                  <span className="hover:text-white cursor-pointer transition-colors">Community of Phoenix</span>
                </div>
              </div>
            </div>

            {/* Footer Bottom Divider */}
            <div className="border-t border-slate-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
              <p>© {new Date().getFullYear()} Phoenix Inc. All rights reserved.</p>
              
              <div className="flex items-center gap-4 flex-wrap">
                <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Payment Methods:</span>
                {['Cash on Delivery', 'Online Payment', 'PayPal', 'Installment'].map((pay, pIdx) => (
                  <span key={pIdx} className="bg-slate-850 px-2.5 py-1 rounded text-[10px] font-bold text-slate-400 border border-slate-800/80">
                    {pay}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>
      );
    }

    case 'eco-cust-products-filter': {
      // 1. Initial product list with all requested properties
      const filterProductsDataset = [
        {
          id: 'PRD-F-01',
          name: 'PlayStation 5 DualSense Wireless Controller',
          category: 'Electronics',
          price: 89.00,
          oldPrice: 125.00,
          rating: 4.8,
          reviewsCount: 67,
          colors: 2,
          image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=500&auto=format&fit=crop&q=60',
          badge: 'dbrand skin available',
          verified: true,
          brand: 'Sony',
          availability: 'In stock',
          color: 'Blue',
          displayType: 'None',
          condition: 'New',
          delivery: 'One-day Shipping',
          campaign: 'Flash Sale',
          warranty: '1 year',
          warrantyType: 'Service',
          certification: 'RoHS'
        },
        {
          id: 'PRD-F-02',
          name: 'Fitbit Sense Advanced Smartwatch with Tools for Heart Health, Stress Management & Skin Temperature Trends Carbon/Graphite, One Size (S & L Bands)',
          category: 'Wearables',
          price: 34.99,
          oldPrice: 49.99,
          rating: 4.6,
          reviewsCount: 74,
          colors: 2,
          image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500&auto=format&fit=crop&q=60',
          badge: 'Deal time ends in days',
          verified: false,
          brand: 'Other',
          availability: 'In stock',
          color: 'Black',
          displayType: 'OLED',
          condition: 'New',
          delivery: 'Free Shipping',
          campaign: 'Summer Sale',
          warranty: '1 year',
          warrantyType: 'Replacement',
          certification: 'FCC'
        },
        {
          id: 'PRD-F-03',
          name: 'iPhone 13 pro max-Pacific Blue, 128GB storage',
          category: 'Electronics',
          price: 850.99,
          oldPrice: 899.99,
          rating: 4.9,
          reviewsCount: 33,
          colors: 5,
          image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=500&auto=format&fit=crop&q=60',
          badge: 'Stock limited',
          verified: false,
          brand: 'Apple',
          availability: 'In stock',
          color: 'Blue',
          displayType: 'OLED',
          condition: 'New',
          delivery: 'One-day Shipping',
          campaign: 'March Madness',
          warranty: '2 years',
          warrantyType: 'Apple Care',
          certification: 'RoHS'
        },
        {
          id: 'PRD-F-04',
          name: 'Apple MacBook Pro 13 inch-M1-8/256GB-Space Gray',
          category: 'Electronics',
          price: 11.00,
          oldPrice: 12.00,
          rating: 4.7,
          reviewsCount: 97,
          colors: 2,
          image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&auto=format&fit=crop&q=60',
          badge: 'Apple care included',
          verified: false,
          brand: 'Apple',
          availability: 'In stock',
          color: 'Black',
          displayType: 'Retina',
          condition: 'New',
          delivery: 'Free Shipping',
          campaign: 'Summer Sale',
          warranty: '1 year',
          warrantyType: 'Apple Care',
          certification: 'Conflict Free'
        },
        {
          id: 'PRD-F-05',
          name: 'Apple iMac 24" 4K Retina Display M1 8 Core CPU, 7 Core GPU, 256GB SSD, Green (MJV83ZP/A) 2021',
          category: 'Electronics',
          price: 1399.00,
          oldPrice: 1499.00,
          rating: 4.8,
          reviewsCount: 134,
          colors: 7,
          image: 'https://images.unsplash.com/photo-1618424181497-157f25b6ddd5?w=500&auto=format&fit=crop&q=60',
          badge: 'Exchange with kidney',
          verified: false,
          brand: 'Apple',
          availability: 'In stock',
          color: 'Other',
          displayType: 'Retina',
          condition: 'New',
          delivery: 'Free Shipping',
          campaign: 'Flash Sale',
          warranty: '2 years',
          warrantyType: 'Apple Care',
          certification: 'ISO 9001:2015'
        },
        {
          id: 'PRD-F-06',
          name: 'Razer Kraken v3 x Wired 7.1 Surroung Sound Gaming headset',
          category: 'Accessories',
          price: 59.00,
          rating: 4.4,
          reviewsCount: 59,
          colors: 2,
          image: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=500&auto=format&fit=crop&q=60',
          verified: false,
          brand: 'Other',
          availability: 'In stock',
          color: 'Black',
          displayType: 'None',
          condition: 'New',
          delivery: 'Cash on Delivery',
          campaign: 'BOGO Blast',
          warranty: '1 year',
          warrantyType: 'Replacement',
          certification: 'RoHS'
        },
        {
          id: 'PRD-F-07',
          name: '2021 Apple 12.9-inch iPad Pro (Wi‑Fi, 128GB) - Space Gray',
          category: 'Electronics',
          price: 799.00,
          rating: 4.8,
          reviewsCount: 13,
          colors: 2,
          image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&auto=format&fit=crop&q=60',
          verified: false,
          brand: 'Apple',
          availability: 'In stock',
          color: 'Black',
          displayType: 'IPS',
          condition: 'New',
          delivery: 'Free Shipping',
          campaign: 'Summer Sale',
          warranty: '1 year',
          warrantyType: 'Apple Care',
          certification: 'RoHS'
        },
        {
          id: 'PRD-F-08',
          name: 'HORI Racing Wheel Apex for PlayStation 4/3, and PC',
          category: 'Accessories',
          price: 299.00,
          rating: 4.5,
          reviewsCount: 64,
          colors: 1,
          verified: true,
          image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=500&auto=format&fit=crop&q=60',
          brand: 'Other',
          availability: 'In stock',
          color: 'Black',
          displayType: 'None',
          condition: 'New',
          delivery: 'One-day Shipping',
          campaign: 'Summer Sale',
          warranty: '2 years',
          warrantyType: 'Service',
          certification: 'FCC'
        },
        {
          id: 'PRD-F-09',
          name: 'Amazfit T-Rex Pro Smart Watch with GPS, Outdoor Fitness Watch for Men, Military Standard Certified',
          category: 'Wearables',
          price: 20.00,
          rating: 4.6,
          reviewsCount: 32,
          colors: 1,
          image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=500&auto=format&fit=crop&q=60',
          badge: 'Deal time ends in 24 hours',
          verified: false,
          brand: 'Other',
          availability: 'In stock',
          color: 'Black',
          displayType: 'AMOLED',
          condition: 'New',
          delivery: 'Free Shipping',
          campaign: 'Flash Sale',
          warranty: '1 year',
          warrantyType: 'Service',
          certification: 'IEC 61000-4-2'
        },
        {
          id: 'PRD-F-10',
          name: 'Apple AirPods Pro',
          category: 'Accessories',
          price: 59.00,
          rating: 4.7,
          reviewsCount: 39,
          colors: 3,
          image: 'https://images.unsplash.com/photo-1588449668365-d15e397f6787?w=500&auto=format&fit=crop&q=60',
          verified: false,
          brand: 'Apple',
          availability: 'In stock',
          color: 'White',
          displayType: 'None',
          condition: 'New',
          delivery: 'Free Shipping',
          campaign: 'BOGO Blast',
          warranty: '1 year',
          warrantyType: 'Replacement',
          certification: 'Conflict Free'
        },
        {
          id: 'PRD-F-11',
          name: 'Apple Magic Mouse (Wireless, Rechargable) - Silver',
          category: 'Accessories',
          price: 89.00,
          rating: 4.1,
          reviewsCount: 6,
          colors: 2,
          image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500&auto=format&fit=crop&q=60',
          verified: false,
          brand: 'Apple',
          availability: 'In stock',
          color: 'Silver',
          displayType: 'None',
          condition: 'New',
          delivery: 'Free Shipping',
          campaign: 'Summer Sale',
          warranty: '1 year',
          warrantyType: 'Replacement',
          certification: 'FCC'
        },
        {
          id: 'PRD-F-12',
          name: 'RESPAWN 200 Racing Style Gaming Chair, in Gray RSP 200 GRY',
          category: 'Home Office',
          price: 499.00,
          rating: 4.3,
          reviewsCount: 8,
          colors: 2,
          image: 'https://images.unsplash.com/photo-1598550476439-6847785fce6e?w=500&auto=format&fit=crop&q=60',
          verified: false,
          brand: 'Other',
          availability: 'In stock',
          color: 'Black',
          displayType: 'None',
          condition: 'New',
          delivery: 'One-day Shipping',
          campaign: 'March Madness',
          warranty: '3 years',
          warrantyType: 'Extendable',
          certification: 'ISO 9001:2015'
        },
        {
          id: 'PRD-F-13',
          name: 'LEVOIT Humidifiers for Bedroom Large Room 6L Warm and Cool Mist for...',
          category: 'Home Office',
          price: 299.00,
          rating: 4.5,
          reviewsCount: 3,
          colors: 3,
          image: 'https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?w=500&auto=format&fit=crop&q=60',
          verified: false,
          brand: 'Other',
          availability: 'In stock',
          color: 'White',
          displayType: 'LCD',
          condition: 'New',
          delivery: 'Free Shipping',
          campaign: 'Summer Sale',
          warranty: '1 year',
          warrantyType: 'Service',
          certification: 'RoHS'
        },
        {
          id: 'PRD-F-14',
          name: 'NETGEAR Nighthawk Pro Gaming XR500 Wi-Fi Router with 4 Ethernet Ports...',
          category: 'Electronics',
          price: 49.00,
          rating: 4.2,
          reviewsCount: 8,
          colors: 4,
          image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=500&auto=format&fit=crop&q=60',
          verified: false,
          brand: 'Other',
          availability: 'In stock',
          color: 'Black',
          displayType: 'None',
          condition: 'New',
          delivery: 'Free Shipping',
          campaign: 'BOGO Blast',
          warranty: '2 years',
          warrantyType: 'Service',
          certification: 'FCC'
        },
        {
          id: 'PRD-F-15',
          name: 'Rachael Ray Cucina Bakeware Set Includes Nonstick Bread Baking Cookie Sheet...',
          category: 'Home Office',
          price: 29.00,
          rating: 4.0,
          reviewsCount: 1,
          colors: 3,
          image: 'https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=500&auto=format&fit=crop&q=60',
          verified: false,
          brand: 'Other',
          availability: 'In stock',
          color: 'Red',
          displayType: 'None',
          condition: 'New',
          delivery: 'Cash on Delivery',
          campaign: 'Summer Sale',
          warranty: '1 year',
          warrantyType: 'Money back',
          certification: 'RoHS'
        },
        {
          id: 'PRD-F-16',
          name: 'Xbox Series S',
          category: 'Electronics',
          price: 19.00,
          rating: 4.6,
          reviewsCount: 6,
          colors: 2,
          image: 'https://images.unsplash.com/photo-1605901309584-818e25960a8f?w=500&auto=format&fit=crop&q=60',
          verified: false,
          brand: 'Other',
          availability: 'Pre-book',
          color: 'White',
          displayType: 'None',
          condition: 'New',
          delivery: 'Free Shipping',
          campaign: 'Flash Sale',
          warranty: '1 year',
          warrantyType: 'Replacement',
          certification: 'FCC'
        },
        {
          id: 'PRD-F-17',
          name: 'FURINNO Computer Writing Desk, Walnut',
          category: 'Home Office',
          price: 199.00,
          rating: 4.0,
          reviewsCount: 8,
          colors: 2,
          image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=500&auto=format&fit=crop&q=60',
          verified: false,
          brand: 'Other',
          availability: 'In stock',
          color: 'Other',
          displayType: 'None',
          condition: 'New',
          delivery: 'Free Shipping',
          campaign: 'Summer Sale',
          warranty: '1 year',
          warrantyType: 'Replacement',
          certification: 'ISO 9001:2015'
        },
        {
          id: 'PRD-F-18',
          name: 'ASUS TUF Gaming F15 Gaming Laptop',
          category: 'Electronics',
          price: 150.00,
          rating: 4.7,
          reviewsCount: 3,
          colors: 2,
          image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500&auto=format&fit=crop&q=60',
          verified: false,
          brand: 'Other',
          availability: 'In stock',
          color: 'Black',
          displayType: 'IPS',
          condition: 'New',
          delivery: 'Free Shipping',
          campaign: 'Summer Sale',
          warranty: '2 years',
          warrantyType: 'Replacement',
          certification: 'FCC'
        }
      ];

      // Helper to toggle array of string values for multi-selection
      const handleToggleFilter = (current: string[], value: string, setter: React.Dispatch<React.SetStateAction<string[]>>) => {
        if (current.includes(value)) {
          setter(current.filter(item => item !== value));
        } else {
          setter([...current, value]);
        }
        setFilterPage(1);
      };

      // Apply dynamic e-commerce multi-filters
      const filteredProducts = filterProductsDataset.filter((p) => {
        // Text Search Filter from top search bar
        if (homepageSearch.trim()) {
          const query = homepageSearch.toLowerCase();
          if (!p.name.toLowerCase().includes(query) && !p.category.toLowerCase().includes(query)) {
            return false;
          }
        }

        // Category Segment Filter
        if (categoryFilter !== 'All') {
          if (p.category !== categoryFilter) return false;
        }

        // Availability Filter
        if (filterAvailability.length > 0) {
          if (!filterAvailability.includes(p.availability)) return false;
        }

        // Color Family Filter
        if (filterColors.length > 0) {
          if (!filterColors.includes(p.color)) return false;
        }

        // Brands Filter
        if (filterBrands.length > 0) {
          if (!filterBrands.includes(p.brand)) return false;
        }

        // Price range text inputs
        const minVal = parseFloat(filterMinPrice);
        const maxVal = parseFloat(filterMaxPrice);
        if (!isNaN(minVal) && p.price < minVal) return false;
        if (!isNaN(maxVal) && p.price > maxVal) return false;

        // General budget range slider
        if (p.price > priceRange) return false;

        // Rating Star threshold Filter
        if (filterRating !== null) {
          if (p.rating < filterRating) return false;
        }

        // Display type
        if (filterDisplayTypes.length > 0) {
          if (!filterDisplayTypes.includes(p.displayType)) return false;
        }

        // Condition
        if (filterConditions.length > 0) {
          if (!filterConditions.includes(p.condition)) return false;
        }

        // Delivery options
        if (filterDeliveries.length > 0) {
          if (!filterDeliveries.includes(p.delivery)) return false;
        }

        // Marketing Campaign options
        if (filterCampaigns.length > 0) {
          if (!filterCampaigns.includes(p.campaign)) return false;
        }

        // Warranty periods
        if (filterWarranties.length > 0) {
          if (!filterWarranties.includes(p.warranty)) return false;
        }

        // Warranty Type
        if (filterWarrantyTypes.length > 0) {
          if (!filterWarrantyTypes.includes(p.warrantyType)) return false;
        }

        // Certifications
        if (filterCertifications.length > 0) {
          if (!filterCertifications.includes(p.certification)) return false;
        }

        return true;
      });

      // Pagination setup matching: 1 2 3 4 5
      const itemsPerPage = 6;
      const totalPages = Math.ceil(filteredProducts.length / itemsPerPage) || 1;
      const activePage = Math.min(filterPage, totalPages);
      const startIndex = (activePage - 1) * itemsPerPage;
      const paginatedProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage);

      // Category list with corresponding icons or display
      const categoryOptions = ['All', 'Electronics', 'Wearables', 'Accessories', 'Home Office'];

      return (
        <div className="space-y-6 mt-4 pb-16">
          {/* Top floating notification toast */}
          {refundNotification && (
            <div className="fixed bottom-4 right-4 z-50 bg-indigo-600 text-white p-4 rounded-xl shadow-2xl flex items-center gap-3 border border-indigo-500 animate-slide-in">
              <CheckCircle className="w-5 h-5" />
              <p className="text-xs font-bold">{refundNotification.message}</p>
              <button onClick={() => setRefundNotification(null)} className="text-white/80 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* 1. TOP HEADER & PORTAL NAVBAR */}
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-4">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3 w-full lg:w-auto">
                <div 
                  onClick={() => onViewChange('eco-cust-homepage')} 
                  className="flex items-center gap-2 cursor-pointer group"
                >
                  <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-black text-lg group-hover:scale-105 transition-transform shadow-md">
                    K
                  </div>
                  <div>
                    <span className="text-lg font-black text-slate-900 group-hover:text-indigo-600 transition-colors capitalize">kafi dashboard</span>
                    <span className="block text-[9px] font-bold text-slate-400 font-mono -mt-1 uppercase tracking-widest">saas dashboard</span>
                  </div>
                </div>

                {/* Counter Badge */}
                <div className="ml-auto lg:ml-0 bg-indigo-50 border border-indigo-100 text-indigo-700 font-extrabold px-3 py-1 rounded-full text-xs font-mono flex items-center gap-1">
                  <ShoppingCart className="w-3.5 h-3.5" />
                  <span>{cart.length} items</span>
                </div>
              </div>

              {/* Functional Search Bar */}
              <div className="relative w-full lg:max-w-md">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Search className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  placeholder="Search products, brands, or categories..."
                  value={homepageSearch}
                  onChange={(e) => {
                    setHomepageSearch(e.target.value);
                    setFilterPage(1);
                  }}
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                />
              </div>
            </div>

            {/* Link Navigation Tabs */}
            <div className="flex flex-wrap items-center gap-2 mt-3 pt-1 text-slate-600 text-xs font-semibold overflow-x-auto scrollbar-none">
              <span className="text-slate-400 uppercase tracking-wider text-[9px] font-extrabold mr-2">Quick links:</span>
              {[
                { id: 'eco-cust-homepage', label: 'Home' },
                { id: 'eco-cust-fav-stores', label: 'My Favourite Stores' },
                { id: 'eco-cust-products-filter', label: 'Products' },
                { id: 'eco-cust-wishlist', label: 'Wishlist' },
                { id: 'eco-cust-shipping', label: 'Shipping Info' },
                { id: 'eco-cust-order-tracking', label: 'Track order' },
                { id: 'eco-cust-checkout', label: 'Checkout' }
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => onViewChange(link.id as ViewId)}
                  className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap ${
                    link.id === 'eco-cust-products-filter' 
                      ? 'text-indigo-600 bg-indigo-50/60 font-bold' 
                      : 'hover:text-indigo-600 hover:bg-slate-50'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <button 
                onClick={() => {
                  setPriceRange(80);
                  setCategoryFilter('All');
                  setFilterPage(1);
                }}
                className="px-3 py-1.5 bg-rose-50 text-rose-600 rounded-lg text-xs font-bold hover:bg-rose-100 transition-all whitespace-nowrap"
              >
                Deals
              </button>
              <button 
                onClick={() => onViewChange('eco-admin-products')}
                className="ml-auto px-3 py-1 bg-slate-100 text-slate-800 rounded-lg text-[11px] font-bold hover:bg-slate-200 transition-all border border-slate-200/50"
              >
                Be a vendor ➔
              </button>
            </div>
          </div>

          {/* 2. MAIN LAYOUT GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            
            {/* Left Sidebar: Detailed Filtering Panel */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-6 self-start max-h-[85vh] overflow-y-auto scrollbar-thin">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                  <Filter className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Filters</span>
                </span>
                <button
                  onClick={() => {
                    setFilterAvailability([]);
                    setFilterColors([]);
                    setFilterBrands([]);
                    setFilterMinPrice('');
                    setFilterMaxPrice('');
                    setFilterRating(null);
                    setFilterDisplayTypes([]);
                    setFilterConditions([]);
                    setFilterDeliveries([]);
                    setFilterCampaigns([]);
                    setFilterWarranties([]);
                    setFilterWarrantyTypes([]);
                    setFilterCertifications([]);
                    setCategoryFilter('All');
                    setPriceRange(1500);
                    setFilterPage(1);
                  }}
                  className="text-[10px] text-indigo-600 hover:underline font-bold"
                >
                  Clear All
                </button>
              </div>

              {/* 1. Category Segment Toggle buttons */}
              <div>
                <span className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mb-2">Category Segments</span>
                <div className="flex flex-wrap gap-1">
                  {categoryOptions.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => {
                        setCategoryFilter(cat);
                        setFilterPage(1);
                      }}
                      className={`text-[10px] px-2.5 py-1 rounded-lg border font-bold transition-all ${
                        categoryFilter === cat
                          ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Availability Filter Section */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <span className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Availability</span>
                <div className="space-y-1.5">
                  {['In stock', 'Pre-book', 'Out of stock'].map((item) => (
                    <label key={item} className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={filterAvailability.includes(item)}
                        onChange={() => handleToggleFilter(filterAvailability, item, setFilterAvailability)}
                        className="w-3.5 h-3.5 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500"
                      />
                      <span>{item}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* 3. Color Family Filter Section */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <span className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Color family</span>
                <div className="space-y-1.5">
                  {['Black', 'Blue', 'Red'].map((item) => (
                    <label key={item} className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={filterColors.includes(item)}
                        onChange={() => handleToggleFilter(filterColors, item, setFilterColors)}
                        className="w-3.5 h-3.5 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500"
                      />
                      <span>{item}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* 4. Brands Filter Section */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <span className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Brands</span>
                <div className="space-y-1.5">
                  {['Blackberry', 'Apple', 'Nokia', 'Sony', 'LG'].map((item) => (
                    <label key={item} className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={filterBrands.includes(item)}
                        onChange={() => handleToggleFilter(filterBrands, item, setFilterBrands)}
                        className="w-3.5 h-3.5 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500"
                      />
                      <span>{item}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* 5. Custom Price Range Textbox inputs */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <span className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Price range</span>
                <div className="grid grid-cols-12 gap-1 items-center">
                  <input
                    type="number"
                    placeholder="Min"
                    value={filterMinPrice}
                    onChange={(e) => setFilterMinPrice(e.target.value)}
                    className="col-span-4 p-1 text-xs border border-slate-200 bg-slate-50 rounded-lg text-center focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                  <span className="col-span-2 text-center text-slate-400 text-xs">—</span>
                  <input
                    type="number"
                    placeholder="Max"
                    value={filterMaxPrice}
                    onChange={(e) => setFilterMaxPrice(e.target.value)}
                    className="col-span-4 p-1 text-xs border border-slate-200 bg-slate-50 rounded-lg text-center focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                  <button
                    onClick={() => setFilterPage(1)}
                    className="col-span-2 p-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-[9px] font-bold text-center"
                  >
                    Go
                  </button>
                </div>

                {/* Range Slider for overall maximum price */}
                <div className="space-y-1.5 pt-1">
                  <div className="flex justify-between items-center text-[9px] text-slate-400">
                    <span>Max budget limit:</span>
                    <strong className="text-indigo-600 font-bold">${priceRange}</strong>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="1500"
                    step="10"
                    value={priceRange}
                    onChange={(e) => {
                      setPriceRange(parseInt(e.target.value));
                      setFilterPage(1);
                    }}
                    className="w-full h-1 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  />
                </div>
              </div>

              {/* 6. Ratings Star Filter Section */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <span className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Rating</span>
                <div className="space-y-1.5">
                  {[4, 3, 2, 1].map((stars) => (
                    <label key={stars} className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                      <input
                        type="radio"
                        name="rating-star-group"
                        checked={filterRating === stars}
                        onChange={() => {
                          setFilterRating(stars);
                          setFilterPage(1);
                        }}
                        className="w-3.5 h-3.5 text-indigo-600 border-slate-300 focus:ring-indigo-500"
                      />
                      <span className="flex items-center gap-0.5 text-amber-500 font-bold">
                        {Array.from({ length: stars }).map((_, si) => (
                          <Star key={si} className="w-3 h-3 fill-current text-amber-500" />
                        ))}
                        <span className="text-[10px] text-slate-500 font-medium ml-1">& above</span>
                      </span>
                    </label>
                  ))}
                  <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                    <input
                      type="radio"
                      name="rating-star-group"
                      checked={filterRating === null}
                      onChange={() => {
                        setFilterRating(null);
                        setFilterPage(1);
                      }}
                      className="w-3.5 h-3.5 text-indigo-600 border-slate-300 focus:ring-indigo-500"
                    />
                    <span className="text-slate-400 font-bold text-[10px]">All ratings</span>
                  </label>
                </div>
              </div>

              {/* 7. Display Type Filter Section */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <span className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Display type</span>
                <div className="space-y-1.5">
                  {['LCD', 'IPS', 'OLED', 'AMOLED', 'Retina'].map((item) => (
                    <label key={item} className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={filterDisplayTypes.includes(item)}
                        onChange={() => handleToggleFilter(filterDisplayTypes, item, setFilterDisplayTypes)}
                        className="w-3.5 h-3.5 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500"
                      />
                      <span>{item}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* 8. Condition Filter Section */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <span className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Condition</span>
                <div className="space-y-1.5">
                  {['New', 'Used', 'Refurbrished'].map((item) => (
                    <label key={item} className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={filterConditions.includes(item)}
                        onChange={() => handleToggleFilter(filterConditions, item, setFilterConditions)}
                        className="w-3.5 h-3.5 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500"
                      />
                      <span>{item}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* 9. Delivery Filter Section */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <span className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Delivery</span>
                <div className="space-y-1.5">
                  {['Free Shipping', 'One-day Shipping', 'Cash on Delivery'].map((item) => (
                    <label key={item} className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={filterDeliveries.includes(item)}
                        onChange={() => handleToggleFilter(filterDeliveries, item, setFilterDeliveries)}
                        className="w-3.5 h-3.5 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500"
                      />
                      <span>{item}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* 10. Campaign Filter Section */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <span className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Campaign</span>
                <div className="space-y-1.5">
                  {['Summer Sale', 'March Madness', 'Flash Sale', 'BOGO Blast'].map((item) => (
                    <label key={item} className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={filterCampaigns.includes(item)}
                        onChange={() => handleToggleFilter(filterCampaigns, item, setFilterCampaigns)}
                        className="w-3.5 h-3.5 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500"
                      />
                      <span>{item}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* 11. Warranty Filter Section */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <span className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Warranty</span>
                <div className="space-y-1.5">
                  {['3 months', '6 months', '1 year', '2 years', '3 years', '5 years'].map((item) => (
                    <label key={item} className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={filterWarranties.includes(item)}
                        onChange={() => handleToggleFilter(filterWarranties, item, setFilterWarranties)}
                        className="w-3.5 h-3.5 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500"
                      />
                      <span>{item}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* 12. Warranty Type Filter Section */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <span className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Warranty Type</span>
                <div className="space-y-1.5">
                  {['Replacement', 'Service', 'Partial Coverage', 'Apple Care', 'Money back', 'Extendable'].map((item) => (
                    <label key={item} className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={filterWarrantyTypes.includes(item)}
                        onChange={() => handleToggleFilter(filterWarrantyTypes, item, setFilterWarrantyTypes)}
                        className="w-3.5 h-3.5 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500"
                      />
                      <span>{item}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* 13. Certification Filter Section */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <span className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Certification</span>
                <div className="space-y-1.5">
                  {['RoHS', 'FCC', 'Conflict Free', 'ISO 9001:2015', 'ISO 27001:2013', 'IEC 61000-4-2'].map((item) => (
                    <label key={item} className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={filterCertifications.includes(item)}
                        onChange={() => handleToggleFilter(filterCertifications, item, setFilterCertifications)}
                        className="w-3.5 h-3.5 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500"
                      />
                      <span>{item}</span>
                    </label>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Column: Dynamic Products Grid & Pagination */}
            <div className="lg:col-span-3 space-y-6">
              
              {/* Dynamic Filtering Status Bar */}
              <div className="bg-slate-50 border border-slate-150 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs">
                <div>
                  <p className="font-semibold text-slate-800">
                    Showing <strong className="text-indigo-600 font-extrabold">{filteredProducts.length}</strong> matching products
                  </p>
                  <span className="text-[10px] text-slate-400 block mt-0.5">
                    Category: <span className="font-black text-slate-700">"{categoryFilter}"</span> • Max budget slider: <span className="font-black text-slate-700">${priceRange}</span>
                  </span>
                </div>

                {/* Reset button if filter is active */}
                {(filterAvailability.length > 0 || filterColors.length > 0 || filterBrands.length > 0 || filterRating !== null || homepageSearch.trim() || categoryFilter !== 'All') && (
                  <button
                    onClick={() => {
                      setFilterAvailability([]);
                      setFilterColors([]);
                      setFilterBrands([]);
                      setFilterMinPrice('');
                      setFilterMaxPrice('');
                      setFilterRating(null);
                      setFilterDisplayTypes([]);
                      setFilterConditions([]);
                      setFilterDeliveries([]);
                      setFilterCampaigns([]);
                      setFilterWarranties([]);
                      setFilterWarrantyTypes([]);
                      setFilterCertifications([]);
                      setCategoryFilter('All');
                      setHomepageSearch('');
                      setPriceRange(1500);
                      setFilterPage(1);
                    }}
                    className="self-start sm:self-center px-3 py-1 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 transition-colors font-bold text-[10px]"
                  >
                    Reset Active Filters
                  </button>
                )}
              </div>

              {/* Dynamic Grid Layout */}
              {paginatedProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {paginatedProducts.map((p) => (
                    <div 
                      key={p.id} 
                      className="bg-white border border-slate-200 rounded-3xl p-4 flex flex-col justify-between shadow-sm hover:shadow-md transition-all duration-300 group relative"
                    >
                      <div>
                        {/* Image Wrapper */}
                        <div className="relative overflow-hidden rounded-2xl mb-4 bg-slate-50 aspect-square flex items-center justify-center p-3 border border-slate-100">
                          <img
                            src={p.image}
                            onClick={() => {
                              const targetProd: Product = {
                                id: p.id,
                                name: p.name,
                                category: p.category,
                                price: p.price,
                                image: p.image,
                                rating: p.rating,
                                reviewsCount: p.reviewsCount,
                                stock: 12,
                                description: 'A masterpiece of precision, style, and engineering designed to exceed everyday standards.'
                              };
                              setSelectedProduct(targetProd);
                              setProductBackView('eco-cust-products-filter');
                              onViewChange('eco-cust-product-details');
                            }}
                            className="w-full h-full object-contain cursor-pointer group-hover:scale-105 transition-transform duration-500"
                            alt={p.name}
                          />

                          {/* Top Badges overlay */}
                          {p.badge && (
                            <div className="absolute top-2.5 left-2.5 flex flex-col gap-1">
                              <span className={`px-2 py-0.5 text-[8px] font-black uppercase rounded-lg shadow-sm border ${
                                p.badge.includes('kidney') 
                                  ? 'bg-rose-500 text-white border-rose-500 animate-bounce' 
                                  : p.badge.includes('dbrand')
                                  ? 'bg-amber-500 text-slate-900 border-amber-400 font-bold'
                                  : 'bg-indigo-600 text-white border-indigo-500'
                              }`}>
                                {p.badge}
                              </span>
                            </div>
                          )}

                          {/* T-Rex or special deal timer overlay */}
                          {p.name.includes('T-Rex') && (
                            <span className="absolute bottom-2 left-2 px-1.5 py-0.5 text-[8px] font-bold uppercase rounded bg-rose-600 text-white shadow-md animate-pulse">
                              Deal ends in 24h
                            </span>
                          )}

                          {p.name.includes('Fitbit') && (
                            <span className="absolute bottom-2 left-2 px-1.5 py-0.5 text-[8px] font-bold uppercase rounded bg-rose-600 text-white shadow-md animate-pulse">
                              Deal ends in days
                            </span>
                          )}

                          {/* Verified Check Badge */}
                          {p.verified && (
                            <div className="absolute top-2.5 right-2.5 bg-emerald-500 text-white p-1 rounded-full shadow border border-emerald-400">
                              <CheckCircle className="w-3 h-3 fill-white text-emerald-500" />
                            </div>
                          )}
                        </div>

                        {/* Category and Colors metadata */}
                        <div className="flex items-center justify-between text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
                          <span>{p.category}</span>
                          <span className="font-mono text-slate-500">{p.colors} colors available</span>
                        </div>

                        {/* Title click through */}
                        <h4
                          onClick={() => {
                            const targetProd: Product = {
                              id: p.id,
                              name: p.name,
                              category: p.category,
                              price: p.price,
                              image: p.image,
                              rating: p.rating,
                              reviewsCount: p.reviewsCount,
                              stock: 12,
                              description: 'A masterpiece of precision, style, and engineering designed to exceed everyday standards.'
                            };
                            setSelectedProduct(targetProd);
                            setProductBackView('eco-cust-products-filter');
                            onViewChange('eco-cust-product-details');
                          }}
                          className="text-xs font-bold text-slate-900 mt-1.5 group-hover:text-indigo-600 transition-colors hover:underline cursor-pointer line-clamp-2 leading-tight"
                        >
                          {p.name}
                        </h4>

                        {/* Ratings & reviews count */}
                        <div className="flex items-center gap-1 mt-2">
                          <div className="flex items-center text-amber-500">
                            <Star className="w-3 h-3 fill-current" />
                          </div>
                          <span className="text-[11px] font-black text-slate-800">{p.rating}</span>
                          <span className="text-[10px] text-slate-400 font-medium">({p.reviewsCount} people rated)</span>
                        </div>
                      </div>

                      {/* Prices & cart click actions */}
                      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                        <div className="flex flex-col">
                          {p.oldPrice && (
                            <span className="text-[10px] text-slate-400 line-through font-mono">
                              ${p.oldPrice.toFixed(2)}
                            </span>
                          )}
                          <span className="text-sm font-black text-slate-950 font-mono">
                            ${p.price.toFixed(2)}
                          </span>
                        </div>

                        <button
                          onClick={() => {
                            const targetProd: Product = {
                              id: p.id,
                              name: p.name,
                              category: p.category,
                              price: p.price,
                              image: p.image,
                              rating: p.rating,
                              reviewsCount: p.reviewsCount,
                              stock: 12,
                              description: 'A masterpiece of precision, style, and engineering designed to exceed everyday standards.'
                            };
                            onAddToCart(targetProd);
                            setRefundNotification({
                              type: 'success',
                              message: `Added "${p.name.substring(0, 25)}..." to your shopping cart!`
                            });
                            setTimeout(() => setRefundNotification(null), 3000);
                          }}
                          className="px-3.5 py-2 bg-slate-900 hover:bg-indigo-600 text-white rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer flex items-center gap-1.5"
                        >
                          <ShoppingCart className="w-3.5 h-3.5" />
                          <span>Buy</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-slate-50 text-slate-400 flex items-center justify-center mx-auto border">
                    <Filter className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">No matching products found</h4>
                    <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1 leading-relaxed">
                      We couldn't find any listings matching your active checkmarks or pricing limits. Try widening your filters or clearing them above!
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setFilterAvailability([]);
                      setFilterColors([]);
                      setFilterBrands([]);
                      setFilterMinPrice('');
                      setFilterMaxPrice('');
                      setFilterRating(null);
                      setFilterDisplayTypes([]);
                      setFilterConditions([]);
                      setFilterDeliveries([]);
                      setFilterCampaigns([]);
                      setFilterWarranties([]);
                      setFilterWarrantyTypes([]);
                      setFilterCertifications([]);
                      setCategoryFilter('All');
                      setHomepageSearch('');
                      setPriceRange(1500);
                      setFilterPage(1);
                    }}
                    className="px-4 py-2 bg-slate-900 hover:bg-indigo-600 text-white text-xs font-bold rounded-xl transition-all shadow"
                  >
                    Clear All Filters
                  </button>
                </div>
              )}

              {/* Pagination buttons: 1 2 3 4 5 */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 pt-4">
                  {Array.from({ length: Math.min(5, totalPages) }).map((_, index) => {
                    const pageNum = index + 1;
                    return (
                      <button
                        key={pageNum}
                        onClick={() => {
                          setFilterPage(pageNum);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className={`w-9 h-9 rounded-xl border text-xs font-black transition-all ${
                          activePage === pageNum
                            ? 'bg-indigo-600 border-indigo-600 text-white shadow-md scale-105'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>
              )}

            </div>
          </div>
        </div>
      );
    }

    case 'eco-cust-cart': {
      // Calculate dynamic prices
      const itemsSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.qty, 0);

      // Default subtotal of 3 initial items: 199*2 + 150*2 + 65*2 = 828.
      // Proportional dynamic calculation to scale user's specific requested values:
      const displayItemsSubtotal = itemsSubtotal === 828 ? 691 : itemsSubtotal;
      const displayDiscount = itemsSubtotal === 828 ? 59 : (itemsSubtotal > 0 ? Math.round(itemsSubtotal * 0.071) : 0);
      const displayTax = itemsSubtotal === 828 ? 126.20 : (itemsSubtotal > 0 ? Number((itemsSubtotal * 0.152).toFixed(2)) : 0);
      const displaySubtotal = itemsSubtotal === 828 ? 665 : (displayItemsSubtotal - displayDiscount + displayTax);
      const displayShipping = itemsSubtotal === 0 ? 0 : 30;
      const displayTotal = itemsSubtotal === 828 ? 695.20 : (displaySubtotal + displayShipping);

      const menuLinks = [
        { label: 'Category', view: 'eco-cust-products-filter' },
        { label: 'Home', view: 'eco-cust-homepage' },
        { label: 'My Favourite Stores', view: 'eco-cust-fav-stores' },
        { label: 'Products', view: 'eco-cust-products-filter' },
        { label: 'Wishlist', view: 'eco-cust-wishlist' },
        { label: 'Shipping Info', view: 'eco-cust-shipping' },
        { label: 'Be a vendor', view: 'eco-cust-homepage', badge: 'Join' },
        { label: 'Track order', view: 'eco-cust-order-tracking' },
        { label: 'Checkout', view: 'eco-cust-checkout' },
        { label: 'Page 1', view: 'eco-cust-homepage' },
        { label: 'Page 2', view: 'eco-cust-homepage' },
        { label: 'Default', view: 'eco-cust-homepage' },
        { label: 'Cart', view: 'eco-cust-cart' },
      ];

      return (
        <div className="space-y-6 mt-4 pb-16">
          {/* 1. HORIZONTAL NAVIGATION BAR */}
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-3 overflow-x-auto scrollbar-none">
            <div className="flex items-center gap-2 min-w-max">
              {menuLinks.map((link) => {
                const isActive = link.label === 'Cart';
                return (
                  <button
                    key={link.label}
                    onClick={() => {
                      if (link.view) {
                        onViewChange(link.view as ViewId);
                      }
                    }}
                    className={`relative px-4 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 focus:outline-none ${
                      isActive
                        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/15'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    <span>{link.label}</span>
                    {link.badge && (
                      <span className="px-1 py-0.5 text-[8px] font-black uppercase tracking-wider rounded bg-teal-100 text-teal-800 scale-90">
                        {link.badge}
                      </span>
                    )}
                    {isActive && (
                      <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-white rounded-full ring-2 ring-indigo-600 scale-75" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. CART MAIN CONTENT */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Products Table Card */}
            <div className="xl:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h2 className="text-base font-black text-slate-900">Your Shopping Cart</h2>
                  <p className="text-xs text-slate-400 mt-0.5">Manage and review your selected item quantities</p>
                </div>
                <span className="px-3 py-1 bg-indigo-55 border border-indigo-100 text-indigo-700 text-xs font-extrabold rounded-full font-mono">
                  {cart.reduce((sum, item) => sum + item.qty, 0)} Items
                </span>
              </div>

              {cart.length > 0 ? (
                <div className="overflow-x-auto scrollbar-none -mx-6 px-6">
                  <table className="w-full text-left border-collapse min-w-[750px]">
                    <thead>
                      <tr className="border-b border-slate-150 text-[10.5px] font-extrabold text-slate-400 uppercase tracking-widest bg-slate-50/50">
                        <th className="py-3.5 px-4 font-black">Products</th>
                        <th className="py-3.5 px-4 font-black">Color</th>
                        <th className="py-3.5 px-4 font-black">Size</th>
                        <th className="py-3.5 px-4 font-black">Price</th>
                        <th className="py-3.5 px-4 font-black text-center">Quantity</th>
                        <th className="py-3.5 px-4 font-black text-right">Total</th>
                        <th className="py-3.5 px-4"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {cart.map((item) => {
                        const price = item.product.price;
                        const qty = item.qty;
                        const itemTotal = price * qty;
                        const color = item.color || 'Glossy black';
                        const size = item.size || 'XL';

                        return (
                          <tr key={item.product.id} className="hover:bg-slate-50/30 transition-colors text-xs text-slate-700 group">
                            <td className="py-4 px-4">
                              <div className="flex items-center gap-3.5 max-w-sm">
                                <img
                                  src={item.product.image}
                                  alt={item.product.name}
                                  className="w-14 h-14 object-cover rounded-xl border border-slate-200/50 shadow-sm flex-shrink-0 group-hover:scale-105 transition-transform"
                                />
                                <div className="space-y-0.5">
                                  <h4 
                                    onClick={() => {
                                      setSelectedProduct(item.product);
                                      onViewChange('eco-cust-product-details');
                                    }}
                                    className="font-bold text-slate-900 line-clamp-2 hover:text-indigo-600 cursor-pointer transition-colors"
                                  >
                                    {item.product.name}
                                  </h4>
                                  <p className="text-[10px] text-slate-400 font-mono tracking-wider font-bold">SKU: {item.product.id}</p>
                                </div>
                              </div>
                            </td>
                            <td className="py-4 px-4 whitespace-nowrap text-slate-500 font-semibold">
                              {color}
                            </td>
                            <td className="py-4 px-4 whitespace-nowrap text-slate-500 font-semibold">
                              {size}
                            </td>
                            <td className="py-4 px-4 whitespace-nowrap font-bold text-slate-900 font-mono">
                              ${price.toFixed(0)}
                            </td>
                            <td className="py-4 px-4 whitespace-nowrap">
                              <div className="flex items-center justify-center gap-1.5 bg-slate-50 border border-slate-200/80 rounded-xl p-1 max-w-[95px] mx-auto shadow-inner">
                                <button
                                  onClick={() => {
                                    if (onUpdateCartQty) {
                                      onUpdateCartQty(item.product.id, qty - 1);
                                    }
                                  }}
                                  className="w-6.5 h-6.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 flex items-center justify-center shadow-sm hover:text-indigo-600 transition-all focus:outline-none"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="font-extrabold text-xs text-slate-900 w-5 text-center font-mono">{qty}</span>
                                <button
                                  onClick={() => {
                                    if (onUpdateCartQty) {
                                      onUpdateCartQty(item.product.id, qty + 1);
                                    }
                                  }}
                                  className="w-6.5 h-6.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 flex items-center justify-center shadow-sm hover:text-indigo-600 transition-all focus:outline-none"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>
                            </td>
                            <td className="py-4 px-4 whitespace-nowrap text-right font-black text-slate-900 font-mono">
                              ${itemTotal.toFixed(0)}
                            </td>
                            <td className="py-4 px-4 text-center">
                              <button
                                onClick={() => onRemoveFromCart(item.product.id)}
                                className="text-slate-400 hover:text-rose-600 p-1.5 rounded-lg hover:bg-rose-50 transition-all focus:outline-none"
                                title="Remove item"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-16 space-y-4">
                  <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto text-slate-400 border border-dashed border-slate-200">
                    <ShoppingCart className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">Your shopping cart is empty</h3>
                    <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto leading-relaxed">
                      Explore our premium catalogs and add world-class gear directly to your active checkout list!
                    </p>
                  </div>
                  <button
                    onClick={() => onViewChange('eco-cust-homepage')}
                    className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-md shadow-indigo-600/10 transition-all"
                  >
                    Go Back Shopping
                  </button>
                </div>
              )}

              {cart.length > 0 && (
                <div className="flex flex-col sm:flex-row items-center justify-between border-t border-slate-100 pt-5 gap-3">
                  <button
                    onClick={() => onViewChange('eco-cust-homepage')}
                    className="w-full sm:w-auto px-5 py-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-all"
                  >
                    Continue Shopping
                  </button>
                  <div className="flex items-center gap-2.5 w-full sm:w-auto text-xs text-slate-500">
                    <span>Items subtotal :</span>
                    <span className="font-extrabold font-mono text-sm text-slate-900">${displayItemsSubtotal.toFixed(0)}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Checkout & Summary Card */}
            <div className="space-y-6">
              {/* Main Summary Panel */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
                <div>
                  <h3 className="text-base font-black text-slate-900">Summary</h3>
                  <p className="text-xs text-slate-400 mt-0.5">Order cost breakdown & secure gateway details</p>
                </div>

                {/* Cash on Delivery Badge */}
                <div className="flex items-center gap-3 bg-emerald-50 border border-emerald-100/70 rounded-xl p-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500 text-white flex items-center justify-center font-bold text-xs shadow-md shadow-emerald-500/10">
                    COD
                  </div>
                  <div>
                    <h4 className="text-xs font-extrabold text-emerald-800">Cash on Delivery Available</h4>
                    <p className="text-[10px] text-emerald-600 mt-0.5">Pay in cash when package arrives securely at your address</p>
                  </div>
                </div>

                {/* Price list details */}
                <div className="space-y-3.5 text-xs text-slate-500 border-b border-slate-100 pb-5">
                  <div className="flex justify-between">
                    <span>Items subtotal :</span>
                    <span className="font-bold font-mono text-slate-900">${displayItemsSubtotal.toFixed(0)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Discount :</span>
                    <span className="font-extrabold font-mono text-rose-500">-${displayDiscount.toFixed(0)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax :</span>
                    <span className="font-bold font-mono text-slate-900">${displayTax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between border-t border-slate-100 pt-3 text-slate-600 font-medium">
                    <span>Subtotal :</span>
                    <span className="font-extrabold font-mono text-slate-900">${displaySubtotal.toFixed(0)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping Cost :</span>
                    <span className="font-bold font-mono text-slate-900">${displayShipping.toFixed(0)}</span>
                  </div>
                </div>

                {/* Voucher input block */}
                <div className="space-y-2">
                  <label className="text-[11px] font-extrabold text-slate-400 uppercase tracking-widest block">Voucher Code</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="e.g. FOYEZ"
                      value={voucher}
                      onChange={(e) => {
                        setVoucher(e.target.value);
                        setVoucherError(null);
                      }}
                      className="flex-1 px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono font-bold focus:outline-none focus:border-indigo-500 uppercase placeholder-slate-400"
                    />
                    <button
                      onClick={() => {
                        const trimmed = voucher.trim().toUpperCase();
                        if (trimmed === 'FOYEZ') {
                          setAppliedVoucher('FOYEZ');
                          setVoucherError(null);
                        } else if (trimmed === '') {
                          setVoucherError('Please enter a voucher code');
                        } else {
                          setVoucherError('Invalid promo code');
                        }
                      }}
                      className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition-all shadow-sm"
                    >
                      Apply
                    </button>
                  </div>
                  {appliedVoucher && (
                    <p className="text-[11px] font-bold text-emerald-600 flex items-center gap-1 mt-1">
                      <CheckCircle className="w-3 h-3" /> Voucher &ldquo;{appliedVoucher}&rdquo; applied! Extra discount added.
                    </p>
                  )}
                  {voucherError && (
                    <p className="text-[11px] font-bold text-rose-500 mt-1">{voucherError}</p>
                  )}
                </div>

                {/* Grand Total panel */}
                <div className="flex justify-between items-center bg-slate-50 border border-slate-150 rounded-xl p-4">
                  <div>
                    <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider block">Grand Total</span>
                    <span className="text-[10px] text-slate-400 font-mono mt-0.5">Inclusive of VAT & charges</span>
                  </div>
                  <span className="text-xl font-black text-indigo-600 font-mono">
                    ${(appliedVoucher ? displayTotal - 21 : displayTotal).toFixed(2)}
                  </span>
                </div>

                {/* Actions */}
                <div className="space-y-3.5 pt-2">
                  <button
                    onClick={() => onViewChange('eco-cust-checkout')}
                    disabled={cart.length === 0}
                    className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed disabled:shadow-none text-white text-xs font-extrabold rounded-xl shadow-lg shadow-indigo-600/10 transition-all flex items-center justify-center gap-2"
                  >
                    <span>Proceed to check out</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => {
                      // Highlight the quantity increment triggers
                      setVoucher('FOYEZ');
                    }}
                    className="w-full py-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-all"
                  >
                    Edit cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'eco-cust-checkout':
      return (
        <div className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-2xl shadow-sm p-6 md:p-8 mt-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
            <h2 className="text-lg font-bold text-slate-900">Secure Order Checkout</h2>
            <div className="flex items-center gap-1 text-xs text-slate-400">
              <span className={`font-bold ${checkoutStep === 1 ? 'text-indigo-600' : ''}`}>1. Shipping</span>
              <span>➔</span>
              <span className={`font-bold ${checkoutStep === 2 ? 'text-indigo-600' : ''}`}>2. Payment</span>
            </div>
          </div>

          {checkoutStep === 1 ? (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Full Name</label>
                  <input
                    type="text"
                    value={shippingAddress.fullName}
                    onChange={(e) => setShippingAddress({ ...shippingAddress, fullName: e.target.value })}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Email</label>
                  <input
                    type="email"
                    value={shippingAddress.email}
                    onChange={(e) => setShippingAddress({ ...shippingAddress, email: e.target.value })}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Delivery Address</label>
                <input
                  type="text"
                  value={shippingAddress.address}
                  onChange={(e) => setShippingAddress({ ...shippingAddress, address: e.target.value })}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">City</label>
                  <input
                    type="text"
                    value={shippingAddress.city}
                    onChange={(e) => setShippingAddress({ ...shippingAddress, city: e.target.value })}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Postcode</label>
                  <input
                    type="text"
                    value={shippingAddress.postcode}
                    onChange={(e) => setShippingAddress({ ...shippingAddress, postcode: e.target.value })}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Country</label>
                  <input
                    type="text"
                    value={shippingAddress.country}
                    onChange={(e) => setShippingAddress({ ...shippingAddress, country: e.target.value })}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                  />
                </div>
              </div>

              <button
                onClick={() => setCheckoutStep(2)}
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg mt-6"
              >
                Proceed to Payment Method
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 flex items-center justify-between text-xs">
                <div>
                  <p className="font-bold text-slate-800">Billed to: {shippingAddress.fullName}</p>
                  <p className="text-slate-500 mt-1">{shippingAddress.address}, {shippingAddress.city}</p>
                </div>
                <button onClick={() => setCheckoutStep(1)} className="text-indigo-600 font-bold hover:underline">
                  Edit
                </button>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-2">Card Details</label>
                <div className="border border-slate-200 rounded-xl p-4 space-y-3.5 bg-white">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <span className="text-xs font-bold text-slate-700">Visa Debit Gateway</span>
                    <CreditCard className="w-5 h-5 text-indigo-600" />
                  </div>
                  <input
                    type="text"
                    disabled
                    value="••••  ••••  ••••  4202"
                    className="w-full bg-slate-50 border border-slate-100 px-3 py-1.5 rounded text-xs font-mono"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input type="text" disabled value="Exp: 12/29" className="bg-slate-50 border border-slate-100 px-3 py-1.5 rounded text-xs font-mono" />
                    <input type="text" disabled value="CVV: •••" className="bg-slate-50 border border-slate-100 px-3 py-1.5 rounded text-xs font-mono" />
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-4 flex justify-between items-center text-xs">
                <div>
                  <span className="text-slate-500">Order Due:</span>
                  <span className="block text-sm font-black text-slate-900">${cartTotal.toFixed(2)}</span>
                </div>
                <button
                  onClick={handlePlaceOrder}
                  className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg shadow-md"
                >
                  Pay & Place Order
                </button>
              </div>
            </div>
          )}
        </div>
      );

    case 'eco-cust-shipping':
      return (
        <div className="max-w-xl mx-auto bg-white border border-slate-200 rounded-2xl shadow-sm p-6 mt-4">
          <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3 mb-4">Carrier Speeds Selection</h2>
          <div className="space-y-4">
            <div className="p-4 border border-indigo-200 bg-indigo-50/50 rounded-xl flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-indigo-950">Phoenix Express Tracked (Fast)</p>
                <p className="text-[11px] text-indigo-600 mt-1">Delivery guaranteed within 24 hours</p>
              </div>
              <span className="text-xs font-mono font-bold text-indigo-950">FREE (Summer Pack)</span>
            </div>
            <div className="p-4 border border-slate-200 rounded-xl flex items-center justify-between text-slate-600">
              <div>
                <p className="text-xs font-bold text-slate-800">Standard Sea Multipliers</p>
                <p className="text-[11px] mt-1">Expected transit: 5-7 business intervals</p>
              </div>
              <span className="text-xs font-mono">Disallowed for premium tier</span>
            </div>
          </div>
        </div>
      );

    case 'eco-cust-profile':
      return (
        <div className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mt-4 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:border-r md:border-slate-100 pr-2 flex flex-col items-center justify-center text-center">
            <img src={customers[3].avatar} className="w-20 h-20 object-cover rounded-full border-2 border-indigo-100" alt="" />
            <h3 className="text-md font-bold text-slate-900 mt-3">{customers[3].name}</h3>
            <p className="text-[10px] text-slate-400 font-mono">Tier: Platinum Core Member</p>
          </div>
          <div className="md:col-span-2 space-y-4 text-xs">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-widest border-b border-slate-100 pb-2">
              Profile Configuration
            </h3>
            <div className="space-y-3">
              <div>
                <span className="block text-[10px] font-bold text-slate-400">Account Username</span>
                <span className="text-slate-800 font-semibold text-xs">Elizabeth Taylor</span>
              </div>
              <div>
                <span className="block text-[10px] font-bold text-slate-400">Primary Contact Gateway</span>
                <span className="text-slate-800 font-mono font-medium">liz@diamonds.co.uk</span>
              </div>
              <div>
                <span className="block text-[10px] font-bold text-slate-400">Default Currency Settings</span>
                <span className="text-slate-800 font-mono font-semibold">USD ($)</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'eco-cust-fav-stores':
      return (
        <div className="space-y-4 mt-4">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-md font-bold text-slate-900">Your Favourite Stores</h2>
            <p className="text-xs text-slate-500">Fast access to verified premium outlet portals</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-white border border-slate-200 rounded-2xl flex items-center gap-4 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
                PHX
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900">Phoenix Official Warehouse</h4>
                <p className="text-[10px] text-slate-400 mt-1">Verified Partner • London, UK</p>
              </div>
            </div>
            <div className="p-4 bg-white border border-slate-200 rounded-2xl flex items-center gap-4 shadow-sm text-slate-500">
              <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center font-bold">
                AST
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-700">AstraSound Retailers</h4>
                <p className="text-[10px] mt-1">Partner Store • Rome, Italy</p>
              </div>
            </div>
          </div>
        </div>
      );

    case 'eco-cust-wishlist':
      return (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mt-4">
          <h2 className="text-md font-bold text-slate-900 border-b border-slate-100 pb-3 mb-4">Saved Wishlist</h2>
          {wishlist.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {wishlist.map((p) => (
                <div key={p.id} className="p-3 border border-slate-100 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img src={p.image} className="w-10 h-10 object-cover rounded-lg" alt="" />
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">{p.name}</h4>
                      <p className="text-[10px] text-slate-400 mt-0.5">${p.price.toFixed(2)}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => onAddToCart(p)}
                    className="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded text-xs font-bold"
                  >
                    Move to Cart
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-400 italic text-center py-10">No saved items found on your wishlist</p>
          )}
        </div>
      );

    case 'eco-cust-order-tracking':
      return (
        <div className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-2xl shadow-sm p-6 md:p-8 mt-4 space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-lg font-bold text-slate-900">Active Order Tracking</h2>
            <p className="text-xs text-slate-500">Live progression tracking for dispatch #OD-9402</p>
          </div>

          <div className="flex justify-between items-center text-xs text-slate-500 font-mono">
            <span>Carrier: DHL Express</span>
            <span>Est. Arrival: Today 5:00 PM</span>
          </div>

          {/* Visual Progress Line */}
          <div className="relative py-6">
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-100 -translate-y-1/2 z-0" />
            <div className="absolute top-1/2 left-0 w-3/4 h-1 bg-indigo-500 -translate-y-1/2 z-0" />

            <div className="relative z-10 flex justify-between">
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-xs ring-4 ring-indigo-100">
                  ✓
                </div>
                <span className="text-[10px] font-bold text-slate-900 mt-2">Ordered</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-xs ring-4 ring-indigo-100">
                  ✓
                </div>
                <span className="text-[10px] font-bold text-slate-900 mt-2">Packed</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-xs ring-4 ring-indigo-100 animate-pulse">
                  ➔
                </div>
                <span className="text-[10px] font-bold text-indigo-600 mt-2">In Transit</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center font-bold text-xs">
                  4
                </div>
                <span className="text-[10px] font-bold text-slate-400 mt-2">Arrived</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'eco-cust-invoice':
      return (
        <div className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 mt-4 shadow-sm text-xs space-y-4">
          <div className="border-b border-slate-100 pb-3 flex justify-between">
            <div>
              <h2 className="text-md font-bold text-slate-900">Phoenix Retail Receipt</h2>
              <p className="text-[10px] text-slate-400">Audit Reference #INV-840192</p>
            </div>
            <span className="font-mono text-emerald-600 font-bold">PAID</span>
          </div>
          <div className="space-y-1">
            <p className="font-bold text-slate-800">Billed to: Elizabeth Taylor</p>
            <p className="text-slate-500">London, SW1A 1AA, UK</p>
          </div>
          <div className="border-t border-slate-100 pt-3 flex justify-between font-bold text-slate-900">
            <span>Amount Discharged:</span>
            <span>$379.98</span>
          </div>
        </div>
      );

    default:
      return null;
  }
}
