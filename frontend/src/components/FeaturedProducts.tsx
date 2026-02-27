import { ArrowRight, Loader2 } from 'lucide-react';
import { useGetAllProducts } from '../hooks/useQueries';
import ProductCard from './ProductCard';
import type { Product } from '../backend';

interface FeaturedProductsProps {
  onAddToCart: (product: Product) => void;
  onViewAll: () => void;
}

export default function FeaturedProducts({ onAddToCart, onViewAll }: FeaturedProductsProps) {
  const { data: products, isLoading, error } = useGetAllProducts();

  const featured = products?.slice(0, 4) ?? [];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex items-end justify-between mb-10">
        <div>
          <p className="font-heading text-xs tracking-widest text-brand mb-2">HANDPICKED FOR YOU</p>
          <h2 className="font-heading text-4xl sm:text-5xl font-black text-foreground">
            FEATURED <span className="text-brand">PRODUCTS</span>
          </h2>
        </div>
        <button
          onClick={onViewAll}
          className="hidden sm:flex items-center gap-2 text-brand hover:text-brand-light font-heading text-sm tracking-widest transition-colors group"
        >
          VIEW ALL
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {isLoading && (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 text-brand animate-spin" />
          <span className="ml-3 font-heading tracking-widest text-muted-foreground">LOADING PRODUCTS...</span>
        </div>
      )}

      {error && (
        <div className="text-center py-20">
          <p className="text-destructive font-heading tracking-widest">FAILED TO LOAD PRODUCTS</p>
        </div>
      )}

      {!isLoading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map(product => (
            <ProductCard
              key={product.id.toString()}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}

      <div className="mt-8 text-center sm:hidden">
        <button
          onClick={onViewAll}
          className="inline-flex items-center gap-2 bg-brand hover:bg-brand-dark text-background font-heading text-sm tracking-widest px-6 py-3 rounded-sm transition-colors"
        >
          VIEW ALL PRODUCTS
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
