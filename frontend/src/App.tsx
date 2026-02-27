import { useState } from 'react';
import { CartProvider, useCart } from './contexts/CartContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import Checkout from './pages/Checkout';
import OrderConfirmation from './pages/OrderConfirmation';
import About from './pages/About';
import type { Product } from './backend';
import { Toaster } from '@/components/ui/sonner';
import { toast } from 'sonner';

type Page = 'home' | 'products' | 'checkout' | 'order-confirmation' | 'about';

function AppContent() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [pageParams, setPageParams] = useState<Record<string, string>>({});
  const { addToCart } = useCart();

  function handleNavigate(page: string, params?: Record<string, string>) {
    setCurrentPage(page as Page);
    setPageParams(params ?? {});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleAddToCart(product: Product) {
    addToCart(product);
    toast.success(`${product.name} added to cart!`, {
      style: {
        background: 'oklch(0.16 0 0)',
        color: 'oklch(0.97 0 0)',
        border: '1px solid oklch(0.72 0.19 55)',
      },
    });
  }

  function renderPage() {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={handleNavigate} onAddToCart={handleAddToCart} />;
      case 'products':
        return <Products onAddToCart={handleAddToCart} />;
      case 'checkout':
        return <Checkout onNavigate={handleNavigate} />;
      case 'order-confirmation':
        return (
          <OrderConfirmation
            orderId={pageParams.orderId ?? ''}
            onNavigate={handleNavigate}
          />
        );
      case 'about':
        return <About onNavigate={handleNavigate} />;
      default:
        return <Home onNavigate={handleNavigate} onAddToCart={handleAddToCart} />;
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />
      <div className="flex-1">
        {renderPage()}
      </div>
      <Footer onNavigate={handleNavigate} />
      <Toaster />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}
