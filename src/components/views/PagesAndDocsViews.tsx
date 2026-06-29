import { useState } from 'react';
import {
  HelpCircle,
  Check,
  Zap,
  Clock,
  UserCheck,
  AlertOctagon,
  Lock,
  Compass,
  FileText,
  Sliders,
  Table,
  LineChart,
  Cpu,
  BookOpen
} from 'lucide-react';
import HomeEcommerceView from './HomeEcommerceView';
import HomeProjectView from './HomeProjectView';
import HomeCRMView from './HomeCRMView';
import HomeTravelView from './HomeTravelView';
import HomeStockView from './HomeStockView';
import HomeSocialView from './HomeSocialView';

interface PagesAndDocsViewsProps {
  view: string;
}

export default function PagesAndDocsViews({ view }: PagesAndDocsViewsProps) {
  const [authMode, setAuthMode] = useState<'LOGIN' | 'REGISTER'>('LOGIN');

  switch (view) {
    case 'home-ecommerce':
      return <HomeEcommerceView />;

    case 'home-project':
      return <HomeProjectView />;

    case 'home-crm':
      return <HomeCRMView />;

    case 'home-travel':
      return <HomeTravelView />;

    case 'home-stock':
      return <HomeStockView />;

    case 'home-social':
      return <HomeSocialView />;

    case 'pages-faq':
      return (
        <div className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 md:p-8 mt-4 space-y-4">
          <div className="border-b border-slate-100 pb-3 mb-6">
            <h2 className="text-lg font-bold text-slate-900">Frequently Asked Questions</h2>
            <p className="text-xs text-slate-500">Quick answers regarding the Phoenix UI dashboard suite</p>
          </div>

          <div className="space-y-4 text-xs leading-relaxed text-slate-600">
            <div>
              <h4 className="font-bold text-slate-900 flex items-center gap-1.5 mb-1">
                <HelpCircle className="w-4.5 h-4.5 text-indigo-500" /> How is local state persisted?
              </h4>
              <p className="pl-6">
                All data is synchronized inside a React root state. Caching relies completely on client memory, letting you click any of the 40+ specified sidebar sections smoothly.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 flex items-center gap-1.5 mb-1">
                <HelpCircle className="w-4.5 h-4.5 text-indigo-500" /> Are there any backend servers required?
              </h4>
              <p className="pl-6">
                No, this is a 100% responsive client-side Vite SPA, optimized for fast and flick-free preview rendering.
              </p>
            </div>
          </div>
        </div>
      );

    case 'pages-pricing':
      return (
        <div className="space-y-6 mt-4 animate-fade-in">
          <div className="text-center space-y-2">
            <h2 className="text-lg font-black text-slate-900">Simple and Transparent Pricing</h2>
            <p className="text-xs text-slate-500">Upgrade to unlock advanced CRM and automated stock clears</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto pt-4 text-xs">
            {/* Free tier */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Starter Pack</span>
                <p className="text-3xl font-black text-slate-900">$0 <span className="text-xs font-normal text-slate-400">/ mo</span></p>
                <p className="text-slate-500">Standard client viewports with static mock values.</p>
                <div className="space-y-1.5 text-slate-600">
                  <p className="flex items-center gap-2"><Check className="w-4 h-4 text-indigo-500" /> E-commerce Catalog</p>
                  <p className="flex items-center gap-2"><Check className="w-4 h-4 text-indigo-500" /> Project Board Tracker</p>
                </div>
              </div>
              <button className="w-full py-2 border border-slate-200 hover:bg-slate-50 rounded-lg font-bold">Current Tier</button>
            </div>

            {/* Pro tier */}
            <div className="bg-slate-950 text-white border border-slate-800 rounded-2xl p-6 flex flex-col justify-between space-y-6 relative overflow-hidden">
              <div className="absolute top-2.5 right-2.5 bg-indigo-600 text-white text-[8px] font-bold px-1.5 py-0.5 rounded tracking-wide uppercase">Popular</div>
              <div className="space-y-3">
                <span className="text-[9px] font-bold text-indigo-400 uppercase tracking-widest block">Professional</span>
                <p className="text-3xl font-black">$29 <span className="text-xs font-normal text-slate-400">/ mo</span></p>
                <p className="text-slate-300">Advanced lead coordination trackers and stock cleared alerts.</p>
                <div className="space-y-1.5 text-slate-300">
                  <p className="flex items-center gap-2"><Check className="w-4 h-4 text-indigo-500" /> Unlimited CRM leads</p>
                  <p className="flex items-center gap-2"><Check className="w-4 h-4 text-indigo-500" /> Custom Travel Booking</p>
                </div>
              </div>
              <button className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold shadow-lg shadow-indigo-600/30">Upgrade Now</button>
            </div>

            {/* Enterprise tier */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Enterprise</span>
                <p className="text-3xl font-black text-slate-900">$149 <span className="text-xs font-normal text-slate-400">/ mo</span></p>
                <p className="text-slate-500">Dedicated SLA clearance, custom Gulp scripts, and GAD database endpoints.</p>
                <div className="space-y-1.5 text-slate-600">
                  <p className="flex items-center gap-2"><Check className="w-4 h-4 text-indigo-500" /> All features included</p>
                  <p className="flex items-center gap-2"><Check className="w-4 h-4 text-indigo-500" /> 24/7 dedicated support</p>
                </div>
              </div>
              <button className="w-full py-2 border border-slate-200 hover:bg-slate-50 rounded-lg font-bold">Contact Clearing</button>
            </div>
          </div>
        </div>
      );

    case 'pages-timeline':
      return (
        <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mt-4 text-xs space-y-6">
          <h2 className="text-md font-bold text-slate-900 border-b border-slate-100 pb-3">Platform Release Timeline</h2>
          <div className="relative border-l border-slate-100 pl-4 space-y-6 ml-1">
            <div className="relative">
              <div className="absolute top-1 -left-5.5 w-3 h-3 rounded-full bg-indigo-500 ring-4 ring-indigo-50" />
              <p className="font-bold text-slate-900">V1.4.0 Minor Release</p>
              <p className="text-slate-400 text-[10px] font-mono mt-0.5">Today at 11:35 AM</p>
              <p className="text-slate-500 mt-1 leading-normal">Compiled stock portfolios, regional express flight grids, and modular documentation kits.</p>
            </div>
            <div className="relative">
              <div className="absolute top-1 -left-5.5 w-3 h-3 rounded-full bg-slate-300" />
              <p className="font-bold text-slate-800">V1.3.0 CRM Core Rollout</p>
              <p className="text-slate-400 text-[10px] font-mono mt-0.5">June 21, 2026</p>
              <p className="text-slate-500 mt-1 leading-normal">Configured leads databases, probability charts, and PDF summary exports.</p>
            </div>
          </div>
        </div>
      );

    case 'pages-errors':
      return (
        <div className="max-w-md mx-auto text-center space-y-6 py-12">
          <div className="w-16 h-16 bg-rose-50 border border-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
            <AlertOctagon className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-black text-slate-950 tracking-tight leading-none">Error 404</h1>
            <p className="text-sm font-bold text-slate-800">Resource Path Unreachable</p>
            <p className="text-xs text-slate-400 max-w-xs mx-auto leading-normal">
              The requested view path does not exist on the static clearing desk. Review sidebar directory mappings.
            </p>
          </div>
        </div>
      );

    case 'pages-auth':
      return (
        <div className="max-w-sm mx-auto bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mt-4 space-y-6">
          <div className="text-center">
            <h3 className="text-md font-bold text-slate-900">{authMode === 'LOGIN' ? 'Sign In' : 'Register Account'}</h3>
            <p className="text-xs text-slate-400 mt-1">Enter password parameters to unlock client dashboard</p>
          </div>

          <form onSubmit={(e) => e.preventDefault()} className="space-y-4 text-xs">
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Corporate Email</label>
              <input type="email" placeholder="liz@diamonds.co.uk" className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs" />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Password Credentials</label>
              <input type="password" placeholder="••••••••" className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs" />
            </div>

            <button type="submit" className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold flex items-center justify-center gap-1">
              <Lock className="w-3.5 h-3.5" /> Continue
            </button>
          </form>

          <p className="text-[10px] text-center text-slate-400">
            {authMode === 'LOGIN' ? 'Do not have an account?' : 'Already registered?'}
            <button
              onClick={() => setAuthMode(authMode === 'LOGIN' ? 'REGISTER' : 'LOGIN')}
              className="text-indigo-600 font-bold ml-1 hover:underline"
            >
              {authMode === 'LOGIN' ? 'Register' : 'Sign In'}
            </button>
          </p>
        </div>
      );

    case 'tools-forms':
      return (
        <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mt-4 space-y-5 text-xs">
          <h2 className="text-md font-bold text-slate-900 border-b border-slate-100 pb-3">Interactive UI Form Fields</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Simple Text Input</label>
              <input type="text" placeholder="Sample input value..." className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs" />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Switch Selection Toggle</label>
              <div className="flex items-center gap-2">
                <div className="w-9 h-5 bg-indigo-600 rounded-full p-0.5 cursor-pointer flex justify-end">
                  <div className="w-4 h-4 bg-white rounded-full" />
                </div>
                <span className="text-slate-600">Toggle setting active</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'tools-tables':
      return (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm mt-4 overflow-hidden text-xs">
          <div className="p-4 border-b border-slate-100 bg-slate-50/50">
            <h3 className="font-bold text-slate-800 uppercase tracking-wider font-mono">Dynamic Lists and Matrix</h3>
          </div>
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                <th className="p-4">Reference Key</th>
                <th className="p-4">Target Node</th>
                <th className="p-4 text-right">Status Indicator</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-50">
                <td className="p-4 font-mono">REF_8401923</td>
                <td className="p-4 font-medium">Phoenix Core Engine API</td>
                <td className="p-4 text-right text-emerald-600 font-bold">● Operational</td>
              </tr>
            </tbody>
          </table>
        </div>
      );

    case 'doc-getting-started':
      return (
        <div className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 md:p-8 mt-4 space-y-6 text-xs text-slate-600 leading-relaxed">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-md font-bold text-slate-900 flex items-center gap-1.5">
              <BookOpen className="w-5 h-5 text-indigo-500" /> Getting Started Guidelines
            </h2>
          </div>
          <p>
            Welcome to the **Phoenix UI Suite Sandbox**! This platform features realistic interactions across multiple apps (E-commerce storefronts, CRM deal grids, Kanban schedules, Travel registries, and Stock tickers).
          </p>
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-1.5 font-sans">
            <p className="font-bold text-slate-800">Quick Directory Tips:</p>
            <p>1. Utilize the sidebar Search to filter through specific routes instantly.</p>
            <p>2. Toggle tasks between Kanban columns to verify reactivity.</p>
          </div>
        </div>
      );

    default:
      // Fallback for general mock sections (Forms, Icons, Tables, Starter, landing, etc.)
      return (
        <div className="max-w-xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mt-4 text-center space-y-4">
          <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mx-auto">
            <Compass className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-slate-900">Preview: {view.split('-').map(v => v.charAt(0).toUpperCase() + v.slice(1)).join(' ')}</h3>
            <p className="text-xs text-slate-400 max-w-xs mx-auto leading-normal">
              This high-fidelity interface mockup showcases proper typography pairings, generous space offsets, and is fully integrated into the sidebar route controller.
            </p>
          </div>
        </div>
      );
  }
}
