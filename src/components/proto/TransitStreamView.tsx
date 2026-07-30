// src/components/proto/TransitStreamView.tsx
import React, { useState } from "react";
import { Play, Pause, Heart, MessageSquare, Share2, Radio, Sparkles, UserCheck } from "lucide-react";

export const TransitStreamView: React.FC = () => {
  const [likedPosts, setLikedPosts] = useState<Record<string, boolean>>({ p1: true });
  const [activeVideo, setActiveVideo] = useState("p1");

  const streamPosts = [
    {
      id: "p1",
      astrologer: "Acharya Vikramaditya",
      title: "Jupiter Cancer Transit: What it means for Water Signs!",
      views: "14.2K",
      likes: 1240,
      comments: 184,
      tag: "Vedic Jyotish",
      bgGradient: "from-purple-900 via-indigo-950 to-slate-950",
      quote: "Jupiter enters Cancer in exalted placement! High prosperity window for Scorpio & Pisces."
    },
    {
      id: "p2",
      astrologer: "Dr. Sunita Tarot",
      title: "Venus-Mars Synastry: Is your relationship soulbound?",
      views: "22.8K",
      likes: 2100,
      comments: 310,
      tag: "Synastry",
      bgGradient: "from-amber-950 via-purple-950 to-slate-950",
      quote: "Check your 7th house Venus placement today to unlock romantic alignment."
    },
    {
      id: "p3",
      astrologer: "Aira Western Astro",
      title: "Mercury Retrograde Survival Guide 2026",
      views: "9.5K",
      likes: 890,
      comments: 92,
      tag: "Transits",
      bgGradient: "from-indigo-950 via-slate-950 to-purple-950",
      quote: "Double-check contracts and back up files before Mercury turns stationary!"
    }
  ];

  const toggleLike = (id: string) => {
    setLikedPosts((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6 animate-fadeIn max-w-4xl mx-auto">
      <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-purple-950 to-indigo-950 border border-purple-800/40 flex items-center justify-between shadow-xl">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-900/80 border border-purple-500/40 text-purple-300 text-xs font-semibold">
            <Radio className="w-3.5 h-3.5 text-amber-400" />
            <span>ASTROVERSE TRANSIT STREAM</span>
          </div>
          <h2 className="text-2xl font-extrabold text-white mt-1">Short-Form Transit Vibe Feed</h2>
          <p className="text-xs text-slate-300">
            Micro-content feed created by top astrologers for daily viral engagement.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {streamPosts.map((post) => {
          const isLiked = likedPosts[post.id];
          return (
            <div
              key={post.id}
              className={`relative h-[480px] rounded-3xl overflow-hidden bg-gradient-to-b ${post.bgGradient} border border-purple-800/40 p-6 flex flex-col justify-between shadow-2xl transition-all hover:border-amber-400/50`}
            >
              <div className="flex items-center justify-between z-10">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-950/80 text-amber-300 border border-purple-700/50">
                  {post.tag}
                </span>
                <span className="text-[10px] font-bold text-slate-300 bg-slate-950/80 px-2 py-0.5 rounded-full">
                  {post.views} Views
                </span>
              </div>

              <div className="space-y-3 z-10">
                <div className="p-4 rounded-2xl bg-slate-950/90 border border-purple-800/40 backdrop-blur-md space-y-2">
                  <div className="flex items-center gap-2">
                    <UserCheck className="w-4 h-4 text-indigo-400" />
                    <span className="text-xs font-bold text-slate-100">{post.astrologer}</span>
                  </div>
                  <h3 className="font-extrabold text-amber-300 text-sm leading-snug">{post.title}</h3>
                  <p className="text-xs text-slate-300 italic">"{post.quote}"</p>
                </div>

                <div className="flex items-center justify-between text-xs pt-1">
                  <button
                    onClick={() => toggleLike(post.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold transition-all ${
                      isLiked ? "bg-red-950/80 text-red-400 border border-red-700/50" : "bg-slate-950/80 text-slate-300"
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isLiked ? "fill-red-400" : ""}`} />
                    <span>{post.likes + (isLiked ? 1 : 0)}</span>
                  </button>

                  <div className="flex items-center gap-1.5 text-slate-300 bg-slate-950/80 px-3 py-1.5 rounded-xl">
                    <MessageSquare className="w-4 h-4 text-purple-400" />
                    <span>{post.comments}</span>
                  </div>

                  <button className="p-2 rounded-xl bg-slate-950/80 text-amber-300 hover:text-white">
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
