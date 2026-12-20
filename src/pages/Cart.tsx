import { Link } from "react-router-dom";
import { Minus, Plus, X, ArrowRight, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { motion, AnimatePresence } from "framer-motion";

const Cart = () => {
  const { items, removeFromCart, updateQuantity, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <div className="pt-20 lg:pt-24 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag size={48} className="text-muted-foreground mx-auto mb-4" />
          <h2 className="font-display text-3xl font-bold text-foreground mb-3">Your Cart is Empty</h2>
          <p className="text-muted-foreground mb-8">Discover our curated collection.</p>
          <Link
            to="/shop"
            className="bg-gradient-gold text-primary-foreground px-8 py-4 rounded text-sm font-bold uppercase tracking-widest hover:opacity-90 transition-opacity inline-flex items-center gap-2"
          >
            Start Shopping <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    );
  }

  const shipping = totalPrice >= 200 ? 0 : 15;

  return (
    <div className="pt-20 lg:pt-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="font-display text-4xl font-bold text-foreground mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Items */}
          <div className="lg:col-span-2 space-y-6">
            <AnimatePresence>
              {items.map((item) => (
                <motion.div
                  key={`${item.product.id}-${item.size}`}
                  layout
                  exit={{ opacity: 0, x: -50 }}
                  className="flex gap-6 bg-card border border-border rounded-lg p-4"
                >
                  <Link to={`/product/${item.product.id}`} className="w-24 h-32 flex-shrink-0 rounded overflow-hidden bg-secondary">
                    <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <div>
                        <Link to={`/product/${item.product.id}`} className="text-sm font-semibold text-foreground hover:text-primary transition-colors">
                          {item.product.name}
                        </Link>
                        <p className="text-xs text-muted-foreground mt-1">Size: {item.size}</p>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remove ${item.product.name} (${item.size}) from cart`}
                        onClick={() => removeFromCart(item.product.id, item.size)}
                        className="text-muted-foreground hover:text-destructive transition-colors"
                      >
                        <X size={16} />
                      </button>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center border border-border rounded">
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${item.product.name}`}
                          onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center text-foreground hover:text-primary transition-colors"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="w-8 h-8 flex items-center justify-center text-xs font-semibold text-foreground border-x border-border">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${item.product.name}`}
                          onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center text-foreground hover:text-primary transition-colors"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <span className="text-sm font-bold text-foreground">${item.product.price * item.quantity}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Summary */}
          <div className="bg-card border border-border rounded-lg p-6 h-fit sticky top-28">
            <h3 className="text-lg font-bold text-foreground mb-6">Order Summary</h3>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="text-foreground">${totalPrice}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Shipping</span>
                <span className="text-foreground">{shipping === 0 ? "Free" : `$${shipping}`}</span>
              </div>
              {shipping > 0 && (
                <p className="text-xs text-primary">Free shipping on orders of $200 or more</p>
              )}
              <div className="line-gold" />
              <div className="flex justify-between">
                <span className="font-bold text-foreground">Total</span>
                <span className="font-bold text-foreground text-lg">${totalPrice + shipping}</span>
              </div>
            </div>
            <Link
              to="/checkout"
              className="block w-full bg-gradient-gold text-primary-foreground py-4 rounded text-sm font-bold uppercase tracking-widest text-center hover:opacity-90 transition-opacity"
            >
              Proceed to Checkout
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
