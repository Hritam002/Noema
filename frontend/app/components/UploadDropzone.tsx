"use client";

import { UploadCloud, CheckCircle } from "lucide-react";
import { useState } from "react";

export default function UploadDropzone({
  onUpload,
}: {
  onUpload: (url: string) => void;
}) {
  const [uploading, setUploading] = useState(false);
  const [uploaded, setUploaded] = useState(false);
  const apiBaseUrl =
    process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://127.0.0.1:8000";

  async function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    setUploading(true);
    setUploaded(false);

    try {
      const res = await fetch(`${apiBaseUrl}/api/upload`, {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Upload failed");

      const data = await res.json();
      onUpload(data.url);
      setUploaded(true);
    } catch (err) {
      alert("Image upload failed");
    } finally {
      setUploading(false);
    }
  }

  return (
    <label
      className={`block border-2 border-dashed p-10 text-center cursor-pointer transition-all duration-500 ${
        uploaded
          ? "border-secondary/40 bg-secondary/[0.04]"
          : "border-white/5 bg-background hover:border-secondary/40 hover:bg-secondary/[0.02]"
      }`}
    >
      {uploaded ? (
        <CheckCircle className="mx-auto mb-4 text-secondary scale-110" size={32} />
      ) : (
        <UploadCloud className="mx-auto mb-4 text-slate-700" size={32} />
      )}
      <p className="text-[10px] font-black text-white uppercase tracking-[0.2em]">
        {uploading
          ? "Processing Data…"
          : uploaded
          ? "Asset artifact ready — synchronize again to replace"
          : "Initialize product image artifact"}
      </p>
      <p className="text-[9px] font-bold text-slate-600 mt-2 uppercase tracking-widest">Binary formats .png, .jpg up to 10MB</p>
      <input type="file" accept="image/*" hidden onChange={handleChange} />
    </label>
  );
}
