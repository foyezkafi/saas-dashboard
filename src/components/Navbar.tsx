import { useState } from 'react';
import {
  Bell,
  Search,
  Menu,
  CheckCircle,
  AlertTriangle,
  Info,
  X,
  Sun,
  LayoutGrid,
  Sparkles,
  CloudLightning,
  Monitor
} from 'lucide-react';
import { ViewId, Notification } from '../types';
import { MOCK_NOTIFICATIONS } from '../data';

interface NavbarProps {
  currentView: ViewId;
  onSidebarToggle: () => void;
  onViewChange: (view: ViewId) => void;
}

export default function Navbar({ currentView, onSidebarToggle, onViewChange }: NavbarProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>(MOCK_NOTIFICATIONS);

  // Clear single notification
  const removeNotification = (id: string) => {
    setNotifications((prev: Notification[]) => prev.filter((n: Notification) => n.id !== id));
  };

  // Convert viewId to Human-readable breadcrumb path
  const getBreadcrumbs = (view: ViewId): string[] => {
    const parts = view.split('-');
    if (parts[0] === 'home') {
      return ['Home', parts.slice(1).map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ')];
    }
    if (parts[0] === 'eco') {
      const type = parts[1] === 'admin' ? 'Admin' : 'Customer';
      const name = parts.slice(2).map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');
      return ['E commerce', type, name];
    }
    if (parts[0] === 'crm') {
      return ['CRM', parts.slice(1).map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ')];
    }
    if (parts[0] === 'pm') {
      return ['Project Management', parts.slice(1).map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ')];
    }
    if (parts[0] === 'travel') {
      return ['Travel Agency', parts.slice(1).map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ')];
    }
    if (parts[0] === 'stock') {
      return ['Stock Hub', parts.slice(1).map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ')];
    }
    if (parts[0] === 'email') {
      return ['Email', parts.slice(1).map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ')];
    }
    if (parts[0] === 'pages') {
      return ['Pages', parts.slice(1).map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ')];
    }
    if (parts[0] === 'tools') {
      return ['Components', parts.slice(1).map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ')];
    }
    if (parts[0] === 'doc') {
      return ['Documentation', parts.slice(1).map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ')];
    }

    // Single-level widgets
    const title = view.charAt(0).toUpperCase() + view.slice(1).replace('-', ' ');
    return ['Apps', title];
  };

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-14 px-5 bg-white border-b border-slate-100/90 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
      {/* Sidebar trigger for mobile only */}
      <div className="flex items-center">
        <button
          onClick={onSidebarToggle}
          className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 lg:hidden focus:outline-none transition-colors"
        >
          <Menu className="w-4.5 h-4.5" />
        </button>
      </div>

      {/* Centered Search Bar */}
      <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[340px]">
        <div className="relative w-full">
          <Search className="absolute top-1/2 left-3.5 w-3.5 h-3.5 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search..."
            className="w-full pl-9 pr-3.5 py-1.5 bg-white border border-slate-200/90 rounded-full text-xs text-slate-950 placeholder-slate-400/80 focus:outline-none focus:border-indigo-500/80 focus:ring-1 focus:ring-indigo-500/10 transition-all shadow-[inset_0_1px_2px_rgba(0,0,0,0.01)]"
          />
        </div>
      </div>

      {/* Far Right Action utilities */}
      <div className="flex items-center gap-2 ml-auto">
        {/* Notifications Bell and Popover */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="w-8 h-8 rounded-full hover:bg-slate-100/80 flex items-center justify-center text-slate-500 hover:text-slate-800 transition-all focus:outline-none relative"
          >
            <Bell className="w-4 h-4" />
            {notifications.length > 0 && (
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full ring-2 ring-white" />
            )}
          </button>

          {showNotifications && (
            <>
              <div
                className="fixed inset-0 z-40 bg-transparent"
                onClick={() => setShowNotifications(false)}
              />
              <div className="absolute right-0 mt-2 w-80 bg-white border border-slate-200/90 rounded-xl shadow-xl z-50 overflow-hidden transform origin-top-right transition-all">
                <div className="flex items-center justify-between p-3.5 border-b border-slate-100 bg-slate-50/50">
                  <h4 className="text-[10px] font-bold text-slate-900 uppercase tracking-wider font-mono">
                    Notifications
                  </h4>
                  {notifications.length > 0 && (
                    <button
                      onClick={() => setNotifications([])}
                      className="text-[10px] font-bold text-indigo-600 hover:text-indigo-800 focus:outline-none"
                    >
                      Clear All
                    </button>
                  )}
                </div>

                <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                  {notifications.length > 0 ? (
                    notifications.map((notif: Notification) => {
                      let icon = <Info className="w-3.5 h-3.5 text-indigo-500" />;
                      if (notif.type === 'success') icon = <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />;
                      if (notif.type === 'warning') icon = <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />;
                      if (notif.type === 'danger') icon = <AlertTriangle className="w-3.5 h-3.5 text-red-500" />;

                      return (
                        <div key={notif.id} className="p-3 hover:bg-slate-50/50 flex gap-2.5 transition-colors">
                          <div className="mt-0.5">{icon}</div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-semibold text-slate-800 truncate">{notif.title}</p>
                            <p className="text-[11px] text-slate-500 mt-0.5 leading-normal">{notif.desc}</p>
                            <span className="text-[9px] text-slate-400 font-mono mt-1 block">{notif.time}</span>
                          </div>
                          <button
                            onClick={() => removeNotification(notif.id)}
                            className="text-slate-400 hover:text-slate-600 self-start"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      );
                    })
                  ) : (
                    <div className="p-6 text-center">
                      <p className="text-xs text-slate-400 italic">No new alerts</p>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        {/* App grid layout menu */}
        <button className="w-8 h-8 rounded-full hover:bg-slate-100/80 flex items-center justify-center text-slate-500 hover:text-slate-800 transition-all focus:outline-none">
          <LayoutGrid className="w-4 h-4" />
        </button>

        {/* User avatar as a perfect circle */}
        <button
          onClick={() => onViewChange('eco-cust-profile')}
          className="focus:outline-none hover:opacity-90 transition-all ml-1"
        >
          <img
            src="/src/assets/images/profile_foyez_kafi_1782770411316.jpg"
            alt="Foyez Kafi"
            referrerPolicy="no-referrer"
            className="w-8 h-8 rounded-full object-cover border border-slate-100/80 shadow-sm"
          />
        </button>
      </div>
    </header>
  );
}
