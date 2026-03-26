"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { ArrowLeft, ShoppingCart } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { getProducts } from "@/lib/productStore";
import { formatBalance } from "@/lib/money";
import type { Product } from "@/lib/types";

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  const { user, addToCart } = useAuth();

  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    const productId = params.id;
    const found = getProducts().find((item) => item.id === productId) ?? null;
    setProduct(found);
  }, [params.id]);

  if (!product) {
    return (
      <main className="min-h-screen relative overflow-hidden">
        <div className="bg-grid absolute inset-0 pointer-events-none" />
        <div className="max-w-3xl mx-auto px-6 py-12 relative z-10 space-y-4">
          <Link
            href="/marketplace"
            className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-secondary hover:text-white transition-colors"
          >
            <ArrowLeft size={14} />
            Return to Marketplace
          </Link>

          <div className="bg-surface-container border border-white/5 p-10">
            <h1 className="text-2xl font-bold text-white uppercase tracking-tight">Product not found</h1>
            <p className="mt-4 text-sm text-slate-400">
              The listing may have been deleted or the link is stale.
            </p>
          </div>
        </div>
      </main>
    );
  }

  const handleAddToCart = () => {
    if (!user || user.role !== "buyer") return;

    addToCart({
      productId: product.id,
      name: product.analysis.name,
      price: product.price,
      quantity: 1,
    });
  };

  return (
    <main className="min-h-screen relative overflow-hidden">
      <div className="bg-grid absolute inset-0 pointer-events-none" />
      <div className="bg-glow-orb absolute -top-40 right-0 pointer-events-none" />
      <div className="scanline absolute inset-0 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 py-10 relative z-10 space-y-8">
        <Link
          href="/marketplace"
          className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-secondary hover:text-white transition-colors"
        >
          <ArrowLeft size={14} />
          Return to Marketplace
        </Link>

        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Image */}
          <div className="card-premium overflow-hidden border border-white/5">
            <div className="relative aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[480px] overflow-hidden bg-background">
              <img
                src={product.image}
                alt={product.analysis.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent pointer-events-none" />
            </div>
          </div>

          {/* Details */}
          <div className="space-y-5">
            {/* Header card */}
            <div className="bg-surface-container border border-white/5 p-8 space-y-6">
              <div>
                <p className="text-[10px] font-black text-secondary tracking-[0.2em] mb-4 uppercase">Product Specification</p>
                <h1 className="text-3xl sm:text-4xl font-bold text-white leading-tight tracking-tight uppercase">
                  {product.analysis.name}
                </h1>
                <p className="mt-4 text-xs font-bold text-slate-500 uppercase tracking-widest">
                  {product.analysis.category}
                </p>
              </div>

              {/* Price block */}
              <div className="flex items-center justify-between px-6 py-5 bg-white/5 border-l-2 border-secondary">
                <div>
                  <p className="text-3xl font-black text-white tabular-nums tracking-tighter">
                    {formatBalance(product.price)}
                  </p>
                  <p className="text-[10px] font-bold text-slate-500 mt-1 uppercase tracking-widest">
                    Architectural Integrity: {Math.round(product.analysis.confidence * 100)}%
                  </p>
                </div>
                <div className="h-12 w-12 bg-secondary/10 flex items-center justify-center">
                  <div className="h-3 w-3 bg-secondary shadow-[0_0_12px_rgba(0,163,108,0.5)]" />
                </div>
              </div>
            </div>

            {/* Attributes */}
            <div className="grid grid-cols-3 gap-1">
              {[
                { label: "Material Composition", value: product.analysis.attributes.material },
                { label: "Surface Chroma", value: product.analysis.attributes.color },
                { label: "Grade", value: product.analysis.attributes.condition },
              ].map((attr) => (
                <div key={attr.label} className="bg-surface-container-low border border-white/5 p-4">
                  <p className="text-[9px] font-black text-slate-600 mb-2 uppercase tracking-widest">{attr.label}</p>
                  <p className="text-xs font-bold text-white uppercase tracking-tight">{attr.value}</p>
                </div>
              ))}
            </div>

            {/* Seller info */}
            <div className="bg-surface-container border border-white/5 px-6 py-4 flex items-center justify-between">
              <div>
                <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest">Origin</p>
                <p className="text-xs font-bold text-slate-400 font-mono mt-1">{product.sellerId.slice(0, 16).toUpperCase()}</p>
              </div>
              <div className="text-right">
                <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest">Acquisition Date</p>
                <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-tighter">{new Date(product.createdAt).toLocaleDateString()}</p>
              </div>
            </div>

            {/* CTA */}
            <button
              onClick={handleAddToCart}
              disabled={!user || user.role !== "buyer"}
              className="bg-secondary text-white w-full py-5 font-bold uppercase tracking-[0.2em] text-[0.7rem] hover:bg-opacity-90 hover:tracking-[0.3em] transition-all disabled:opacity-20 disabled:cursor-not-allowed"
            >
              <ShoppingCart size={14} className="inline mr-2" />
              {user?.role === "buyer"
                ? "Secure Acquisition"
                : "Authentication Required"}
            </button>

            {user?.role === "buyer" && (
              <p className="text-[10px] font-bold text-slate-500 text-center uppercase tracking-widest">
                Liquidity: {formatBalance(user.balance)}
              </p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
