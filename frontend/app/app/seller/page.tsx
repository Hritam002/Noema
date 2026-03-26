"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2, Package, Wallet } from "lucide-react";
import AttributeEditor from "@/components/AttributeEditor";
import ProductCard from "@/components/ProductCard";
import UploadDropzone from "@/components/UploadDropzone";
import { useAuth } from "@/lib/auth";
import { addProduct, getProducts, removeProduct } from "@/lib/productStore";
import { formatBalance } from "@/lib/money";
import type { Product, ProductAnalysis } from "@/lib/types";

function createDraftAnalysis(): ProductAnalysis {
  return {
    name: "Vintage Denim Jacket",
    category: "Fashion > Clothing > Jackets",
    categoryPath: ["Fashion", "Clothing", "Jackets"],
    confidence: 0.88,
    attributes: {
      color: "Blue",
      material: "Denim",
      condition: "New",
    },
  };
}

function getSellerProducts(sellerId: string) {
  return getProducts().filter((product) => product.sellerId === sellerId);
}

export default function SellerPage() {
  const { user, hydrated } = useAuth();
  const router = useRouter();

  const [products, setProducts] = useState<Product[]>([]);
  const [draft, setDraft] = useState<ProductAnalysis>(createDraftAnalysis());
  const [price, setPrice] = useState(79.99);
  const [imageUrl, setImageUrl] = useState("");

  useEffect(() => {
    if (!hydrated) return;

    if (!user) {
      router.replace("/auth");
      return;
    }

    if (user.role !== "seller") {
      router.replace("/buyer");
      return;
    }

    setProducts(getSellerProducts(user.id));
  }, [hydrated, router, user]);

  const handleCreateListing = () => {
    if (!user || user.role !== "seller") return;

    if (!imageUrl.trim()) {
      alert("Upload an image first.");
      return;
    }

    if (!draft.name.trim()) {
      alert("Enter a product name.");
      return;
    }

    const listing: Product = {
      id: crypto.randomUUID(),
      image: imageUrl,
      price,
      sellerId: user.id,
      createdAt: new Date().toISOString(),
      analysis: draft,
    };

    addProduct(listing);
    setProducts(getSellerProducts(user.id));
    setDraft(createDraftAnalysis());
    setPrice(79.99);
    setImageUrl("");
  };

  const handleDeleteListing = (productId: string) => {
    if (!user || user.role !== "seller") return;

    const ownedProduct = getSellerProducts(user.id).some(
      (product) => product.id === productId
    );

    if (!ownedProduct) return;

    removeProduct(productId);
    setProducts(getSellerProducts(user.id));
  };

  if (!hydrated || !user || user.role !== "seller") {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#09090b]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-8 border-4 border-violet-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-[#63637a] text-sm tracking-widest animate-pulse">AUTHENTICATING...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen relative overflow-hidden">
      <div className="bg-grid absolute inset-0 pointer-events-none" />
      <div className="bg-glow-orb absolute -top-40 -left-40 pointer-events-none" />
      <div className="bg-glow-orb delay absolute -bottom-40 -right-40 pointer-events-none" />
      <div className="scanline absolute inset-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 py-10 relative z-10 space-y-8">
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-8 border-b border-white/5">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center gap-2 px-3 py-1 bg-secondary/10 border border-secondary/20">
                <Package size={10} className="text-secondary" />
                <span className="text-[9px] font-black text-secondary tracking-[0.2em] uppercase">
                  Listing Management
                </span>
              </div>
            </div>
            <h1 className="text-3xl font-bold text-white tracking-tight uppercase">Seller Studio</h1>
          </div>

          <div className="flex items-center gap-4 px-6 py-4 bg-white/5 border border-white/10">
            <div className="flex h-10 w-10 items-center justify-center bg-secondary/10">
              <Wallet size={18} className="text-secondary" />
            </div>
            <div>
              <p className="text-xs font-black text-white uppercase tracking-widest">{user.name}</p>
              <p className="text-[10px] font-bold text-secondary tabular-nums mt-1 uppercase tracking-widest">
                Treasury: {formatBalance(user.balance)}
              </p>
            </div>
          </div>
        </header>

        <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Create Listing */}
          <div className="space-y-6">
            <div className="bg-surface-container border border-white/5 p-8 space-y-8">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-xl font-bold text-white uppercase tracking-tight">New Asset Entry</h2>
                  <p className="text-[10px] font-bold text-slate-500 mt-2 uppercase tracking-widest">
                    Submit image artifacts and refine specifications.
                  </p>
                </div>

                <button
                  onClick={handleCreateListing}
                  className="bg-secondary text-white px-8 py-3 text-[10px] font-black uppercase tracking-widest hover:bg-opacity-90 hover:tracking-[0.3em] transition-all"
                >
                  <Plus size={14} className="inline mr-2" />
                  Publish
                </button>
              </div>

              <UploadDropzone onUpload={setImageUrl} />

              {imageUrl && (
                <div className="overflow-hidden border border-white/10 grayscale hover:grayscale-0 transition-all duration-700">
                  <img
                    src={imageUrl}
                    alt="Uploaded preview"
                    className="h-56 w-full object-cover"
                  />
                </div>
              )}

              <AttributeEditor
                data={draft}
                onChange={setDraft}
                autoPrice={price}
                onPriceChange={setPrice}
              />
            </div>
          </div>

          {/* Listings */}
          <div className="space-y-6">
            <div className="flex items-center justify-between px-2">
              <h2 className="text-xl font-bold text-white uppercase tracking-tight">Active Portfolio</h2>
              <div className="flex items-center gap-3 px-4 py-1.5 bg-white/5 border border-white/10 uppercase tracking-widest text-[9px] font-black text-slate-500">
                <div className="h-1.5 w-1.5 bg-secondary shadow-[0_0_8px_rgba(0,163,108,0.5)]" />
                {products.length} {products.length === 1 ? "unit" : "units"}
              </div>
            </div>

            {products.length === 0 ? (
              <div className="bg-surface-container border border-white/5 py-24 flex flex-col items-center gap-4 text-center">
                <div className="w-14 h-14 bg-white/5 border border-white/10 flex items-center justify-center">
                  <Package size={24} className="text-slate-700" />
                </div>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Portfolio Empty</p>
                <p className="text-[9px] font-bold text-slate-600 uppercase tracking-[0.2em] max-w-[140px]">Initialize a listing to engage the marketplace</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {products.map((product) => (
                  <ProductCard
                    key={product.id}
                    id={product.id}
                    image={product.image}
                    analysis={product.analysis}
                    price={product.price}
                    confidence={product.analysis.confidence}
                    actions={
                      <button
                        onClick={() => handleDeleteListing(product.id)}
                        className="bg-danger/10 text-danger border border-danger/20 w-full py-3 text-[10px] font-black uppercase tracking-widest hover:bg-danger hover:text-white transition-all"
                      >
                        <Trash2 size={12} className="inline mr-2" />
                        Liquidate
                      </button>
                    }
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
