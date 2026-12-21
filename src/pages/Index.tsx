import { useState, FormEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Star, Quote } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import ScrollReveal from "@/components/ScrollReveal";
import heroBanner from "@/assets/hero-banner.jpg";
import collectionMen from "@/assets/collection-men.jpg";
import collectionWomen from "@/assets/collection-women.jpg";
import collectionStreet from "@/assets/collection-streetwear.jpg";

const collections = [
  { name: "Men", image: collectionMen, link: "/shop?category=men" },
  { name: "Women", image: collectionWomen, link: "/shop?category=women" },
  { name: "Streetwear", image: collectionStreet, link: "/shop?category=streetwear" },
];

const testimonials = [
  { name: "Riya S.", text: "The fabric quality is good and delivery was on time. I liked the fit.", rating: 5 },
  { name: "Aditya K.", text: "Simple checkout process and the jacket looked exactly like the photo.", rating: 4 },
  { name: "Neha P.", text: "I ordered sneakers and they were comfortable from the first wear.", rating: 4 },
];

const Index = () => {
  const [email, setEmail] = useState("");
  const trending = products.filter((p) => p.trending).slice(0, 4);
  const newArrivals = products.filter((p) => p.newArrival).slice(0, 4);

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

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-black pt-16 lg:pt-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[calc(100svh-4rem)] lg:min-h-[calc(100svh-5rem)] grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-4">
          {/* Model image — full head-to-toe framing without cropping at any screen size */}
          <div className="order-1 lg:order-2 lg:col-span-7 relative h-[52svh] min-h-[300px] sm:h-[58svh] lg:h-[calc(100svh-5rem)] lg:max-h-[860px] w-full flex items-center justify-center overflow-hidden">
            <img
              src={heroBanner}
              alt="Maison Noir streetwear look"
              width={1920}
              height={1080}
              className="w-full h-full object-cover object-[48%_top] lg:object-[48%_center] select-none"
            />
            <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-black to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-black to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-black to-transparent lg:hidden" />
          </div>

          {/* Copy */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="order-2 lg:order-1 lg:col-span-5 relative z-10 text-center lg:text-left pb-10 lg:pb-0"
          >
            <p className="text-primary text-xs sm:text-sm font-semibold uppercase tracking-[0.3em] mb-3 sm:mb-4">College Collection 2026</p>
            <h1 className="font-display text-4xl sm:text-5xl xl:text-6xl font-bold text-foreground leading-[1.1] mb-4 sm:mb-6">
              Simple Style, <span className="text-gradient-gold">Everyday Wear</span>
            </h1>
            <p className="text-muted-foreground text-base sm:text-lg mb-6 sm:mb-8 leading-relaxed max-w-md mx-auto lg:mx-0">
              A clean fashion website made as a college project. Browse casual and streetwear products.
            </p>
            <div className="flex flex-wrap gap-3 sm:gap-4 justify-center lg:justify-start">
              <Link
                to="/shop"
                className="bg-gradient-gold text-primary-foreground px-7 sm:px-8 py-3.5 sm:py-4 rounded text-xs sm:text-sm font-bold uppercase tracking-widest hover:opacity-90 transition-opacity flex items-center gap-2"
              >
                Shop Now <ArrowRight size={16} />
              </Link>
              <Link
                to="/shop#ai-stylist"
                className="border border-gold text-foreground px-7 sm:px-8 py-3.5 sm:py-4 rounded text-xs sm:text-sm font-bold uppercase tracking-widest hover:bg-primary/10 transition-colors"
              >
                Try AI Stylist
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Collections */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-primary text-sm font-semibold uppercase tracking-[0.3em] mb-3">Browse Categories</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">Shop by Collection</h2>
          </div>
        </ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {collections.map((col, i) => (
            <ScrollReveal key={col.name} delay={i * 0.15}>
              <Link to={col.link} className="group block relative aspect-[3/4] overflow-hidden rounded-lg">
                <img
                  src={col.image}
                  alt={col.name}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
                <div className="absolute bottom-8 left-8">
                  <h3 className="font-display text-3xl font-bold text-foreground mb-2">{col.name}</h3>
                  <span className="text-sm text-primary font-semibold uppercase tracking-widest flex items-center gap-2 group-hover:gap-3 transition-all">
                    View <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Trending */}
      <section className="bg-secondary py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex justify-between items-end mb-12">
              <div>
                <p className="text-primary text-sm font-semibold uppercase tracking-[0.3em] mb-3">Top Picks</p>
                <h2 className="font-display text-4xl font-bold text-foreground">Trending Now</h2>
              </div>
              <Link to="/shop" className="hidden md:flex items-center gap-2 text-sm text-primary font-semibold uppercase tracking-widest hover:gap-3 transition-all">
                View All <ArrowRight size={14} />
              </Link>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {trending.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="relative h-80 md:h-96 overflow-hidden bg-gradient-hero border-y border-gold">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, hsl(43 72% 55% / 0.14), transparent 55%), radial-gradient(circle at 80% 50%, hsl(43 72% 55% / 0.12), transparent 55%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(125deg, transparent 42%, hsl(43 72% 55% / 0.35) 42.3%, transparent 42.6%), linear-gradient(305deg, transparent 46%, hsl(43 72% 55% / 0.3) 46.3%, transparent 46.6%)",
          }}
        />
        <div className="relative h-full flex items-center justify-center px-4">
          <ScrollReveal className="text-center">
            <p className="text-primary text-sm font-semibold uppercase tracking-[0.3em] mb-3">Season Sale</p>
            <h2 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-4">Up to 25% Off</h2>
            <p className="text-muted-foreground text-lg mb-8">Markdowns on selected products</p>
            <Link
              to="/shop?category=sale"
              className="bg-gradient-gold text-primary-foreground px-8 py-4 rounded text-sm font-bold uppercase tracking-widest hover:opacity-90 transition-opacity inline-flex items-center gap-2"
            >
              Shop Sale <ArrowRight size={16} />
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-primary text-sm font-semibold uppercase tracking-[0.3em] mb-3">Latest Products</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">New Arrivals</h2>
          </div>
        </ScrollReveal>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-secondary py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p className="text-primary text-sm font-semibold uppercase tracking-[0.3em] mb-3">User Feedback</p>
              <h2 className="font-display text-4xl font-bold text-foreground">Client Testimonials</h2>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <ScrollReveal key={i} delay={i * 0.15}>
                <div className="bg-card border border-border rounded-lg p-8">
                  <Quote size={24} className="text-primary mb-4" />
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">"{t.text}"</p>
                  <div className="flex items-center gap-1 mb-2">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} size={14} className="fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <ScrollReveal className="text-center max-w-xl mx-auto">
          <p className="text-primary text-sm font-semibold uppercase tracking-[0.3em] mb-3">Stay Updated</p>
          <h2 className="font-display text-4xl font-bold text-foreground mb-4">Newsletter Signup</h2>
          <p className="text-muted-foreground mb-8">
            Enter your email to receive updates about new arrivals and offers.
          </p>
          <form onSubmit={handleSubscribe} className="flex max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              aria-label="Email address for newsletter"
              className="flex-1 bg-secondary text-foreground px-5 py-3.5 rounded-l text-sm focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground"
            />
            <button
              type="submit"
              className="bg-gradient-gold text-primary-foreground px-6 py-3.5 rounded-r text-sm font-bold uppercase tracking-wider hover:opacity-90 transition-opacity"
            >
              Subscribe
            </button>
          </form>
        </ScrollReveal>
      </section>
    </div>
  );
};

export default Index;
