import { describe, it, expect } from "vitest";
import { recommendProducts } from "@/lib/recommendationEngine";
import { products } from "@/data/products";

describe("recommendProducts", () => {
  it("returns the requested number of recommendations sorted by score", () => {
    const results = recommendProducts(
      products,
      { category: "men", occasion: "winter travel", style: "formal clean", budget: "premium" },
      3,
    );
    expect(results).toHaveLength(3);
    expect(results[0].score).toBeGreaterThanOrEqual(results[1].score);
    expect(results[1].score).toBeGreaterThanOrEqual(results[2].score);
    for (const item of results) {
      expect(item.score).toBeGreaterThanOrEqual(0);
      expect(item.score).toBeLessThanOrEqual(1);
    }
  });

  it("prioritizes discounted items when looking for deals", () => {
    const results = recommendProducts(
      products,
      { category: "streetwear", occasion: "everyday", style: "comfortable casual", budget: "sale value" },
      3,
    );
    expect(results.some((r) => Boolean(r.product.originalPrice))).toBe(true);
    expect(results[0].product.originalPrice).toBeDefined();
  });

  it("ranks affordable items ahead of expensive ones for affordable budget", () => {
    const results = recommendProducts(
      products,
      { category: "", occasion: "everyday", style: "", budget: "affordable" },
      2,
    );
    expect(results[0].product.price).toBeLessThanOrEqual(250);
  });
});
