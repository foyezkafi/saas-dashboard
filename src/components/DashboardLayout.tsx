import { useState } from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import EcommerceViews from './views/EcommerceViews';
import CRMViews from './views/CRMViews';
import ProjectViews from './views/ProjectViews';
import TravelViews from './views/TravelViews';
import StockViews from './views/StockViews';
import UtilityViews from './views/UtilityViews';
import PagesAndDocsViews from './views/PagesAndDocsViews';
import { Product, Order, Customer, ProjectTask, Email, ViewId } from '../types';

interface DashboardLayoutProps {
  currentView: ViewId;
  onViewChange: (view: ViewId) => void;
  // Shared States
  products: Product[];
  onAddProduct: (p: Omit<Product, 'id'>) => void;
  onDeleteProduct: (id: string) => void;
  orders: Order[];
  onAddOrder: (o: Order) => void;
  customers: Customer[];
  onAddContact: (c: Customer) => void;
  cart: { product: Product; qty: number; color?: string; size?: string }[];
  onAddToCart: (p: Product) => void;
  onRemoveFromCart: (id: string) => void;
  onClearCart: () => void;
  onUpdateCartQty?: (id: string, qty: number) => void;
  wishlist: Product[];
  onToggleWishlist: (p: Product) => void;
  tasks: ProjectTask[];
  onAddTask: (t: ProjectTask) => void;
  onUpdateTaskStatus: (id: string, s: ProjectTask['status']) => void;
  onDeleteTask: (id: string) => void;
  emails: Email[];
  onAddEmail: (e: Email) => void;
  onToggleEmailStar: (id: string) => void;
  onDeleteEmail: (id: string) => void;
}

export default function DashboardLayout({
  currentView,
  onViewChange,
  products,
  onAddProduct,
  onDeleteProduct,
  orders,
  onAddOrder,
  customers,
  onAddContact,
  cart,
  onAddToCart,
  onRemoveFromCart,
  onClearCart,
  onUpdateCartQty,
  wishlist,
  onToggleWishlist,
  tasks,
  onAddTask,
  onUpdateTaskStatus,
  onDeleteTask,
  emails,
  onAddEmail,
  onToggleEmailStar,
  onDeleteEmail,
}: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderActiveView = () => {
    // E-commerce Views (both Admin & Customer)
    if (currentView.startsWith('eco-')) {
      return (
        <EcommerceViews
          view={currentView}
          products={products}
          onAddProduct={onAddProduct}
          onDeleteProduct={onDeleteProduct}
          orders={orders}
          onAddOrder={onAddOrder}
          customers={customers}
          cart={cart}
          onAddToCart={onAddToCart}
          onRemoveFromCart={onRemoveFromCart}
          onClearCart={onClearCart}
          onUpdateCartQty={onUpdateCartQty}
          wishlist={wishlist}
          onToggleWishlist={onToggleWishlist}
          onViewChange={onViewChange}
        />
      );
    }

    // CRM Views
    if (currentView.startsWith('crm-')) {
      return (
        <CRMViews
          view={currentView}
          deals={[
            { id: 'DL-501', title: 'Enterprise License', company: 'Acme Corp', value: 45000, stage: 'Negotiation', probability: 80, closingDate: '2026-07-15' },
            { id: 'DL-502', title: 'Consulting Contract', company: 'Stark Industries', value: 25000, stage: 'Proposal', probability: 60, closingDate: '2026-08-01' },
            { id: 'DL-503', title: 'SaaS Expansion Pack', company: 'Wayne Enterprises', value: 12000, stage: 'Won', probability: 100, closingDate: '2026-06-18' },
            { id: 'DL-504', title: 'API Integration Project', company: 'LexCorp', value: 35000, stage: 'Contacted', probability: 30, closingDate: '2026-09-10' },
          ]}
          onAddDeal={() => {}}
          customers={customers}
          onAddContact={onAddContact}
          onViewChange={onViewChange}
        />
      );
    }

    // Project Management Views
    if (currentView.startsWith('pm-')) {
      return (
        <ProjectViews
          view={currentView}
          tasks={tasks}
          onAddTask={onAddTask}
          onUpdateTaskStatus={onUpdateTaskStatus}
          onDeleteTask={onDeleteTask}
          onViewChange={onViewChange}
        />
      );
    }

    // Travel Agency Views
    if (currentView.startsWith('travel-')) {
      return <TravelViews view={currentView} />;
    }

    // Stock Views
    if (currentView.startsWith('stock-')) {
      return <StockViews view={currentView} />;
    }

    // Email, Events, Social, Gallery, FileManager, Calendar, Kanban, Gantt
    const singleViewKeys = [
      'email-inbox',
      'email-detail',
      'email-compose',
      'events',
      'kanban',
      'gantt',
      'social',
      'gallery',
      'file-manager',
      'calendar'
    ];
    if (singleViewKeys.includes(currentView)) {
      // Kanban and Gantt utilize tasks state
      if (currentView === 'kanban') {
        return (
          <ProjectViews
            view="pm-board-view"
            tasks={tasks}
            onAddTask={onAddTask}
            onUpdateTaskStatus={onUpdateTaskStatus}
            onDeleteTask={onDeleteTask}
            onViewChange={onViewChange}
          />
        );
      }
      if (currentView === 'gantt') {
        return (
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mt-4 space-y-4">
            <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">Project Gantt chart View</h2>
            <div className="space-y-4 text-xs">
              {tasks.map((t, idx) => (
                <div key={t.id} className="space-y-1.5">
                  <div className="flex justify-between font-bold text-slate-800">
                    <span>{t.title}</span>
                    <span className="font-mono text-slate-400">{t.dueDate}</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-indigo-600 h-full rounded-full"
                      style={{ width: `${(idx + 1) * 20}%`, marginLeft: `${idx * 15}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      }
      return (
        <UtilityViews
          view={currentView}
          emails={emails}
          onAddEmail={onAddEmail}
          onToggleEmailStar={onToggleEmailStar}
          onDeleteEmail={onDeleteEmail}
          onViewChange={onViewChange}
        />
      );
    }

    // Default general views (Pages, Forms, Docs)
    return <PagesAndDocsViews view={currentView} />;
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex">
      {/* Side collapsible drawer */}
      <Sidebar
        currentView={currentView}
        onViewChange={(view) => {
          onViewChange(view);
          setSidebarOpen(false);
        }}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
      />

      {/* Main Container */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        <Navbar
          currentView={currentView}
          onSidebarToggle={() => setSidebarOpen(!sidebarOpen)}
          onViewChange={onViewChange}
        />

        {/* Scrollable Viewport */}
        <main className="flex-1 p-6 md:p-8 w-full">
          <div className="animate-fade-in-up">
            {renderActiveView()}
          </div>
        </main>
      </div>

      {/* Backdrop for Mobile Sidebar */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-slate-900/40 backdrop-blur-sm lg:hidden"
        />
      )}
    </div>
  );
}
