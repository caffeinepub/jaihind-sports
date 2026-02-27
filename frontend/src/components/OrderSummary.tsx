import { useCart } from '../contexts/CartContext';
import { Separator } from '@/components/ui/separator';

function formatPrice(paise: number): string {
  return `₹${(paise / 100).toFixed(2)}`;
}

export default function OrderSummary() {
  const { items, getTotalPrice } = useCart();
  const total = getTotalPrice();
  const shipping = total >= 99900 ? 0 : 9900; // Free shipping over ₹999

  return (
    <div className="bg-card border border-border rounded-sm p-6">
      <h3 className="font-heading text-xl tracking-widest text-foreground mb-6">ORDER SUMMARY</h3>

      <div className="space-y-4 mb-6">
        {items.map(item => (
          <div key={item.product.id.toString()} className="flex items-start gap-3">
            <div className="w-14 h-14 rounded-sm overflow-hidden bg-secondary flex-shrink-0">
              <img
                src={getCategoryImage(item.product.category)}
                alt={item.product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-heading text-sm tracking-wide text-foreground truncate">{item.product.name}</p>
              <p className="font-body text-xs text-muted-foreground">Qty: {item.quantity}</p>
            </div>
            <p className="font-heading text-sm text-brand font-black flex-shrink-0">
              {formatPrice(Number(item.product.price) * item.quantity)}
            </p>
          </div>
        ))}
      </div>

      <Separator className="bg-border mb-4" />

      <div className="space-y-2">
        <div className="flex justify-between">
          <span className="font-body text-sm text-muted-foreground">Subtotal</span>
          <span className="font-body text-sm text-foreground">{formatPrice(total)}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-body text-sm text-muted-foreground">Shipping</span>
          <span className="font-body text-sm text-foreground">
            {shipping === 0 ? (
              <span className="text-brand font-semibold">FREE</span>
            ) : (
              formatPrice(shipping)
            )}
          </span>
        </div>
      </div>

      <Separator className="bg-border my-4" />

      <div className="flex justify-between items-center">
        <span className="font-heading text-lg tracking-widest text-foreground">TOTAL</span>
        <span className="font-heading text-2xl font-black text-brand">{formatPrice(total + shipping)}</span>
      </div>

      {total < 99900 && (
        <p className="mt-3 font-body text-xs text-muted-foreground text-center">
          Add {formatPrice(99900 - total)} more for free shipping!
        </p>
      )}
    </div>
  );
}

function getCategoryImage(category: unknown): string {
  const cat = category as string;
  if (cat === 'jerseys') return '/assets/generated/product-jersey.dim_400x400.png';
  if (cat === 'shoes') return '/assets/generated/product-shoes.dim_400x400.png';
  if (cat === 'trackSuits') return '/assets/generated/product-tracksuit.dim_400x400.png';
  return '/assets/generated/product-accessories.dim_400x400.png';
}
