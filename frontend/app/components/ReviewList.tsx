"use client";

import { Star } from "lucide-react";
import { useState } from "react";

export type Review = {
  id: string;
  user: string;
  role: "buyer" | "seller";
  rating: number; // 1-5
  comment: string;
};

export default function ReviewList({ reviews }: { reviews: Review[] }) {
  const [sort, setSort] = useState<"recent" | "highest" | "lowest">("recent");

  const sorted = [...reviews].sort((a, b) => {
    if (sort === "highest") return b.rating - a.rating;
    if (sort === "lowest") return a.rating - b.rating;
    return 0; // recent = original order
  });

  if (reviews.length === 0) {
    return (
      <div className="bg-background border border-white/5 p-6 text-[10px] font-bold text-slate-600 uppercase tracking-widest text-center">
        No social verification found.
      </div>
    );
  }

  return (
    <div className="space-y-2.5">
      <div className="flex justify-end gap-3 text-[9px] font-black text-slate-600 uppercase tracking-widest">
        <span className="mt-1.5">Protocol:</span>
        <select
          className="bg-background border border-white/10 px-4 py-1.5 text-white outline-none focus:border-secondary transition-colors cursor-pointer"
          value={sort}
          onChange={(e) => setSort(e.target.value as any)}
        >
          <option value="recent">Most Recent</option>
          <option value="highest">Highest Rating</option>
          <option value="lowest">Lowest Rating</option>
        </select>
      </div>

      {sorted.map((r) => (
        <div key={r.id} className="bg-white/5 border border-white/5 p-5 space-y-3 hover:border-secondary/20 transition-all">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-white uppercase tracking-tight">{r.user}</span>
              {r.role === "buyer" && (
                <span className="text-[8px] font-black uppercase tracking-[0.2em] px-2 py-0.5 bg-secondary/10 text-secondary border border-secondary/20">
                  Verified
                </span>
              )}
            </div>
            <span className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={10}
                  className={i < r.rating ? "text-secondary fill-secondary" : "text-white/5"}
                />
              ))}
            </span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed font-medium">{r.comment}</p>
        </div>
      ))}
    </div>
  );
}
