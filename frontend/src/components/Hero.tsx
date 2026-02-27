import { ArrowRight, Shield, Truck, Star } from 'lucide-react';

interface HeroProps {
  onShopNow: () => void;
}

export default function Hero({ onShopNow }: HeroProps) {
  return (
    <section className="relative overflow-hidden">
      {/* Hero Banner */}
      <div className="relative min-h-[500px] flex items-center">
        <img
          src="/assets/generated/hero-banner.dim_1440x500.png"
          alt="Jaihind Sports Hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-brand/10 border border-brand/30 rounded-sm px-3 py-1.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-brand animate-pulse" />
              <span className="font-heading text-xs tracking-widest text-brand">NEW COLLECTION 2026</span>
            </div>

            <h1 className="font-heading text-6xl sm:text-7xl lg:text-8xl font-black leading-none mb-4">
              <span className="text-foreground">PLAY</span>
              <br />
              <span className="text-brand">HARDER.</span>
              <br />
              <span className="text-foreground">WIN</span>
              <br />
              <span className="text-brand">BIGGER.</span>
            </h1>

            <p className="font-body text-lg text-muted-foreground mb-8 max-w-md leading-relaxed">
              Premium sportswear engineered for champions. From the field to the court — gear up with Jaihind Sports.
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={onShopNow}
                className="group flex items-center gap-2 bg-brand hover:bg-brand-dark text-background font-heading text-base tracking-widest px-8 py-4 rounded-sm shadow-brand transition-all duration-200 hover:shadow-brand-lg"
              >
                SHOP NOW
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={onShopNow}
                className="flex items-center gap-2 border border-border hover:border-brand text-foreground hover:text-brand font-heading text-base tracking-widest px-8 py-4 rounded-sm transition-all duration-200"
              >
                VIEW COLLECTION
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Badges */}
      <div className="bg-secondary border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap justify-center sm:justify-between gap-6">
            {[
              { icon: Truck, text: 'FREE SHIPPING OVER ₹999' },
              { icon: Shield, text: '100% AUTHENTIC GEAR' },
              { icon: Star, text: 'PREMIUM QUALITY' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2">
                <Icon className="w-4 h-4 text-brand" />
                <span className="font-heading text-xs tracking-widest text-muted-foreground">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
