export type ViewId =
  // Home
  | 'home-ecommerce'
  | 'home-project'
  | 'home-crm'
  | 'home-travel'
  | 'home-stock'
  | 'home-social'
  // Ecommerce Admin
  | 'eco-admin-add-product'
  | 'eco-admin-products'
  | 'eco-admin-customers'
  | 'eco-admin-customer-details'
  | 'eco-admin-orders'
  | 'eco-admin-order-details'
  | 'eco-admin-refund'
  // Ecommerce Customer
  | 'eco-cust-homepage'
  | 'eco-cust-product-details'
  | 'eco-cust-products-filter'
  | 'eco-cust-cart'
  | 'eco-cust-checkout'
  | 'eco-cust-shipping'
  | 'eco-cust-profile'
  | 'eco-cust-fav-stores'
  | 'eco-cust-wishlist'
  | 'eco-cust-order-tracking'
  | 'eco-cust-invoice'
  // CRM
  | 'crm-analytics'
  | 'crm-deals'
  | 'crm-deal-details'
  | 'crm-leads'
  | 'crm-lead-details'
  | 'crm-reports'
  | 'crm-report-details'
  | 'crm-add-contact'
  // Project Management
  | 'pm-create-new'
  | 'pm-list-view'
  | 'pm-card-view'
  | 'pm-board-view'
  | 'pm-todo-list'
  | 'pm-details'
  // Travel Agency
  | 'travel-landing'
  | 'travel-hotel'
  | 'travel-flight'
  | 'travel-trip'
  // Stock
  | 'stock-details'
  | 'stock-portfolio'
  | 'stock-watchlist'
  // Email
  | 'email-inbox'
  | 'email-detail'
  | 'email-compose'
  // Core Widgets / Apps
  | 'events'
  | 'kanban'
  | 'gantt'
  | 'social'
  | 'gallery'
  | 'file-manager'
  | 'calendar'
  // Pages
  | 'pages-starter'
  | 'pages-faq'
  | 'pages-landing'
  | 'pages-pricing'
  | 'pages-notifications'
  | 'pages-members'
  | 'pages-timeline'
  | 'pages-errors'
  | 'pages-auth'
  | 'pages-layouts'
  | 'pages-modules'
  // Components & Tools
  | 'tools-forms'
  | 'tools-icons'
  | 'tools-tables'
  | 'tools-echarts'
  | 'tools-components'
  | 'tools-utilities'
  | 'tools-widgets'
  | 'tools-multilevel'
  // Documentation
  | 'doc-getting-started'
  | 'doc-customization'
  | 'doc-layouts'
  | 'doc-gulp'
  | 'doc-design-file'
  | 'doc-changelog'
  | 'doc-showcase';

export interface MenuItem {
  id: ViewId;
  label: string;
  badge?: string;
  subItems?: MenuItem[];
}

export interface MenuSection {
  title: string;
  items: MenuItem[];
}

// Global App States for Interactive Components
export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  rating: number;
  stock: number;
  image: string;
  description: string;
  reviewsCount: number;
}

export interface Order {
  id: string;
  customerName: string;
  date: string;
  status: 'Completed' | 'Pending' | 'Processing' | 'Cancelled';
  total: number;
  itemsCount: number;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  avatar: string;
  spent: number;
  ordersCount: number;
  status: 'Active' | 'Inactive';
  phone: string;
  location: string;
}

export interface Deal {
  id: string;
  title: string;
  company: string;
  value: number;
  stage: 'Lead' | 'Contacted' | 'Proposal' | 'Negotiation' | 'Won' | 'Lost';
  probability: number;
  closingDate: string;
}

export interface ProjectTask {
  id: string;
  title: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'Todo' | 'In Progress' | 'Review' | 'Done';
  assignee: { name: string; avatar: string };
  dueDate: string;
}

export interface Email {
  id: string;
  from: string;
  fromEmail: string;
  subject: string;
  body: string;
  date: string;
  isRead: boolean;
  isStarred: boolean;
  folder: 'inbox' | 'sent' | 'starred' | 'drafts' | 'trash';
}

export interface Notification {
  id: string;
  title: string;
  desc: string;
  time: string;
  type: 'success' | 'info' | 'warning' | 'danger';
}
