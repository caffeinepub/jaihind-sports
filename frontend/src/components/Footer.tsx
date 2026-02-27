import { Zap, Mail, Phone } from 'lucide-react';
import { SiInstagram, SiFacebook, SiX } from 'react-icons/si';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();
  const appId = encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'jaihind-sports');

  return (
    <footer className="bg-secondary border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-brand rounded-sm flex items-center justify-center">
                <Zap className="w-5 h-5 text-background" fill="currentColor" />
              </div>
              <span className="font-heading text-xl font-black tracking-widest text-foreground">
                JAIHIND <span className="text-brand">SPORTS</span>
              </span>
            </div>
            <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4">
              Empowering athletes with premium sportswear. Built for performance, designed for champions.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="w-8 h-8 rounded-sm bg-card border border-border hover:border-brand hover:text-brand flex items-center justify-center text-muted-foreground transition-colors"
                aria-label="Instagram"
              >
                <SiInstagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-sm bg-card border border-border hover:border-brand hover:text-brand flex items-center justify-center text-muted-foreground transition-colors"
                aria-label="Facebook"
              >
                <SiFacebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-sm bg-card border border-border hover:border-brand hover:text-brand flex items-center justify-center text-muted-foreground transition-colors"
                aria-label="X (Twitter)"
              >
                <SiX className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-sm tracking-widest text-foreground mb-4">QUICK LINKS</h4>
            <ul className="space-y-2">
              {[
                { label: 'Home', page: 'home' },
                { label: 'Products', page: 'products' },
                { label: 'About Us', page: 'about' },
              ].map(link => (
                <li key={link.page}>
                  <button
                    onClick={() => onNavigate(link.page)}
                    className="font-body text-sm text-muted-foreground hover:text-brand transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-sm tracking-widest text-foreground mb-4">CONTACT US</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-muted-foreground">
                <Mail className="w-4 h-4 text-brand flex-shrink-0" />
                <span className="font-body text-sm">jaihindsports01@gmail.com</span>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Phone className="w-4 h-4 text-brand flex-shrink-0" />
                <span className="font-body text-sm">+91 79044 55924</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-xs text-muted-foreground">
            © {year} Jaihind Sports. All rights reserved.
          </p>
          <p className="font-body text-xs text-muted-foreground flex items-center gap-1">
            Built with{' '}
            <span className="text-brand">♥</span>{' '}
            using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand hover:text-brand-light transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
