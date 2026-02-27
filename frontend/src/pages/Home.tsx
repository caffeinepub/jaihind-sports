import Hero from '../components/Hero';
import FeaturedProducts from '../components/FeaturedProducts';
import type { Product } from '../backend';
import { Zap, Users, Award, ShoppingBag } from 'lucide-react';

interface HomeProps {
  onNavigate: (page: string) => void;
  onAddToCart: (product: Product) => void;
}

export default function Home({ onNavigate, onAddToCart }: HomeProps) {
  return (
    <main>
      <Hero onShopNow={() => onNavigate('products')} />

      {/* Stats Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: ShoppingBag, value: '500+', label: 'PRODUCTS' },
            { icon: Users, value: '10K+', label: 'ATHLETES' },
            { icon: Award, value: '15+', label: 'YEARS' },
            { icon: Zap, value: '4.9★', label: 'RATING' },
          ].map(({ icon: Icon, value, label }) => (
            <div key={label} className="bg-card border border-border rounded-sm p-6 text-center hover:border-brand transition-colors">
              <Icon className="w-6 h-6 text-brand mx-auto mb-2" />
              <p className="font-heading text-3xl font-black text-foreground">{value}</p>
              <p className="font-heading text-xs tracking-widest text-muted-foreground mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <FeaturedProducts
        onAddToCart={onAddToCart}
        onViewAll={() => onNavigate('products')}
      />

      {/* CTA Banner */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto bg-brand rounded-sm p-10 sm:p-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-background -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-background translate-x-1/3 translate-y-1/3" />
          </div>
          <div className="relative z-10">
            <h2 className="font-heading text-4xl sm:text-5xl font-black text-background mb-4">
              GEAR UP FOR GREATNESS
            </h2>
            <p className="font-body text-background/80 mb-8 max-w-md mx-auto">
              Explore our full collection of premium sportswear designed for peak performance.
            </p>
            <button
              onClick={() => onNavigate('products')}
              className="bg-background text-brand hover:bg-background/90 font-heading text-base tracking-widest px-10 py-4 rounded-sm transition-colors"
            >
              SHOP ALL PRODUCTS
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
