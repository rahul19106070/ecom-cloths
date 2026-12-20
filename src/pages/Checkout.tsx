import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { Link } from "react-router-dom";
import { ArrowLeft, Lock } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const Checkout = () => {
  const { items, totalPrice } = useCart();
  const shipping = totalPrice >= 200 ? 0 : 15;

  if (items.length === 0) {
    return (
      <div className="pt-20 lg:pt-24 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Your cart is empty.</p>
          <Link to="/shop" className="text-primary text-sm font-semibold uppercase tracking-widest hover:opacity-80">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 lg:pt-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link to="/cart" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8">
          <ArrowLeft size={14} /> Back to Cart
        </Link>

        <h1 className="font-display text-4xl font-bold text-foreground mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form */}
          <ScrollReveal>
            <div className="space-y-8">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground mb-4">Contact Information</h3>
                <input
                  type="email"
                  placeholder="Email address"
                  className="w-full bg-secondary text-foreground px-4 py-3 rounded text-sm focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground"
                />
              </div>

              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground mb-4">Shipping Address</h3>
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <input placeholder="First name" className="bg-secondary text-foreground px-4 py-3 rounded text-sm focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground" />
                    <input placeholder="Last name" className="bg-secondary text-foreground px-4 py-3 rounded text-sm focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground" />
                  </div>
                  <input placeholder="Address" className="w-full bg-secondary text-foreground px-4 py-3 rounded text-sm focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground" />
                  <input placeholder="Apartment, suite, etc. (optional)" className="w-full bg-secondary text-foreground px-4 py-3 rounded text-sm focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground" />
                  <div className="grid grid-cols-3 gap-3">
                    <input placeholder="City" className="bg-secondary text-foreground px-4 py-3 rounded text-sm focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground" />
                    <input placeholder="State" className="bg-secondary text-foreground px-4 py-3 rounded text-sm focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground" />
                    <input placeholder="ZIP" className="bg-secondary text-foreground px-4 py-3 rounded text-sm focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground" />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground mb-4">Payment</h3>
                <div className="space-y-3">
                  <input placeholder="Card number" className="w-full bg-secondary text-foreground px-4 py-3 rounded text-sm focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground" />
                  <div className="grid grid-cols-2 gap-3">
                    <input placeholder="MM / YY" className="bg-secondary text-foreground px-4 py-3 rounded text-sm focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground" />
                    <input placeholder="CVC" className="bg-secondary text-foreground px-4 py-3 rounded text-sm focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground" />
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Order summary */}
          <ScrollReveal delay={0.2}>
            <div className="bg-card border border-border rounded-lg p-6 sticky top-28">
              <h3 className="text-lg font-bold text-foreground mb-6">Order Summary</h3>
              <div className="space-y-4 mb-6">
                {items.map((item) => (
                  <div key={`${item.product.id}-${item.size}`} className="flex gap-4">
                    <div className="w-16 h-20 rounded overflow-hidden bg-secondary flex-shrink-0">
                      <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{item.product.name}</p>
                      <p className="text-xs text-muted-foreground">Size: {item.size} · Qty: {item.quantity}</p>
                    </div>
                    <p className="text-sm font-semibold text-foreground">${item.product.price * item.quantity}</p>
                  </div>
                ))}
              </div>
              <div className="line-gold mb-4" />
              <div className="space-y-2 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="text-foreground">${totalPrice}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="text-foreground">{shipping === 0 ? "Free" : `$${shipping}`}</span>
                </div>
                <div className="line-gold my-3" />
                <div className="flex justify-between">
                  <span className="font-bold text-foreground">Total</span>
                  <span className="font-bold text-foreground text-xl">${totalPrice + shipping}</span>
                </div>
              </div>
              <button className="w-full bg-gradient-gold text-primary-foreground py-4 rounded text-sm font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
                <Lock size={14} /> Place Order
              </button>
              <p className="text-xs text-muted-foreground text-center mt-4">This is a demo checkout — no payment will be processed.</p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
