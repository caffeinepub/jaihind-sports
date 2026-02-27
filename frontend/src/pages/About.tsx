import { Zap, Target, Heart, Users } from 'lucide-react';

interface AboutProps {
  onNavigate: (page: string) => void;
}

export default function About({ onNavigate }: AboutProps) {
  return (
    <main className="min-h-screen">
      {/* Header */}
      <div className="bg-secondary border-b border-border py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="font-heading text-xs tracking-widest text-brand mb-3">OUR STORY</p>
          <h1 className="font-heading text-5xl sm:text-7xl font-black text-foreground">
            ABOUT <span className="text-brand">US</span>
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* Mission */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="font-heading text-xs tracking-widest text-brand mb-3">WHO WE ARE</p>
            <h2 className="font-heading text-4xl font-black text-foreground mb-6">
              BORN FROM THE <span className="text-brand">SPIRIT OF SPORT</span>
            </h2>
            <p className="font-body text-muted-foreground leading-relaxed mb-4">
              Jaihind Sports was founded with a single mission: to provide Indian athletes with world-class sportswear that matches their passion and dedication. We believe every athlete deserves gear that performs as hard as they do.
            </p>
            <p className="font-body text-muted-foreground leading-relaxed">
              From grassroots cricket fields to professional basketball courts, our products are engineered for the demands of real sport — durable, breathable, and built to last.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Target, title: 'OUR MISSION', desc: 'Empower every athlete with premium gear' },
              { icon: Heart, title: 'OUR PASSION', desc: 'Sport is in our DNA — always has been' },
              { icon: Users, title: 'OUR COMMUNITY', desc: '10,000+ athletes trust Jaihind Sports' },
              { icon: Zap, title: 'OUR PROMISE', desc: 'Quality that never compromises' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-card border border-border rounded-sm p-5 hover:border-brand transition-colors">
                <Icon className="w-6 h-6 text-brand mb-3" />
                <h4 className="font-heading text-sm tracking-widest text-foreground mb-1">{title}</h4>
                <p className="font-body text-xs text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="text-center py-12 border-t border-border">
          <h2 className="font-heading text-4xl font-black text-foreground mb-4">
            READY TO <span className="text-brand">PERFORM?</span>
          </h2>
          <p className="font-body text-muted-foreground mb-8 max-w-md mx-auto">
            Browse our full collection and find the gear that matches your game.
          </p>
          <button
            onClick={() => onNavigate('products')}
            className="bg-brand hover:bg-brand-dark text-background font-heading text-base tracking-widest px-10 py-4 rounded-sm shadow-brand transition-all"
          >
            SHOP NOW
          </button>
        </section>
      </div>
    </main>
  );
}
