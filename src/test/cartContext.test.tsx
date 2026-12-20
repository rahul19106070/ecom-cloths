import { describe, it, expect, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { ReactNode } from "react";
import { CartProvider, useCart } from "@/context/CartContext";
import { products } from "@/data/products";

const wrapper = ({ children }: { children: ReactNode }) => <CartProvider>{children}</CartProvider>;

describe("CartContext", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("recovers safely from corrupted localStorage", () => {
    localStorage.setItem("cart", "{not-valid-json");
    localStorage.setItem("wishlist", "[invalid");
    const { result } = renderHook(() => useCart(), { wrapper });
    expect(result.current.items).toEqual([]);
    expect(result.current.wishlist).toEqual([]);
  });

  it("adds, updates, removes, and clears cart items", () => {
    const { result } = renderHook(() => useCart(), { wrapper });
    const jacket = products[0];

    act(() => result.current.addToCart(jacket, "M", 2));
    expect(result.current.totalItems).toBe(2);
    expect(result.current.totalPrice).toBe(jacket.price * 2);

    act(() => result.current.updateQuantity(jacket.id, "M", 1));
    expect(result.current.totalItems).toBe(1);

    act(() => result.current.updateQuantity(jacket.id, "M", 0));
    expect(result.current.items).toEqual([]);

    act(() => {
      result.current.addToCart(jacket, "L", 1);
      result.current.clearCart();
    });
    expect(result.current.items).toEqual([]);
  });

  it("toggles wishlist items", () => {
    const { result } = renderHook(() => useCart(), { wrapper });
    act(() => result.current.toggleWishlist("1"));
    expect(result.current.wishlist).toContain("1");
    act(() => result.current.toggleWishlist("1"));
    expect(result.current.wishlist).not.toContain("1");
  });
});
