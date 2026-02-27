import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  onCheckout: () => void;
}

function formatPrice(paise: number): string {
  return `₹${(paise / 100).toFixed(2)}`;
}

export default function CartDrawer({ open, onClose, onCheckout }: CartDrawerProps) {
  const { items, updateQuantity, removeItem, getTotalPrice, getItemCount } = useCart();
  const total = getTotalPrice();
  const itemCount = getItemCount();

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-md bg-card border-l border-border flex flex-col p-0"
      >
        <SheetHeader className="px-6 py-4 border-b border-border">
          <SheetTitle className="font-heading text-xl tracking-widest text-foreground flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-brand" />
            YOUR CART
            {itemCount > 0 && (
              <span className="ml-auto text-sm font-body font-normal text-muted-foreground">
                {itemCount} item{itemCount !== 1 ? 's' : ''}
              </span>
            )}
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 px-6">
            <ShoppingBag className="w-16 h-16 text-muted-foreground opacity-30" />
            <p className="font-heading text-lg tracking-widest text-muted-foreground">YOUR CART IS EMPTY</p>
            <Button
              onClick={onClose}
              className="bg-brand hover:bg-brand-dark text-background font-heading tracking-widest"
            >
              CONTINUE SHOPPING
            </Button>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1 px-6 py-4">
              <div className="space-y-4">
                {items.map(item => (
                  <div key={item.product.id.toString()} className="flex gap-3">
                    <div className="w-20 h-20 rounded-sm overflow-hidden bg-secondary flex-shrink-0">
                      <img
                        src={getCategoryImage(item.product.category)}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-heading text-sm tracking-wide text-foreground truncate">
                        {item.product.name}
                      </p>
                      <p className="text-brand font-bold text-sm mt-0.5">
                        {formatPrice(Number(item.product.price))}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="w-7 h-7 rounded-sm bg-secondary hover:bg-brand hover:text-background flex items-center justify-center transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-bold text-sm w-6 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="w-7 h-7 rounded-sm bg-secondary hover:bg-brand hover:text-background flex items-center justify-center transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => removeItem(item.product.id)}
                          className="ml-auto w-7 h-7 rounded-sm hover:bg-destructive/20 flex items-center justify-center transition-colors text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            <div className="px-6 py-4 border-t border-border space-y-4">
              <Separator className="bg-border" />
              <div className="flex items-center justify-between">
                <span className="font-heading text-lg tracking-widest text-muted-foreground">SUBTOTAL</span>
                <span className="font-heading text-xl text-brand font-black">{formatPrice(total)}</span>
              </div>
              <Button
                onClick={onCheckout}
                className="w-full bg-brand hover:bg-brand-dark text-background font-heading text-base tracking-widest py-6 rounded-sm shadow-brand"
              >
                PROCEED TO CHECKOUT
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

function getCategoryImage(category: { __kind__?: string } | string): string {
  const cat = typeof category === 'string' ? category : (category as { __kind__?: string }).__kind__ || '';
  if (cat === 'jerseys') return '/assets/generated/product-jersey.dim_400x400.png';
  if (cat === 'shoes') return '/assets/generated/product-shoes.dim_400x400.png';
  if (cat === 'trackSuits') return '/assets/generated/product-tracksuit.dim_400x400.png';
  return '/assets/generated/product-accessories.dim_400x400.png';
}
