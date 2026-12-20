import { Link } from "react-router-dom";
import { ArrowRight, Heart } from "lucide-react";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import ProductCard from "@/components/ProductCard";

const Wishlist = () => {
  const { wishlist } = useCart();
  const wishedProducts = products.filter((p) => wishlist.includes(p.id));

  if (wishedProducts.length === 0) {
    return (
      <div className="pt-20 lg:pt-24 min-h-screen flex items-center justify-center">
        <div className="text-center px-4">
          <Heart size={48} className="text-muted-foreground mx-auto mb-4" />
          <h2 className="font-display text-3xl font-bold text-foreground mb-3">Your Wishlist is Empty</h2>
          <p className="text-muted-foreground mb-8">Save your favorite pieces to revisit them later.</p>
          <Link
            to="/shop"
            className="bg-gradient-gold text-primary-foreground px-8 py-4 rounded text-sm font-bold uppercase tracking-widest hover:opacity-90 transition-opacity inline-flex items-center gap-2"
          >
            Explore Collection <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 lg:pt-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <p className="text-primary text-sm font-semibold uppercase tracking-[0.3em] mb-2">Saved Items</p>
        <h1 className="font-display text-4xl font-bold text-foreground mb-2">Wishlist</h1>
        <p className="text-sm text-muted-foreground mb-8">{wishedProducts.length} saved item{wishedProducts.length === 1 ? "" : "s"}</p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {wishedProducts.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;
