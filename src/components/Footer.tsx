import { useState, FormEvent } from "react";
import { Link } from "react-router-dom";
import { Instagram, Twitter, Facebook, Youtube, Mail } from "lucide-react";
import { toast } from "sonner";

const shopLinks = [
  { label: "New Arrivals", to: "/shop?category=new-arrivals" },
  { label: "Men", to: "/shop?category=men" },
  { label: "Women", to: "/shop?category=women" },
  { label: "Streetwear", to: "/shop?category=streetwear" },
  { label: "Sale", to: "/shop?category=sale" },
];

const socials = [
  { Icon: Instagram, label: "Instagram" },
  { Icon: Twitter, label: "Twitter" },
  { Icon: Facebook, label: "Facebook" },
  { Icon: Youtube, label: "YouTube" },
];

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      toast.error("Please enter a valid email address");
      return;
    }
    toast.success("Subscribed! Thanks for joining Maison Noir (demo).");
    setEmail("");
  };

  const handleDemoLink = (label: string) => {
    toast.info(`${label} page is not included in this demo.`);
  };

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
              {socials.map(({ Icon, label }) => (
                <button
                  key={label}
                  type="button"
                  aria-label={label}
                  onClick={() => handleDemoLink(label)}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <Icon size={18} />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-foreground mb-4">Shop</h4>
            <div className="flex flex-col gap-3">
              {shopLinks.map((item) => (
                <Link key={item.label} to={item.to} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-foreground mb-4">Company</h4>
            <div className="flex flex-col gap-3">
              {["About", "Project Info", "Contact", "FAQ", "Help"].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => handleDemoLink(item)}
                  className="text-left text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-foreground mb-4">Newsletter</h4>
            <p className="text-sm text-muted-foreground mb-4">Subscribe for project updates and sale alerts.</p>
            <form onSubmit={handleSubscribe} className="flex">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                aria-label="Email address for newsletter"
                className="flex-1 bg-background text-foreground px-4 py-2.5 text-sm rounded-l focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground"
              />
              <button
                type="submit"
                aria-label="Subscribe to newsletter"
                className="bg-primary text-primary-foreground px-4 py-2.5 rounded-r text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                <Mail size={16} />
              </button>
            </form>
          </div>
        </div>

        <div className="line-gold mt-12 mb-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">© 2026 Maison Noir College Project.</p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => handleDemoLink(item)}
                className="text-xs text-muted-foreground hover:text-primary transition-colors"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
