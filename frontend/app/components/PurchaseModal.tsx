"use client";

import { useState, useEffect } from "react";
import { X, Minus, Plus } from "lucide-react";

type Props = {
  productName: string;
  unitPrice: number;
  onConfirm: (quantity: number, totalPrice: number) => void;
  onClose: () => void;
  maxQuantity?: number;
};

export default function PurchaseModal({
  productName,
  unitPrice,
  onConfirm,
  onClose,
  maxQuantity = 99,
}: Props) {
  const [quantity, setQuantity] = useState(1);

  const totalPrice = unitPrice * quantity;

  useEffect(() => {
    if (quantity < 1) setQuantity(1);
    if (quantity > maxQuantity) setQuantity(maxQuantity);
  }, [quantity, maxQuantity]);

  const handleConfirm = () => {
    if (quantity < 1) return;
    onConfirm(quantity, totalPrice);
    onClose();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/60 backdrop-blur-md" onClick={onClose}>
      <div
        className="relative w-full max-w-md mx-4 overflow-hidden border border-white/5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-surface-container p-10 space-y-8">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[10px] font-black text-secondary mb-2 uppercase tracking-[0.2em]">Purchase consideration</p>
              <h2 className="text-display-md text-white line-clamp-1">{productName}</h2>
            </div>
            <button
              className="h-10 w-10 bg-white/5 flex items-center justify-center text-slate-400 hover:text-white transition-all"
              onClick={onClose}
            >
              <X size={20} />
            </button>
          </div>

          {/* Price info */}
          <div className="flex items-center justify-between px-6 py-5 bg-surface-container-low border-l-2 border-slate-700">
            <span className="text-label text-slate-500 uppercase tracking-widest text-[0.65rem]">Unit Price</span>
            <span className="text-title text-white tabular-nums font-bold">${unitPrice.toFixed(2)}</span>
          </div>

          {/* Quantity */}
          <div className="space-y-4">
            <label className="text-label text-slate-600 uppercase tracking-widest text-[0.6rem] font-black">Quantity Selection</label>
            <div className="flex items-center gap-0">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="h-14 w-14 bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-secondary transition-all"
              >
                <Minus size={18} />
              </button>
              <input
                type="number"
                min={1}
                max={maxQuantity}
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="flex-1 h-14 bg-surface-container border-y border-white/10 px-4 text-center text-white font-bold tabular-nums text-xl outline-none"
              />
              <button
                onClick={() => setQuantity(Math.min(maxQuantity, quantity + 1))}
                className="h-14 w-14 bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-secondary transition-all"
              >
                <Plus size={18} />
              </button>
            </div>
          </div>

          {/* Total */}
          <div className="flex items-center justify-between pt-6 border-t border-white/5">
            <span className="text-label text-slate-500 uppercase tracking-widest text-[0.65rem] font-bold">Total Investment</span>
            <span className="text-display-md text-secondary tabular-nums font-black">
              ${totalPrice.toFixed(2)}
            </span>
          </div>

          {/* Confirm */}
          <button
            className={`w-full py-5 font-bold uppercase tracking-[0.2em] text-[0.7rem] transition-all duration-300 ${
              quantity < 1
                ? "bg-white/5 text-slate-600 cursor-not-allowed"
                : "bg-secondary text-white hover:bg-opacity-90 hover:tracking-[0.3em] active:scale-[0.98]"
            }`}
            onClick={handleConfirm}
            disabled={quantity < 1}
          >
            Finalize Acquisition
          </button>
        </div>
      </div>
    </div>
  );
}
