import { useCart } from '../contexts/CartContext';
import OrderSummary from '../components/OrderSummary';
import CheckoutForm from '../components/CheckoutForm';
import { usePlaceOrder } from '../hooks/useQueries';
import type { CustomerInfo } from '../backend';
import { ArrowLeft, ShoppingBag } from 'lucide-react';

interface CheckoutProps {
  onNavigate: (page: string, params?: Record<string, string>) => void;
}

export default function Checkout({ onNavigate }: CheckoutProps) {
  const { items, clearCart } = useCart();
  const placeOrder = usePlaceOrder();

  if (items.length === 0) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center px-4">
        <ShoppingBag className="w-16 h-16 text-muted-foreground opacity-30 mb-4" />
        <h2 className="font-heading text-2xl tracking-widest text-muted-foreground mb-4">YOUR CART IS EMPTY</h2>
        <button
          onClick={() => onNavigate('products')}
          className="bg-brand hover:bg-brand-dark text-background font-heading text-sm tracking-widest px-6 py-3 rounded-sm transition-colors"
        >
          SHOP NOW
        </button>
      </main>
    );
  }

  async function handleSubmit(customerInfo: CustomerInfo) {
    const orderItems = items.map(item => ({
      productId: item.product.id,
      quantity: BigInt(item.quantity),
    }));

    try {
      const orderId = await placeOrder.mutateAsync({ customerInfo, items: orderItems });
      clearCart();
      onNavigate('order-confirmation', { orderId: orderId.toString() });
    } catch (err) {
      console.error('Order placement failed:', err);
    }
  }

  return (
    <main className="min-h-screen">
      {/* Header */}
      <div className="bg-secondary border-b border-border py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <button
            onClick={() => onNavigate('products')}
            className="flex items-center gap-2 text-muted-foreground hover:text-brand font-heading text-xs tracking-widest mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            BACK TO PRODUCTS
          </button>
          <h1 className="font-heading text-5xl sm:text-6xl font-black text-foreground">
            CHECK<span className="text-brand">OUT</span>
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {placeOrder.isError && (
          <div className="mb-6 bg-destructive/10 border border-destructive/30 rounded-sm p-4">
            <p className="text-destructive font-heading text-sm tracking-widest">
              ORDER FAILED — Please try again or contact support.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="order-2 lg:order-1">
            <CheckoutForm
              onSubmit={handleSubmit}
              isLoading={placeOrder.isPending}
            />
          </div>
          <div className="order-1 lg:order-2">
            <OrderSummary />
          </div>
        </div>
      </div>
    </main>
  );
}
