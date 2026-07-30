// src/components/proto/GuildsCommunityView.tsx
import React, { useState } from "react";
import { Users, Radio, Mic, Heart, Coins, Sparkles, Volume2, MessageSquare, Send, ShieldCheck } from "lucide-react";
import { sampleGuilds } from "../../data/astrologyData";

export const GuildsCommunityView: React.FC = () => {
  const [activeGuild, setActiveGuild] = useState(sampleGuilds[0]);
  const [isJoinedAudio, setIsJoinedAudio] = useState(false);
  const [tipSuccess, setTipSuccess] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [liveChatMessages, setLiveChatMessages] = useState([
    { author: "Karan M.", text: "Dr. Sunita, can you check the 7th house transit for Cancer Moon?", sign: "Cancer" },
    { author: "Ananya S.", text: "Joined! Loving this discussion on Venus-Mars synastry! ✨", sign: "Scorpio" },
    { author: "Rohan V.", text: "Super insightful explanation of Rahu-Ketu axis!", sign: "Gemini" }
  ]);

  const handleSendTip = () => {
    setTipSuccess(true);
    setTimeout(() => setTipSuccess(false), 2500);
  };

  const handleSendChat = () => {
    if (!chatInput.trim()) return;
    setLiveChatMessages([
      ...liveChatMessages,
      { author: "You (Ananya)", text: chatInput, sign: "Scorpio" }
    ]);
    setChatInput("");
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-purple-950 to-indigo-950 border border-purple-800/40 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-400/20 text-indigo-300 text-xs font-semibold border border-indigo-400/30">
            <Radio className="w-3.5 h-3.5 animate-pulse text-amber-400" />
            <span>1-TO-MANY LIVE AUDIO CIRCLES • ASTROVERSE GUILDS</span>
          </div>
          <h2 className="text-2xl font-extrabold text-white mt-1">Live Astrological Audio Guilds</h2>
          <p className="text-xs text-slate-300">
            Astrologers host 1-to-many live audio rooms. 5x higher earnings for astrologers; accessible micro-consultations for seekers.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-bold text-amber-300 bg-slate-950 p-3 rounded-2xl border border-purple-800/40">
          <Users className="w-4 h-4 text-amber-400" />
          <span>896 Active Listeners Across Guilds</span>
        </div>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (1 col): Guild List */}
        <div className="space-y-3">
          <h3 className="font-bold text-slate-200 text-xs uppercase tracking-wider text-purple-400">
            Active Guild Circles
          </h3>
          {sampleGuilds.map((gld) => (
            <div
              key={gld.id}
              onClick={() => {
                setActiveGuild(gld);
                setIsJoinedAudio(false);
              }}
              className={`p-4 rounded-2xl border cursor-pointer transition-all space-y-2 ${
                activeGuild.id === gld.id
                  ? "bg-purple-900/60 border-amber-400 text-white shadow-lg"
                  : "bg-slate-900/80 border-slate-800 text-slate-300 hover:border-purple-800"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-purple-950 text-amber-300 border border-purple-800/50">
                  {gld.category}
                </span>
                {gld.isLiveAudioCircle && (
                  <span className="flex items-center gap-1 text-[10px] font-extrabold text-emerald-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    LIVE ({gld.activeListenersCount})
                  </span>
                )}
              </div>
              <h4 className="font-bold text-sm text-slate-100">{gld.name}</h4>
              <p className="text-xs text-slate-400">Host: {gld.hostAstrologer}</p>
            </div>
          ))}
        </div>

        {/* Right Column (2 cols): Active Live Audio Room */}
        <div className="lg:col-span-2 p-6 rounded-3xl bg-slate-900/90 border border-purple-900/40 space-y-6 shadow-xl">
          {/* Room Banner */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-purple-950 via-slate-950 to-indigo-950 border border-purple-700/50 p-6 space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <img src={activeGuild.hostAvatar} alt="" className="w-12 h-12 rounded-2xl object-cover ring-2 ring-amber-400" />
                <div>
                  <span className="text-[10px] font-bold text-amber-300 uppercase tracking-wider">Host Astrologer</span>
                  <h3 className="font-extrabold text-white text-base">{activeGuild.hostAstrologer}</h3>
                  <p className="text-xs text-slate-300">{activeGuild.name}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsJoinedAudio(!isJoinedAudio)}
                  className={`px-5 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center gap-2 ${
                    isJoinedAudio
                      ? "bg-red-950 text-red-300 border border-red-700/50"
                      : "bg-gradient-to-r from-amber-400 to-purple-600 text-slate-950 shadow-md hover:opacity-95"
                  }`}
                >
                  <Volume2 className="w-4 h-4" />
                  <span>{isJoinedAudio ? "Leave Audio Room" : "Join Audio Room"}</span>
                </button>

                <button
                  onClick={handleSendTip}
                  className="px-4 py-2.5 rounded-xl bg-purple-950 hover:bg-purple-900 text-amber-300 border border-purple-700/50 text-xs font-bold transition-all flex items-center gap-1.5"
                >
                  <Coins className="w-4 h-4 text-amber-400" />
                  <span>{tipSuccess ? "Tip Sent! 🪙" : "Send 50 KP Tip"}</span>
                </button>
              </div>
            </div>

            {/* Audio Wave Visualizer Simulation */}
            {isJoinedAudio && (
              <div className="p-3 rounded-xl bg-slate-950 border border-purple-800/40 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Connected to Live Audio Feed (HD 48kHz)</span>
                </div>
                <div className="flex items-center gap-1">
                  {[40, 75, 30, 90, 60, 80, 45, 95, 50].map((h, i) => (
                    <div
                      key={i}
                      style={{ height: `${h / 4}px` }}
                      className="w-1 bg-amber-400 rounded-full animate-pulse"
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Live Room Audience Chat */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-purple-400 flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5" /> Live Audience Chat
            </h4>

            <div className="p-4 rounded-2xl bg-slate-950 border border-purple-900/30 space-y-3 h-48 overflow-y-auto scrollbar-thin">
              {liveChatMessages.map((msg, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs">
                  <span className="font-bold text-amber-300 shrink-0">{msg.author}:</span>
                  <span className="text-slate-300">{msg.text}</span>
                </div>
              ))}
            </div>

            {/* Chat Input */}
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSendChat()}
                placeholder="Ask host a question in the live audio room..."
                className="flex-1 px-4 py-2.5 rounded-xl bg-slate-950 border border-purple-800/50 text-slate-100 text-xs focus:outline-none focus:border-amber-400"
              />
              <button
                onClick={handleSendChat}
                className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs transition-all"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
