import { useState } from 'react';
import { Loader2, SlidersHorizontal } from 'lucide-react';
import { useGetAllProducts } from '../hooks/useQueries';
import ProductCard from '../components/ProductCard';
import CategoryFilter from '../components/CategoryFilter';
import type { Product, Category } from '../backend';
import { Toaster } from '@/components/ui/sonner';
import { toast } from 'sonner';

interface ProductsProps {
  onAddToCart: (product: Product) => void;
}

export default function Products({ onAddToCart }: ProductsProps) {
  const [activeCategory, setActiveCategory] = useState('all');
  const { data: products, isLoading, error } = useGetAllProducts();

  const filteredProducts = products?.filter(product => {
    if (activeCategory === 'all') return true;
    return (product.category as unknown as string) === activeCategory;
  }) ?? [];

  function handleAddToCart(product: Product) {
    onAddToCart(product);
    toast.success(`${product.name} added to cart!`, {
      style: { background: 'oklch(0.16 0 0)', color: 'oklch(0.97 0 0)', border: '1px solid oklch(0.72 0.19 55)' },
    });
  }

  return (
    <main className="min-h-screen">
      {/* Page Header */}
      <div className="bg-secondary border-b border-border py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <p className="font-heading text-xs tracking-widest text-brand mb-2">JAIHIND SPORTS</p>
          <h1 className="font-heading text-5xl sm:text-6xl font-black text-foreground">
            ALL <span className="text-brand">PRODUCTS</span>
          </h1>
          <p className="font-body text-muted-foreground mt-2">
            {products ? `${filteredProducts.length} products found` : 'Loading...'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <div className="flex items-center gap-3 mb-8 flex-wrap">
          <div className="flex items-center gap-2 text-muted-foreground mr-2">
            <SlidersHorizontal className="w-4 h-4" />
            <span className="font-heading text-xs tracking-widest">FILTER:</span>
          </div>
          <CategoryFilter
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />
        </div>

        {/* Loading */}
        {isLoading && (
          <div className="flex items-center justify-center py-32">
            <Loader2 className="w-8 h-8 text-brand animate-spin" />
            <span className="ml-3 font-heading tracking-widest text-muted-foreground">LOADING PRODUCTS...</span>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="text-center py-32">
            <p className="text-destructive font-heading text-xl tracking-widest">FAILED TO LOAD PRODUCTS</p>
            <p className="text-muted-foreground font-body text-sm mt-2">Please try refreshing the page.</p>
          </div>
        )}

        {/* Products Grid */}
        {!isLoading && !error && filteredProducts.length === 0 && (
          <div className="text-center py-32">
            <p className="font-heading text-xl tracking-widest text-muted-foreground">NO PRODUCTS FOUND</p>
            <button
              onClick={() => setActiveCategory('all')}
              className="mt-4 text-brand hover:text-brand-light font-heading text-sm tracking-widest transition-colors"
            >
              CLEAR FILTERS
            </button>
          </div>
        )}

        {!isLoading && !error && filteredProducts.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <ProductCard
                key={product.id.toString()}
                product={product}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        )}
      </div>
      <Toaster />
    </main>
  );
}
