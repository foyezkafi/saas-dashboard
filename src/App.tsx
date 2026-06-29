import { useState } from 'react';
import DashboardLayout from './components/DashboardLayout';
import { Product, Order, Customer, ProjectTask, Email, ViewId } from './types';
import {
  INITIAL_PRODUCTS,
  INITIAL_ORDERS,
  INITIAL_CUSTOMERS,
  INITIAL_TASKS,
  INITIAL_EMAILS
} from './data';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewId>('home-ecommerce');

  // Multi-App Shared States
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS);
  const [tasks, setTasks] = useState<ProjectTask[]>(INITIAL_TASKS);
  const [emails, setEmails] = useState<Email[]>(INITIAL_EMAILS);

  // E-commerce cart and wishlist states
  const [cart, setCart] = useState<{ product: Product; qty: number; color?: string; size?: string }[]>([
    {
      product: {
        id: 'PRD-F-02',
        name: 'Fitbit Sense Advanced Smartwatch with Tools for Heart Health, Stress Management & Skin Temperature Trends Carbon/Graphite, One Size (S & L Bands)',
        category: 'Wearables',
        price: 199.00,
        rating: 4.6,
        stock: 12,
        image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500&auto=format&fit=crop&q=60',
        description: 'Advanced health smartwatch with tools for heart health, stress management & skin temperature trends.',
        reviewsCount: 74
      },
      qty: 2,
      color: 'Glossy black',
      size: 'XL'
    },
    {
      product: {
        id: 'PRD-F-03',
        name: 'iPhone 13 pro max-Pacific Blue, 128GB storage',
        category: 'Electronics',
        price: 150.00,
        rating: 4.9,
        stock: 10,
        image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=500&auto=format&fit=crop&q=60',
        description: 'iPhone 13 Pro Max with OLED display.',
        reviewsCount: 33
      },
      qty: 2,
      color: 'Glossy black',
      size: 'XL'
    },
    {
      product: {
        id: 'PRD-F-04',
        name: 'Apple MacBook Pro 13 inch-M1-8/256GB-space',
        category: 'Electronics',
        price: 65.00,
        rating: 4.7,
        stock: 8,
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&auto=format&fit=crop&q=60',
        description: 'Apple MacBook Pro 13 inch M1 with Retina Display.',
        reviewsCount: 97
      },
      qty: 2,
      color: 'Glossy Golden',
      size: '34mm'
    }
  ]);
  const [wishlist, setWishlist] = useState<Product[]>([]);

  // Handlers for products
  const handleAddProduct = (newP: Omit<Product, 'id'>) => {
    const p: Product = {
      ...newP,
      id: `PRD-${Math.floor(Math.random() * 900) + 100}`,
    };
    setProducts((prev) => [p, ...prev]);
  };

  const handleDeleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  // Handlers for orders
  const handleAddOrder = (order: Order) => {
    setOrders((prev) => [order, ...prev]);
  };

  // Handlers for CRM contacts / customers
  const handleAddContact = (contact: Customer) => {
    setCustomers((prev) => [contact, ...prev]);
  };

  // Handlers for shopping actions
  const handleAddToCart = (product: Product) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.product.id === product.id);
      if (exists) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { product, qty: 1 }];
    });
  };

  const handleUpdateCartQty = (productId: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveFromCart(productId);
    } else {
      setCart((prev) =>
        prev.map((item) =>
          item.product.id === productId ? { ...item, qty: newQty } : item
        )
      );
    }
  };

  const handleRemoveFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleToggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.filter((item) => item.id !== product.id);
      }
      return [...prev, product];
    });
  };

  // Handlers for Project tasks
  const handleAddTask = (task: ProjectTask) => {
    setTasks((prev) => [...prev, task]);
  };

  const handleUpdateTaskStatus = (id: string, newStatus: ProjectTask['status']) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: newStatus } : t))
    );
  };

  const handleDeleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  // Handlers for Emails
  const handleAddEmail = (email: Email) => {
    setEmails((prev) => [email, ...prev]);
  };

  const handleToggleEmailStar = (id: string) => {
    setEmails((prev) =>
      prev.map((e) => (e.id === id ? { ...e, isStarred: !e.isStarred } : e))
    );
  };

  const handleDeleteEmail = (id: string) => {
    setEmails((prev) => prev.filter((e) => e.id !== id));
  };

  return (
    <DashboardLayout
      currentView={currentView}
      onViewChange={setCurrentView}
      products={products}
      onAddProduct={handleAddProduct}
      onDeleteProduct={handleDeleteProduct}
      orders={orders}
      onAddOrder={handleAddOrder}
      customers={customers}
      onAddContact={handleAddContact}
      cart={cart}
      onAddToCart={handleAddToCart}
      onRemoveFromCart={handleRemoveFromCart}
      onClearCart={handleClearCart}
      onUpdateCartQty={handleUpdateCartQty}
      wishlist={wishlist}
      onToggleWishlist={handleToggleWishlist}
      tasks={tasks}
      onAddTask={handleAddTask}
      onUpdateTaskStatus={handleUpdateTaskStatus}
      onDeleteTask={handleDeleteTask}
      emails={emails}
      onAddEmail={handleAddEmail}
      onToggleEmailStar={handleToggleEmailStar}
      onDeleteEmail={handleDeleteEmail}
    />
  );
}
