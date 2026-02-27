import { ShoppingCart } from 'lucide-react';
import type { Product, Category } from '../backend';
import { Badge } from '@/components/ui/badge';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

function getCategoryLabel(category: Category): string {
  const labels: Record<string, string> = {
    jerseys: 'Jersey',
    shoes: 'Shoes',
    trackSuits: 'Track Suit',
    accessories: 'Accessories',
  };
  return labels[category as unknown as string] ?? String(category);
}

function getCategoryImage(category: Category): string {
  const cat = category as unknown as string;
  if (cat === 'jerseys') return '/assets/generated/product-jersey.dim_400x400.png';
  if (cat === 'shoes') return '/assets/generated/product-shoes.dim_400x400.png';
  if (cat === 'trackSuits') return '/assets/generated/product-tracksuit.dim_400x400.png';
  return '/assets/generated/product-accessories.dim_400x400.png';
}

function formatPrice(paise: bigint): string {
  return `₹${(Number(paise) / 100).toFixed(0)}`;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const imageUrl = product.imageUrl && product.imageUrl.startsWith('http')
    ? getCategoryImage(product.category)
    : getCategoryImage(product.category);

  return (
    <div className="group bg-card border border-border rounded-sm overflow-hidden hover:border-brand transition-all duration-300 hover:shadow-brand flex flex-col">
      {/* Image */}
      <div className="relative overflow-hidden bg-secondary aspect-square">
        <img
          src={imageUrl}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3">
          <Badge className="bg-brand text-background font-heading text-xs tracking-widest border-0 rounded-sm px-2 py-0.5">
            {getCategoryLabel(product.category)}
          </Badge>
        </div>
        {Number(product.stockCount) < 10 && Number(product.stockCount) > 0 && (
          <div className="absolute top-3 right-3">
            <Badge variant="destructive" className="font-heading text-xs tracking-widest rounded-sm px-2 py-0.5">
              LOW STOCK
            </Badge>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-heading text-base tracking-wide text-foreground mb-1 line-clamp-1">
          {product.name}
        </h3>
        <p className="font-body text-xs text-muted-foreground mb-3 line-clamp-2 flex-1">
          {product.description}
        </p>
        <div className="flex items-center justify-between mt-auto">
          <span className="font-heading text-xl font-black text-brand">
            {formatPrice(product.price)}
          </span>
          <button
            onClick={() => onAddToCart(product)}
            disabled={Number(product.stockCount) === 0}
            className="flex items-center gap-1.5 bg-brand hover:bg-brand-dark disabled:opacity-40 disabled:cursor-not-allowed text-background font-heading text-xs tracking-widest px-3 py-2 rounded-sm transition-colors"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            {Number(product.stockCount) === 0 ? 'OUT OF STOCK' : 'ADD TO CART'}
          </button>
        </div>
      </div>
    </div>
  );
}
