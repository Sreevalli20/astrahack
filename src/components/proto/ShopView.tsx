// src/components/proto/ShopView.tsx
import React from "react";
import { ShoppingBag, Star, ShieldCheck, Sparkles } from "lucide-react";

export const ShopView: React.FC = () => {
  const products = [
    { name: "Natural Blue Sapphire (Neelam)", price: "₹12,499", rating: 4.9, category: "Gemstone Remedies", img: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=300&auto=format&fit=crop&q=80" },
    { name: "Custom Acrylic Birth Chart Frame", price: "₹2,199", rating: 4.95, category: "Personalized Keepsake", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=300&auto=format&fit=crop&q=80" },
    { name: "5 Mukhi Certified Rudraksha", price: "₹1,499", rating: 4.88, category: "Sacred Spiritual Goods", img: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=300&auto=format&fit=crop&q=80" }
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-purple-950 to-indigo-950 border border-purple-800/40 flex items-center justify-between shadow-xl">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-semibold border border-amber-400/30">
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>ASTROLOGER VERIFIED E-COMMERCE & RITUAL GOODS</span>
          </div>
          <h2 className="text-2xl font-extrabold text-white mt-1">Cosmic E-Commerce Marketplace</h2>
          <p className="text-xs text-slate-300">
            Verified gemstones, personalized birth chart prints & lab-tested spiritual items.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {products.map((p, idx) => (
          <div key={idx} className="p-5 rounded-3xl bg-slate-900/90 border border-purple-900/40 space-y-3 shadow-xl">
            <img src={p.img} alt="" className="w-full h-40 rounded-2xl object-cover" />
            <div>
              <span className="text-[10px] font-bold text-amber-300 uppercase tracking-wider">{p.category}</span>
              <h3 className="font-bold text-slate-100 text-sm">{p.name}</h3>
              <div className="flex justify-between items-center mt-2">
                <span className="font-black text-amber-300 text-base">{p.price}</span>
                <span className="text-xs text-amber-400 flex items-center gap-1"><Star className="w-3 h-3 fill-amber-400" /> {p.rating}</span>
              </div>
            </div>
            <button className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs transition-all">
              Buy Now with Astrologer Certificate
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
