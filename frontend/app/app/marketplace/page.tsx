"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth";
import { getProducts } from "@/lib/productStore";
import PurchaseModal from "@/components/PurchaseModal";
import ProductCard from "@/components/ProductCard";
import { CartItem, Product } from "@/lib/types";
import { Search, Sparkles, TrendingUp, ShieldCheck, Zap } from "lucide-react";

export default function MarketplacePage() {
  const { user, addToCart } = useAuth();

  const [products, setProducts] = useState<Product[]>([]);
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    setProducts(getProducts());
  }, []);

  const filtered = products.filter((p) => {
    const search = query.toLowerCase();
    return (
      p.analysis.name.toLowerCase().includes(search) ||
      p.analysis.category.toLowerCase().includes(search) ||
      Object.values(p.analysis.attributes || {})
        .join(" ")
        .toLowerCase()
        .includes(search)
    );
  });

  const handleAddToCart = (product: Product) => {
    if (!user || user.role !== "buyer") return;

    const item: CartItem = {
      productId: product.id,
      name: product.analysis.name,
      price: product.price,
      quantity: 1,
    };

    addToCart(item);
    alert(`${product.analysis.name} added to cart!`);
  };

  const handleBuyNow = (product: Product) => {
    setSelectedProduct(product);
    setModalOpen(true);
  };

  return (
    <main className="min-h-screen relative overflow-hidden bg-background">
      {/* Background atmosphere - Deep Navy Atmospheric Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,#0a0f1a,transparent)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(0,163,108,0.03),transparent_40%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 py-12 relative z-10">

        {/* ── Hero Section ── */}
        <div className="mb-16 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-12">
          {/* Left — heading */}
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-6">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/10">
                <Sparkles size={12} className="text-secondary" />
                <span className="text-label text-secondary uppercase">
                  Marketplace
                </span>
              </div>
            </div>

            <h1 className="text-display-lg text-foreground leading-[1.1]">
              Defining the{" "}
              <span className="text-secondary italic">
                Digital
              </span>{" "}
              Atelier
            </h1>

            <p className="mt-8 text-body text-slate-400 max-w-xl leading-relaxed uppercase tracking-widest text-[0.7rem]">
              Curating architectural excellence in the unreal world. Pure structure, editorial intent, and unparalleled design authority.
            </p>
          </div>

          {/* Right — stats/trust signals */}
          <div className="flex items-center gap-4 flex-wrap lg:flex-nowrap">
            <div className="flex items-center gap-4 px-6 py-5 bg-surface-container border-l border-secondary">
              <div className="flex h-10 w-10 items-center justify-center bg-secondary/10">
                <TrendingUp size={18} className="text-secondary" />
              </div>
              <div>
                <p className="text-title text-foreground tabular-nums">{products.length}</p>
                <p className="text-label text-slate-500">Listings</p>
              </div>
            </div>

            <div className="flex items-center gap-4 px-6 py-5 bg-surface-container border-l border-slate-700">
              <div className="flex h-10 w-10 items-center justify-center bg-white/5">
                <ShieldCheck size={18} className="text-slate-400" />
              </div>
              <div>
                <p className="text-title text-foreground">Verified</p>
                <p className="text-label text-slate-500">Sellers</p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Search + Count Bar ── */}
        <div className="mb-12 flex flex-col sm:flex-row sm:items-center gap-6">
          <div className="relative group flex-1 max-w-2xl">
            <Search
              size={18}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-white transition-colors duration-200 pointer-events-none"
            />
            <input
              type="text"
              placeholder="Search products, categories, architectural specs…"
              className="w-full py-5 pl-[3.25rem] pr-6 text-body text-foreground bg-surface-container outline-none focus:bg-surface-high transition-all duration-300 placeholder:text-slate-600 italic border-l-2 border-transparent focus:border-secondary"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          {/* Results badge */}
          <div className="flex items-center gap-3 px-6 py-3 bg-surface-container-low border border-outline-variant">
            <div className="h-1.5 w-1.5 bg-secondary" />
            <span className="text-label text-slate-400">
              {filtered.length} {filtered.length === 1 ? "product" : "products"}
            </span>
          </div>
        </div>

        {/* ── Divider ── */}
        <div className="h-[1px] bg-gradient-to-r from-transparent via-[#1e1e24] to-transparent mb-8" />

        {/* ── Product Grid ── */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-16 h-16 rounded-2xl bg-[#111114] border border-[#1e1e24] flex items-center justify-center mb-5">
              <Search size={24} className="text-[#3a3a4c]" />
            </div>
            <p className="text-sm text-[#a1a1aa] font-semibold">No products found</p>
            <p className="text-xs text-[#63637a] mt-1.5">Try adjusting your search query</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                image={product.image}
                analysis={product.analysis}
                price={product.price}
                confidence={product.analysis.confidence}
                actions={
                  user?.role === "buyer" ? (
                    <div className="flex gap-2">
                      <button
                        className="btn-secondary flex-1 py-2.5 text-xs"
                        onClick={() => handleAddToCart(product)}
                      >
                        Add to Cart
                      </button>
                      <button
                        className="btn-primary flex-1 py-2.5 text-xs"
                        onClick={() => handleBuyNow(product)}
                      >
                        Buy Now
                      </button>
                    </div>
                  ) : null
                }
              />
            ))}
          </div>
        )}
      </div>

      {/* Purchase Modal */}
      {modalOpen && selectedProduct && (
        <PurchaseModal
          productName={selectedProduct.analysis.name}
          unitPrice={selectedProduct.price}
          onConfirm={(quantity) => {
            if (user?.role === "buyer") {
              const item: CartItem = {
                productId: selectedProduct.id,
                name: selectedProduct.analysis.name,
                price: selectedProduct.price,
                quantity,
              };
              addToCart(item);
            }
            setModalOpen(false);
          }}
          onClose={() => setModalOpen(false)}
        />
      )}
    </main>
  );
}
