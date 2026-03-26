"use client";

import Link from "next/link";
import { formatBalance } from "@/lib/money";
import { ProductAnalysis } from "@/lib/types";
import { ArrowUpRight } from "lucide-react";

type ProductCardProps = {
  id: string;
  image: string;
  analysis: ProductAnalysis;
  price: number;
  confidence?: number;
  actions?: React.ReactNode;
};

export default function ProductCard({
  id,
  image,
  analysis,
  price,
  confidence,
  actions,
}: ProductCardProps) {
  const matchPercentage =
    confidence != null ? Math.floor(confidence * 100) : null;

  return (
    <div className="card-premium flex flex-col group/card bg-surface-container border-l border-transparent hover:border-secondary transition-all">
      {/* Image Container */}
      <Link href={`/products/${id}`} className="block relative overflow-hidden">
        <div className="aspect-[4/3] overflow-hidden bg-surface-container">
          <img
            src={image}
            alt={analysis.name}
            className="w-full h-full object-cover transition-all duration-700 ease-out group-hover/card:scale-105"
          />
        </div>

        {/* Asymmetrical Price Tag - Top Right Floating */}
        <div className="absolute top-4 right-4 px-4 py-2 bg-secondary text-white text-title z-20 font-bold">
          {formatBalance(price)}
        </div>

        {/* Quick view hint */}
        <div className="absolute bottom-4 left-4 h-10 w-10 bg-white flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-all duration-300 z-20">
          <ArrowUpRight size={18} className="text-background" />
        </div>
        
        {/* Subtle overlay */}
        <div className="absolute inset-0 bg-secondary/5 opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none" />
      </Link>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1 gap-3">
        {/* Category micro-label */}
        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">
          {analysis.category}
        </span>

        {/* Name */}
        <h2 className="text-title text-foreground line-clamp-2 min-h-[3rem] font-medium tracking-tight">
          <Link
            href={`/products/${id}`}
            className="hover:text-secondary transition-colors duration-200"
          >
            {analysis.name}
          </Link>
        </h2>

        {/* Confidence Meter - Updated for new theme */}
        {matchPercentage !== null && (
          <div className="flex flex-col gap-1.5 py-1">
            <div className="flex justify-between items-center mb-0.5">
              <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest">Architectural Integrity</span>
              <span className="text-[11px] font-bold text-secondary tabular-nums">
                {matchPercentage}%
              </span>
            </div>
            <div className="h-[2px] bg-white/5 overflow-hidden">
              <div
                className="h-full bg-secondary transition-all duration-1000 ease-out"
                style={{ width: `${matchPercentage}%` }}
              />
            </div>
          </div>
        )}

        {/* Spacer */}
        <div className="flex-1" />

        {/* Actions */}
        {actions && <div className="mt-3 pt-4 border-t border-outline-variant/30">{actions}</div>}
      </div>
    </div>
  );
}
