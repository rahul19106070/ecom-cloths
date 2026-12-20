import { useState, FormEvent } from "react";
import { useCart } from "@/context/CartContext";
import { Link } from "react-router-dom";
import { ArrowLeft, Lock, CheckCircle2 } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { toast } from "sonner";

interface OrderReceipt {
  id: string;
  email: string;
  name: string;
  address: string;
  total: number;
  itemCount: number;
}

const Checkout = () => {
  const { items, totalPrice, totalItems, clearCart } = useCart();
  const shipping = totalPrice >= 200 ? 0 : 15;
  const orderTotal = totalPrice + shipping;

  const [form, setForm] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    apartment: "",
    city: "",
    state: "",
    zip: "",
    cardNumber: "",
    expiry: "",
    cvc: "",
  });
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  const updateField = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      toast.error("Please enter a valid email address");
      return;
    }
    if (!form.firstName.trim() || !form.lastName.trim() || !form.address.trim() || !form.city.trim() || !form.state.trim() || !form.zip.trim()) {
      toast.error("Please fill in all required shipping fields");
      return;
    }
    const digits = form.cardNumber.replace(/\D/g, "");
    if (digits.length < 12) {
      toast.error("Please enter a valid demo card number (at least 12 digits)");
      return;
    }
    if (!/^\d{2}\s*\/\s*\d{2}$/.test(form.expiry.trim())) {
      toast.error("Please enter expiry date in MM / YY format");
      return;
    }
    if (!/^\d{3,4}$/.test(form.cvc.trim())) {
      toast.error("Please enter a valid 3 or 4 digit CVC");
      return;
    }

    const orderId = `MN-${Math.floor(100000 + Math.random() * 900000)}`;
    setReceipt({
      id: orderId,
      email: form.email.trim(),
      name: `${form.firstName.trim()} ${form.lastName.trim()}`,
      address: `${form.address.trim()}${form.apartment.trim() ? `, ${form.apartment.trim()}` : ""}, ${form.city.trim()}, ${form.state.trim()} ${form.zip.trim()}`,
      total: orderTotal,
      itemCount: totalItems,
    });
    clearCart();
    toast.success(`Demo order ${orderId} placed!`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (receipt) {
    return (
      <div className="pt-20 lg:pt-24 min-h-screen flex items-center justify-center">
        <div className="max-w-lg w-full mx-4 bg-card border border-border rounded-lg p-8 text-center">
          <CheckCircle2 size={56} className="text-primary mx-auto mb-4" />
          <p className="text-primary text-xs font-semibold uppercase tracking-[0.3em] mb-2">Demo Order Confirmed</p>
          <h1 className="font-display text-3xl font-bold text-foreground mb-2">Thank you, {receipt.name}!</h1>
          <p className="text-sm text-muted-foreground mb-6">
            Order <span className="text-foreground font-semibold">{receipt.id}</span> has been recorded locally. No payment was charged.
          </p>
          <div className="bg-secondary rounded-lg p-4 text-left text-sm space-y-2 mb-8">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Items</span>
              <span className="text-foreground">{receipt.itemCount}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total</span>
              <span className="text-foreground font-semibold">${receipt.total}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground flex-shrink-0">Confirmation</span>
              <span className="text-foreground truncate">{receipt.email}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground flex-shrink-0">Ship to</span>
              <span className="text-foreground text-right">{receipt.address}</span>
            </div>
          </div>
          <Link
            to="/shop"
            className="inline-block bg-gradient-gold text-primary-foreground px-8 py-4 rounded text-sm font-bold uppercase tracking-widest hover:opacity-90 transition-opacity"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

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

  const inputClass =
    "w-full bg-secondary text-foreground px-4 py-3 rounded text-sm focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground";

  return (
    <div className="pt-20 lg:pt-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link to="/cart" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8">
          <ArrowLeft size={14} /> Back to Cart
        </Link>

        <h1 className="font-display text-4xl font-bold text-foreground mb-8">Checkout</h1>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-12" noValidate>
          {/* Form */}
          <ScrollReveal>
            <div className="space-y-8">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground mb-4">Contact Information</h3>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  placeholder="Email address"
                  aria-label="Email address"
                  className={inputClass}
                />
              </div>

              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground mb-4">Shipping Address</h3>
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      required
                      value={form.firstName}
                      onChange={(e) => updateField("firstName", e.target.value)}
                      placeholder="First name"
                      aria-label="First name"
                      className={inputClass}
                    />
                    <input
                      required
                      value={form.lastName}
                      onChange={(e) => updateField("lastName", e.target.value)}
                      placeholder="Last name"
                      aria-label="Last name"
                      className={inputClass}
                    />
                  </div>
                  <input
                    required
                    value={form.address}
                    onChange={(e) => updateField("address", e.target.value)}
                    placeholder="Address"
                    aria-label="Street address"
                    className={inputClass}
                  />
                  <input
                    value={form.apartment}
                    onChange={(e) => updateField("apartment", e.target.value)}
                    placeholder="Apartment, suite, etc. (optional)"
                    aria-label="Apartment, suite, etc."
                    className={inputClass}
                  />
                  <div className="grid grid-cols-3 gap-3">
                    <input
                      required
                      value={form.city}
                      onChange={(e) => updateField("city", e.target.value)}
                      placeholder="City"
                      aria-label="City"
                      className={inputClass}
                    />
                    <input
                      required
                      value={form.state}
                      onChange={(e) => updateField("state", e.target.value)}
                      placeholder="State"
                      aria-label="State"
                      className={inputClass}
                    />
                    <input
                      required
                      value={form.zip}
                      onChange={(e) => updateField("zip", e.target.value)}
                      placeholder="ZIP"
                      aria-label="ZIP code"
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground mb-4">Payment (Demo)</h3>
                <div className="space-y-3">
                  <input
                    required
                    inputMode="numeric"
                    value={form.cardNumber}
                    onChange={(e) => updateField("cardNumber", e.target.value)}
                    placeholder="Card number (e.g., 4242 4242 4242 4242)"
                    aria-label="Card number"
                    className={inputClass}
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      required
                      value={form.expiry}
                      onChange={(e) => updateField("expiry", e.target.value)}
                      placeholder="MM / YY"
                      aria-label="Card expiration date"
                      className={inputClass}
                    />
                    <input
                      required
                      inputMode="numeric"
                      value={form.cvc}
                      onChange={(e) => updateField("cvc", e.target.value)}
                      placeholder="CVC"
                      aria-label="Card security code"
                      className={inputClass}
                    />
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
                {shipping > 0 && (
                  <p className="text-xs text-primary">Free shipping on orders of $200 or more</p>
                )}
                <div className="line-gold my-3" />
                <div className="flex justify-between">
                  <span className="font-bold text-foreground">Total</span>
                  <span className="font-bold text-foreground text-xl">${orderTotal}</span>
                </div>
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-gold text-primary-foreground py-4 rounded text-sm font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
              >
                <Lock size={14} /> Place Order
              </button>
              <p className="text-xs text-muted-foreground text-center mt-4">This is a demo checkout — no payment will be processed.</p>
            </div>
          </ScrollReveal>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
