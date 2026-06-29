import { useState } from 'react';
import {
  Home,
  ShoppingBag,
  Target,
  Briefcase,
  Compass,
  TrendingUp,
  Mail,
  Zap,
  Trello,
  BarChart2,
  Share2,
  Image,
  FolderOpen,
  Calendar,
  FileText,
  Layers,
  BookOpen,
  Search,
  ChevronDown,
  ChevronRight,
  Menu,
  Sparkles
} from 'lucide-react';
import { ViewId } from '../types';

interface SidebarProps {
  currentView: ViewId;
  onViewChange: (view: ViewId) => void;
  isOpen: boolean;
  onToggle: () => void;
}

export default function Sidebar({ currentView, onViewChange, isOpen, onToggle }: SidebarProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    home: true,
    ecommerce: false,
    crm: false,
    pm: false,
    travel: false,
    stock: false,
    email: false,
    pages: false,
    tools: false,
    doc: false,
  });

  const toggleSection = (sec: string) => {
    setExpandedSections((prev) => ({ ...prev, [sec]: !prev[sec] }));
  };

  const sections = [
    {
      title: 'Home',
      icon: Home,
      id: 'home',
      items: [
        { id: 'home-ecommerce' as ViewId, label: 'E commerce' },
        { id: 'home-project' as ViewId, label: 'Project management' },
        { id: 'home-crm' as ViewId, label: 'CRM' },
        { id: 'home-travel' as ViewId, label: 'Travel agency', badge: 'new' },
        { id: 'home-stock' as ViewId, label: 'Stock', badge: 'new' },
        { id: 'home-social' as ViewId, label: 'Social feed', badge: 'new' },
      ],
    },
    {
      title: 'E commerce',
      icon: ShoppingBag,
      id: 'ecommerce',
      subGroups: [
        {
          title: 'Admin',
          items: [
            { id: 'eco-admin-add-product' as ViewId, label: 'Add product' },
            { id: 'eco-admin-products' as ViewId, label: 'Products' },
            { id: 'eco-admin-customers' as ViewId, label: 'Customers' },
            { id: 'eco-admin-customer-details' as ViewId, label: 'Customer details' },
            { id: 'eco-admin-orders' as ViewId, label: 'Orders' },
            { id: 'eco-admin-order-details' as ViewId, label: 'Order details' },
            { id: 'eco-admin-refund' as ViewId, label: 'Refund' },
          ],
        },
        {
          title: 'Customer',
          items: [
            { id: 'eco-cust-homepage' as ViewId, label: 'Homepage' },
            { id: 'eco-cust-product-details' as ViewId, label: 'Product details' },
            { id: 'eco-cust-products-filter' as ViewId, label: 'Products filter' },
            { id: 'eco-cust-cart' as ViewId, label: 'Cart' },
            { id: 'eco-cust-checkout' as ViewId, label: 'Checkout' },
            { id: 'eco-cust-shipping' as ViewId, label: 'Shipping info' },
            { id: 'eco-cust-profile' as ViewId, label: 'Profile' },
            { id: 'eco-cust-fav-stores' as ViewId, label: 'Favourite stores' },
            { id: 'eco-cust-wishlist' as ViewId, label: 'Wishlist' },
            { id: 'eco-cust-order-tracking' as ViewId, label: 'Order tracking' },
            { id: 'eco-cust-invoice' as ViewId, label: 'Invoice' },
          ],
        },
      ],
    },
    {
      title: 'CRM',
      icon: Target,
      id: 'crm',
      items: [
        { id: 'crm-analytics' as ViewId, label: 'Analytics' },
        { id: 'crm-deals' as ViewId, label: 'Deals' },
        { id: 'crm-deal-details' as ViewId, label: 'Deal details' },
        { id: 'crm-leads' as ViewId, label: 'Leads' },
        { id: 'crm-lead-details' as ViewId, label: 'Lead details' },
        { id: 'crm-reports' as ViewId, label: 'Reports' },
        { id: 'crm-report-details' as ViewId, label: 'Report details' },
        { id: 'crm-add-contact' as ViewId, label: 'Add contact' },
      ],
    },
    {
      title: 'Project management',
      icon: Briefcase,
      id: 'pm',
      items: [
        { id: 'pm-create-new' as ViewId, label: 'Create new' },
        { id: 'pm-list-view' as ViewId, label: 'Project list view' },
        { id: 'pm-card-view' as ViewId, label: 'Project card view' },
        { id: 'pm-board-view' as ViewId, label: 'Project board view' },
        { id: 'pm-todo-list' as ViewId, label: 'Todo list' },
        { id: 'pm-details' as ViewId, label: 'Project details' },
      ],
    },
    {
      title: 'Travel agency',
      icon: Compass,
      id: 'travel',
      isNew: true,
      items: [
        { id: 'travel-landing' as ViewId, label: 'Landing' },
        { id: 'travel-hotel' as ViewId, label: 'Hotel' },
        { id: 'travel-flight' as ViewId, label: 'Flight' },
        { id: 'travel-trip' as ViewId, label: 'Trip' },
      ],
    },
    {
      title: 'Stock',
      icon: TrendingUp,
      id: 'stock',
      isNew: true,
      items: [
        { id: 'stock-details' as ViewId, label: 'Stock details' },
        { id: 'stock-portfolio' as ViewId, label: 'Portfolio' },
        { id: 'stock-watchlist' as ViewId, label: 'Watchlist' },
      ],
    },
    {
      title: 'Email',
      icon: Mail,
      id: 'email',
      items: [
        { id: 'email-inbox' as ViewId, label: 'Inbox' },
        { id: 'email-detail' as ViewId, label: 'Email detail' },
        { id: 'email-compose' as ViewId, label: 'Compose' },
      ],
    },
    {
      title: 'Events',
      icon: Zap,
      id: 'events-root',
      isNew: true,
      singleView: 'events' as ViewId,
    },
    {
      title: 'Kanban',
      icon: Trello,
      id: 'kanban-root',
      singleView: 'kanban' as ViewId,
    },
    {
      title: 'Gantt chart',
      icon: BarChart2,
      id: 'gantt-root',
      isNew: true,
      singleView: 'gantt' as ViewId,
    },
    {
      title: 'Social',
      icon: Share2,
      id: 'social-root',
      isNew: true,
      singleView: 'social' as ViewId,
    },
    {
      title: 'Gallery',
      icon: Image,
      id: 'gallery-root',
      isNew: true,
      singleView: 'gallery' as ViewId,
    },
    {
      title: 'File manager',
      icon: FolderOpen,
      id: 'file-manager-root',
      isNew: true,
      singleView: 'file-manager' as ViewId,
    },
    {
      title: 'Calendar',
      icon: Calendar,
      id: 'calendar-root',
      singleView: 'calendar' as ViewId,
    },
    {
      title: 'Pages',
      icon: FileText,
      id: 'pages',
      items: [
        { id: 'pages-starter' as ViewId, label: 'Starter' },
        { id: 'pages-faq' as ViewId, label: 'Faq' },
        { id: 'pages-landing' as ViewId, label: 'Landing' },
        { id: 'pages-pricing' as ViewId, label: 'Pricing' },
        { id: 'pages-notifications' as ViewId, label: 'Notifications' },
        { id: 'pages-members' as ViewId, label: 'Members' },
        { id: 'pages-timeline' as ViewId, label: 'Timeline' },
        { id: 'pages-errors' as ViewId, label: 'Errors' },
        { id: 'pages-auth' as ViewId, label: 'Authentication' },
        { id: 'pages-layouts' as ViewId, label: 'Layouts' },
        { id: 'pages-modules' as ViewId, label: 'Modules' },
      ],
    },
    {
      title: 'Components & UI',
      icon: Layers,
      id: 'tools',
      items: [
        { id: 'tools-forms' as ViewId, label: 'Forms' },
        { id: 'tools-icons' as ViewId, label: 'Icons' },
        { id: 'tools-tables' as ViewId, label: 'Tables' },
        { id: 'tools-echarts' as ViewId, label: 'ECharts' },
        { id: 'tools-components' as ViewId, label: 'Components' },
        { id: 'tools-utilities' as ViewId, label: 'Utilities' },
        { id: 'tools-widgets' as ViewId, label: 'Widgets' },
        { id: 'tools-multilevel' as ViewId, label: 'Multi level' },
      ],
    },
    {
      title: 'Documentation',
      icon: BookOpen,
      id: 'doc',
      items: [
        { id: 'doc-getting-started' as ViewId, label: 'Getting started' },
        { id: 'doc-customization' as ViewId, label: 'Customization' },
        { id: 'doc-layouts' as ViewId, label: 'Layouts doc' },
        { id: 'doc-gulp' as ViewId, label: 'Gulp' },
        { id: 'doc-design-file' as ViewId, label: 'Design file' },
        { id: 'doc-changelog' as ViewId, label: 'Changelog' },
        { id: 'doc-showcase' as ViewId, label: 'Showcase' },
      ],
    },
  ];

  // Flat list of searchable options
  const allSearchableItems: { id: ViewId; label: string; path: string }[] = [];
  sections.forEach((sec) => {
    if (sec.singleView) {
      allSearchableItems.push({ id: sec.singleView, label: sec.title, path: sec.title });
    }
    if (sec.items) {
      sec.items.forEach((item) => {
        allSearchableItems.push({ id: item.id, label: item.label, path: `${sec.title} ➔ ${item.label}` });
      });
    }
    if (sec.subGroups) {
      sec.subGroups.forEach((grp) => {
        grp.items.forEach((item) => {
          allSearchableItems.push({ id: item.id, label: item.label, path: `${sec.title} ➔ ${grp.title} ➔ ${item.label}` });
        });
      });
    }
  });

  const filteredItems = allSearchableItems.filter((item) =>
    item.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.path.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <aside
      className={`fixed top-0 bottom-0 left-0 z-40 flex flex-col w-64 bg-white text-slate-800 border-r border-slate-200 transition-all duration-300 ${
        isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0 lg:w-64'
      }`}
    >
      {/* Sidebar Header */}
      <div className="flex items-center justify-between h-14 px-5 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center shadow-md shadow-indigo-600/15">
            <span className="font-black text-sm uppercase">K</span>
          </div>
          <div>
            <h1 className="text-[14px] font-black tracking-tight text-slate-950 capitalize">
              kafi dashboard
            </h1>
            <p className="text-[8.5px] text-slate-400 uppercase tracking-widest font-mono font-bold">
              saas dashboard
            </p>
          </div>
        </div>
        <button
          onClick={onToggle}
          className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 lg:hidden"
        >
          <ChevronDown className="w-4 h-4 rotate-90" />
        </button>
      </div>

      {/* Sidebar Search */}
      <div className="p-3 border-b border-slate-100">
        <div className="relative">
          <Search className="absolute top-1/2 left-3 w-3.5 h-3.5 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search views..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-500 transition-all"
          />
        </div>
      </div>

      {/* Sidebar Scrollable Body */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-2.5 space-y-0.5">
        {searchTerm ? (
          <div className="space-y-0.5">
            <p className="text-[9px] text-slate-400 px-3 py-1 font-mono uppercase tracking-wider">
              Search Results
            </p>
            {filteredItems.length > 0 ? (
              filteredItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onViewChange(item.id);
                    setSearchTerm('');
                  }}
                  className={`w-full flex flex-col text-left px-3 py-1.5 rounded-lg text-xs transition-all ${
                    currentView === item.id
                      ? 'bg-indigo-600 text-white font-semibold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="text-[9px] opacity-70 mt-0.5">{item.path}</span>
                </button>
              ))
            ) : (
              <p className="text-[11px] text-slate-400 px-3 py-3 italic">No matching screens found</p>
            )}
          </div>
        ) : (
          sections.map((sec) => {
            const hasSub = !!sec.items || !!sec.subGroups;
            const IconComponent = sec.icon;

            if (!hasSub && sec.singleView) {
              const isSelected = currentView === sec.singleView;
              return (
                <button
                  key={sec.id}
                  onClick={() => onViewChange(sec.singleView!)}
                  className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    isSelected
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50/80'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <IconComponent className={`w-4 h-4 ${isSelected ? 'text-white' : 'text-slate-500'}`} />
                    <span>{sec.title}</span>
                  </div>
                  {sec.isNew && (
                    <span className="px-1 py-0.5 text-[8px] uppercase font-bold tracking-wider rounded bg-teal-100 text-teal-800">
                      new
                    </span>
                  )}
                </button>
              );
            }

            const isOpen = expandedSections[sec.id];

            return (
              <div key={sec.id} className="space-y-0.5">
                <button
                  onClick={() => toggleSection(sec.id)}
                  className="w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-50/80 transition-all"
                >
                  <div className="flex items-center gap-2.5">
                    <IconComponent className="w-4 h-4 text-slate-500" />
                    <span>{sec.title}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {sec.isNew && (
                      <span className="px-1 py-0.5 text-[8px] uppercase font-bold tracking-wider rounded bg-teal-100 text-teal-800">
                        new
                      </span>
                    )}
                    {isOpen ? <ChevronDown className="w-3.5 h-3.5 text-slate-400" /> : <ChevronRight className="w-3.5 h-3.5 text-slate-400" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="pl-4 pr-1 py-1 space-y-1 border-l border-slate-200 ml-5">
                    {sec.items?.map((item) => {
                      const isSel = currentView === item.id;
                      return (
                        <button
                          key={item.id}
                          onClick={() => onViewChange(item.id)}
                          className={`w-full flex items-center justify-between px-2.5 py-1 rounded-md text-[11px] font-medium transition-all ${
                            isSel
                              ? 'bg-indigo-50 text-indigo-600 font-bold shadow-sm'
                              : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50/50'
                          }`}
                        >
                          <span>{item.label}</span>
                          {item.badge && (
                            <span className="px-1 py-0.5 text-[7px] uppercase font-bold rounded bg-teal-100 text-teal-800">
                              {item.badge}
                            </span>
                          )}
                        </button>
                      );
                    })}

                    {sec.subGroups?.map((group) => (
                      <div key={group.title} className="space-y-0.5 mt-1.5">
                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest px-2.5">
                          {group.title}
                        </p>
                        {group.items.map((item) => {
                          const isSel = currentView === item.id;
                          return (
                            <button
                              key={item.id}
                              onClick={() => onViewChange(item.id)}
                              className={`w-full flex items-center justify-between px-2.5 py-1 rounded-md text-[10.5px] font-medium transition-all ${
                                isSel
                                  ? 'bg-indigo-50 text-indigo-600 font-bold'
                                  : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50/50'
                              }`}
                            >
                              <span>{item.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Sidebar Footer */}
      <div className="p-3 border-t border-slate-100 bg-slate-50/50 flex items-center gap-2.5">
        <div className="relative">
          <img
            src="/src/assets/images/profile_foyez_kafi_1782770411316.jpg"
            alt="Foyez Kafi"
            referrerPolicy="no-referrer"
            className="w-8.5 h-8.5 rounded-lg object-cover ring-2 ring-indigo-600/5"
          />
          <div className="absolute bottom-0 right-0 w-2 h-2 bg-green-500 rounded-full border-2 border-white" />
        </div>
        <div>
          <h4 className="text-[11px] font-bold text-slate-900">Foyez Kafi</h4>
          <p className="text-[9.5px] text-slate-400 font-medium truncate w-32">
            foyez8265@gmail.com
          </p>
        </div>
      </div>
    </aside>
  );
}
