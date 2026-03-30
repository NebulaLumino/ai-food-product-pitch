"use client";
import { useState } from "react";
const AUDIENCES = ["Investors","Retail Buyers","Food Distributors","Restaurant Partners","Crowdfunding Backers","Food Bloggers/Press"];
export default function FoodProductPitchPage() {
  const [product, setProduct] = useState("");
  const [audience, setAudience] = useState("Investors");
  const [stage, setStage] = useState("Pre-launch");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const handleGenerate = async () => {
    if (!product.trim()) { setError("Please describe your food product."); return; }
    setLoading(true); setError(""); setOutput("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ product, audience, stage }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setOutput(data.output);
    } catch (err: any) { setError(err.message); } finally { setLoading(false); }
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-3" style={{ color: "hsl(15, 70%, 55%)" }}>AI Food Product Launch Pitch & Brand Story</h1>
          <p className="text-gray-400 text-lg">Generate a compelling brand story, product pitch, and positioning for investors or retailers</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Product Description *</label>
              <textarea value={product} onChange={(e) => setProduct(e.target.value)} placeholder="e.g. A line of artisanal hot sauces made from heirloom peppers grown by small farms in the Southwest..." rows={4} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-orange-500 resize-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Target Audience</label>
              <select value={audience} onChange={(e) => setAudience(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-orange-500">
                {AUDIENCES.map((a) => <option key={a} value={a}>{a}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Business Stage</label>
              <select value={stage} onChange={(e) => setStage(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-orange-500">
                {["Pre-launch","Seed Stage","Growth Stage","Scaling","Established"].map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <button onClick={handleGenerate} disabled={loading} className="w-full py-3 rounded-lg font-semibold text-white transition-all hover:opacity-90 active:scale-95 disabled:opacity-50" style={{ backgroundColor: "hsl(15, 70%, 55%)" }}>{loading ? "Generating Pitch..." : "Generate Product Pitch"}</button>
            {error && <p className="text-red-400 text-sm">{error}</p>}
          </div>
          <div className="lg:col-span-2">
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 min-h-[500px]">
              <h2 className="text-lg font-semibold text-gray-300 mb-4">Product Pitch & Brand Story</h2>
              {output ? <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap" dangerouslySetInnerHTML={{ __html: output.replace(/\n/g, "<br>") }} /> : <p className="text-gray-600 italic">Your product pitch will appear here...</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
