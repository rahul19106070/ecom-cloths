import { Link } from "react-router-dom";
import { Instagram, Twitter, Facebook, Youtube, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-secondary border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <h3 className="font-display text-2xl font-bold text-gradient-gold mb-4">MAISON NOIR</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              A simple e-commerce interface built for a college mini project in web development.
            </p>
            <div className="flex gap-4 mt-6">
              {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-foreground mb-4">Shop</h4>
            <div className="flex flex-col gap-3">
              {["New Arrivals", "Men", "Women", "Streetwear", "Sale"].map((item) => (
                <Link key={item} to="/shop" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  {item}
                </Link>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-foreground mb-4">Company</h4>
            <div className="flex flex-col gap-3">
              {["About", "Project Info", "Contact", "FAQ", "Help"].map((item) => (
                <a key={item} href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-foreground mb-4">Newsletter</h4>
            <p className="text-sm text-muted-foreground mb-4">Subscribe for project updates and sale alerts.</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-background text-foreground px-4 py-2.5 text-sm rounded-l focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground"
              />
              <button className="bg-primary text-primary-foreground px-4 py-2.5 rounded-r text-sm font-semibold hover:opacity-90 transition-opacity">
                <Mail size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="line-gold mt-12 mb-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">© 2026 Maison Noir College Project.</p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
              <a key={item} href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
