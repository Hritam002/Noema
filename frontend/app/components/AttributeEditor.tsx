"use client";

import { ProductAnalysis } from "@/lib/types";

type Props = {
  data: ProductAnalysis;
  onChange: (data: ProductAnalysis) => void;
  autoPrice?: number | null;
  onPriceChange?: (price: number) => void;
};

export default function AttributeEditor({ data, onChange, autoPrice, onPriceChange }: Props) {
  function updateField<K extends keyof ProductAnalysis>(key: K, value: ProductAnalysis[K]) {
    if (key === "category" && typeof value === "string") {
      const categoryPath = value
        .split(/>|\/+/)
        .map((part) => part.trim())
        .filter(Boolean);

      onChange({
        ...data,
        category: value,
        categoryPath: categoryPath.length > 0 ? categoryPath : data.categoryPath,
      });
      return;
    }

    onChange({ ...data, [key]: value });
  }

  function updateAttribute(key: keyof ProductAnalysis["attributes"], value: string) {
    onChange({
      ...data,
      attributes: {
        ...data.attributes,
        [key]: value,
      },
    });
  }

  return (
    <div className="bg-background border border-white/5 p-6 space-y-6">
      <h3 className="text-xs font-black text-white flex items-center gap-3 uppercase tracking-widest">
        <div className="h-[1px] w-4 bg-secondary" />
        Edit Specifications
      </h3>

      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-[9px] font-black text-slate-600 uppercase tracking-widest ml-0.5">Asset designation</label>
          <input
            className="input-field"
            value={data.name}
            onChange={(e) => updateField("name", e.target.value)}
            placeholder="Product name"
          />
        </div>

        <div className="space-y-2">
          <label className="text-[9px] font-black text-slate-600 uppercase tracking-widest ml-0.5">Taxonomy</label>
          <input
            className="input-field"
            value={data.category}
            onChange={(e) => updateField("category", e.target.value)}
            placeholder="Category"
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-0 border border-white/10">
        <div className="space-y-2 p-4 bg-white/5 border-r border-white/10">
          <label className="text-[8px] font-black text-slate-600 uppercase tracking-widest">Chroma</label>
          <input
            className="input-field"
            value={data.attributes.color}
            onChange={(e) => updateAttribute("color", e.target.value)}
            placeholder="Color"
          />
        </div>
        <div className="space-y-2 p-4 bg-white/5 border-r border-white/10">
          <label className="text-[8px] font-black text-slate-600 uppercase tracking-widest">Composite</label>
          <input
            className="input-field"
            value={data.attributes.material}
            onChange={(e) => updateAttribute("material", e.target.value)}
            placeholder="Material"
          />
        </div>
        <div className="space-y-2 p-4 bg-white/5">
          <label className="text-[8px] font-black text-slate-600 uppercase tracking-widest">Grade</label>
          <input
            className="input-field"
            value={data.attributes.condition}
            onChange={(e) => updateAttribute("condition", e.target.value)}
            placeholder="Condition"
          />
        </div>
      </div>

      {autoPrice != null && onPriceChange && (
        <div className="space-y-2 pt-2">
          <label className="text-[9px] font-black text-secondary uppercase tracking-[0.2em] ml-0.5">Valuation ($)</label>
          <input
            type="number"
            value={autoPrice}
            onChange={(e) => onPriceChange(Number(e.target.value))}
            className="input-field font-mono"
          />
        </div>
      )}
    </div>
  );
}
