import { CheckCircle, ArrowRight, Package } from 'lucide-react';

interface OrderConfirmationProps {
  orderId: string;
  onNavigate: (page: string) => void;
}

export default function OrderConfirmation({ orderId, onNavigate }: OrderConfirmationProps) {
  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-16">
      <div className="max-w-lg w-full text-center">
        {/* Success Icon */}
        <div className="w-20 h-20 rounded-full bg-brand/10 border-2 border-brand flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-brand" />
        </div>

        <h1 className="font-heading text-5xl font-black text-foreground mb-2">
          ORDER <span className="text-brand">CONFIRMED!</span>
        </h1>
        <p className="font-body text-muted-foreground mb-8">
          Thank you for shopping with Jaihind Sports. Your order has been placed successfully.
        </p>

        {/* Order ID Card */}
        <div className="bg-card border border-brand/30 rounded-sm p-6 mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Package className="w-5 h-5 text-brand" />
            <span className="font-heading text-xs tracking-widest text-muted-foreground">ORDER ID</span>
          </div>
          <p className="font-heading text-3xl font-black text-brand">#{orderId}</p>
          <p className="font-body text-xs text-muted-foreground mt-2">
            Keep this ID for tracking your order
          </p>
        </div>

        <div className="bg-secondary border border-border rounded-sm p-4 mb-8 text-left">
          <p className="font-heading text-xs tracking-widest text-muted-foreground mb-2">WHAT'S NEXT?</p>
          <ul className="space-y-2">
            {[
              'You will receive a confirmation email shortly',
              'Your order will be processed within 24 hours',
              'Estimated delivery: 3-5 business days',
            ].map(step => (
              <li key={step} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand mt-1.5 flex-shrink-0" />
                <span className="font-body text-sm text-muted-foreground">{step}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => onNavigate('products')}
            className="flex items-center justify-center gap-2 bg-brand hover:bg-brand-dark text-background font-heading text-sm tracking-widest px-8 py-4 rounded-sm transition-colors shadow-brand"
          >
            CONTINUE SHOPPING
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center justify-center gap-2 border border-border hover:border-brand text-foreground hover:text-brand font-heading text-sm tracking-widest px-8 py-4 rounded-sm transition-colors"
          >
            GO HOME
          </button>
        </div>
      </div>
    </main>
  );
}
