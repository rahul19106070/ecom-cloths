import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, ChevronDown, X } from "lucide-react";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import ScrollReveal from "@/components/ScrollReveal";
import AIStylist from "@/components/AIStylist";

const categories = [
  { value: "", label: "All" },
  { value: "men", label: "Men" },
  { value: "women", label: "Women" },
  { value: "streetwear", label: "Streetwear" },
  { value: "new-arrivals", label: "New Arrivals" },
  { value: "sale", label: "Sale" },
];

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get("category") || "";
  const searchQuery = searchParams.get("search") || "";
  const [sort, setSort] = useState("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);

  const activeCategoryLabel = categories.find((c) => c.value === activeCategory)?.label;

  const updateParams = (category: string, search: string) => {
    const next = new URLSearchParams();
    if (category) next.set("category", category);
    if (search.trim()) next.set("search", search.trim());
    setSearchParams(next);
  };

  const resetFilters = () => {
    setSort("featured");
    setPriceRange([0, 1000]);
    setSearchParams({});
  };

  const filtered = useMemo(() => {
    let result = [...products];

    if (activeCategory === "new-arrivals") {
      result = result.filter((p) => p.newArrival);
    } else if (activeCategory === "sale") {
      result = result.filter((p) => Boolean(p.originalPrice));
    } else if (activeCategory) {
      result = result.filter((p) => p.category === activeCategory);
    }

    const q = searchQuery.trim().toLowerCase();
    if (q) {
      result = result.filter((p) =>
        `${p.name} ${p.description} ${p.category}`.toLowerCase().includes(q),
      );
    }

    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

    switch (sort) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
    }

    return result;
  }, [activeCategory, searchQuery, sort, priceRange]);

  return (
    <div className="pt-20 lg:pt-24 min-h-screen">
      {/* Header */}
      <div className="bg-secondary py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <p className="text-primary text-sm font-semibold uppercase tracking-[0.3em] mb-2">Collection</p>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground">
              {searchQuery
                ? `Search: "${searchQuery}"`
                : activeCategoryLabel || "All Products"}
            </h1>
          </ScrollReveal>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div id="ai-stylist" className="scroll-mt-24">
          <AIStylist />
        </div>
        {/* Filters bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.value}
                type="button"
                onClick={() => updateParams(cat.value, searchQuery)}
                className={`px-4 py-2 rounded text-xs font-semibold uppercase tracking-wider transition-colors ${
                  activeCategory === cat.value
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setFiltersOpen(!filtersOpen)}
              className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
            >
              <SlidersHorizontal size={14} /> Filters
            </button>
            <div className="relative">
              <select
                value={sort}
                aria-label="Sort products"
                onChange={(e) => setSort(e.target.value)}
                className="appearance-none bg-secondary text-foreground text-xs font-semibold uppercase tracking-wider px-4 py-2 pr-8 rounded cursor-pointer focus:outline-none"
              >
                {sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
              <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Active search chip */}
        {searchQuery && (
          <div className="mb-6 flex items-center gap-2">
            <span className="inline-flex items-center gap-2 bg-secondary border border-border text-foreground text-xs px-3 py-1.5 rounded-full">
              Search: "{searchQuery}"
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => updateParams(activeCategory, "")}
                className="text-muted-foreground hover:text-foreground"
              >
                <X size={12} />
              </button>
            </span>
          </div>
        )}

        {/* Filters panel */}
        {filtersOpen && (
          <div className="bg-secondary rounded-lg p-6 mb-8 animate-slide-down">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground mb-4">Price Range</h4>
            <div className="flex items-center gap-4">
              <input
                type="range"
                aria-label="Maximum price"
                min={0}
                max={1000}
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                className="flex-1 accent-primary"
              />
              <span className="text-sm text-muted-foreground">${priceRange[0]} – ${priceRange[1]}</span>
            </div>
          </div>
        )}

        {/* Results */}
        <p className="text-sm text-muted-foreground mb-6">
          {filtered.length} product{filtered.length === 1 ? "" : "s"}
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filtered.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-24">
            <p className="text-muted-foreground text-lg mb-6">No products found matching your criteria.</p>
            <button
              type="button"
              onClick={resetFilters}
              className="bg-primary text-primary-foreground px-6 py-3 rounded text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-opacity"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Shop;
