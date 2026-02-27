import { useState } from 'react';
import { ShoppingCart, Menu, X, Zap } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import CartDrawer from './CartDrawer';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const { getItemCount } = useCart();
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const itemCount = getItemCount();

  const navLinks = [
    { label: 'Home', page: 'home' },
    { label: 'Products', page: 'products' },
    { label: 'About', page: 'about' },
  ];

  return (
    <>
      <nav className="sticky top-0 z-50 bg-background border-b border-border shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2 group"
            >
              <div className="flex items-center gap-1">
                <div className="w-8 h-8 bg-brand rounded-sm flex items-center justify-center">
                  <Zap className="w-5 h-5 text-background" fill="currentColor" />
                </div>
                <span className="font-heading text-2xl font-black tracking-widest text-foreground group-hover:text-brand transition-colors">
                  JAIHIND <span className="text-brand">SPORTS</span>
                </span>
              </div>
            </button>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map(link => (
                <button
                  key={link.page}
                  onClick={() => onNavigate(link.page)}
                  className={`font-heading text-sm font-700 tracking-widest uppercase transition-colors ${
                    currentPage === link.page
                      ? 'text-brand border-b-2 border-brand pb-0.5'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* Cart + Mobile Menu */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setCartOpen(true)}
                className="relative p-2 rounded-sm hover:bg-secondary transition-colors group"
                aria-label="Open cart"
              >
                <ShoppingCart className="w-6 h-6 text-foreground group-hover:text-brand transition-colors" />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-brand text-background text-xs font-black w-5 h-5 rounded-full flex items-center justify-center leading-none">
                    {itemCount > 99 ? '99+' : itemCount}
                  </span>
                )}
              </button>

              <button
                className="md:hidden p-2 rounded-sm hover:bg-secondary transition-colors"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6 text-foreground" />
                ) : (
                  <Menu className="w-6 h-6 text-foreground" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden border-t border-border py-4 space-y-1">
              {navLinks.map(link => (
                <button
                  key={link.page}
                  onClick={() => {
                    onNavigate(link.page);
                    setMobileMenuOpen(false);
                  }}
                  className={`block w-full text-left px-4 py-3 font-heading text-sm tracking-widest uppercase transition-colors rounded-sm ${
                    currentPage === link.page
                      ? 'text-brand bg-secondary'
                      : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onCheckout={() => {
          setCartOpen(false);
          onNavigate('checkout');
        }}
      />
    </>
  );
}
