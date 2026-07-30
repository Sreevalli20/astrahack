// src/components/proto/LiveCallRoomView.tsx
import React, { useState, useEffect } from "react";
import { Phone, PhoneOff, Mic, MicOff, Video, VideoOff, MessageSquare, Send, Sparkles } from "lucide-react";
import { Astrologer } from "../../types";

interface LiveCallRoomViewProps {
  astrologer: Astrologer;
  onEndCall: () => void;
}

export const LiveCallRoomView: React.FC<LiveCallRoomViewProps> = ({ astrologer, onEndCall }) => {
  const [callDurationSeconds, setCallDurationSeconds] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [chatMessages, setChatMessages] = useState([
    { author: astrologer.name, text: "Namaste! I am reviewing your Kundli chart right now. What key life area should we focus on today?" }
  ]);
  const [chatInput, setChatInput] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      setCallDurationSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const handleSendChat = () => {
    if (!chatInput.trim()) return;
    setChatMessages([...chatMessages, { author: "You", text: chatInput }]);
    setChatInput("");
  };

  const currentCost = Math.ceil((callDurationSeconds || 1) / 60) * astrologer.perMinuteRate;

  return (
    <div className="space-y-6 animate-fadeIn max-w-4xl mx-auto">
      {/* Call Header */}
      <div className="p-4 sm:p-6 rounded-3xl bg-slate-900/90 border border-purple-900/40 flex items-center justify-between shadow-xl">
        <div className="flex items-center gap-3">
          <img src={astrologer.avatar} alt="" className="w-12 h-12 rounded-2xl object-cover ring-2 ring-amber-400" />
          <div>
            <h3 className="font-extrabold text-white text-base">{astrologer.name}</h3>
            <span className="text-xs text-amber-300 font-semibold">{astrologer.title}</span>
          </div>
        </div>

        <div className="text-right">
          <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800/50">
            {formatTime(callDurationSeconds)}
          </span>
          <span className="text-xs text-slate-400 block mt-1">₹{currentCost} charged</span>
        </div>
      </div>

      {/* Main Call Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Video Frame (2 cols) */}
        <div className="lg:col-span-2 relative h-[380px] rounded-3xl overflow-hidden bg-slate-950 border border-purple-800/40 shadow-2xl flex flex-col justify-between p-6">
          <img src={astrologer.avatar} alt="" className="absolute inset-0 w-full h-full object-cover opacity-30 blur-sm" />

          <div className="relative z-10 flex justify-between items-center">
            <span className="px-3 py-1 rounded-full bg-red-600 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-md">
              <span className="w-2 h-2 rounded-full bg-white animate-ping" />
              LIVE 1-ON-1 CONSULTATION
            </span>
            <span className="text-xs text-slate-300 bg-slate-950/80 px-3 py-1 rounded-full">
              HD Encrypted Room
            </span>
          </div>

          <div className="relative z-10 text-center space-y-2 my-auto">
            <img src={astrologer.avatar} alt="" className="w-24 h-24 rounded-full object-cover mx-auto ring-4 ring-amber-400/80 shadow-2xl" />
            <p className="text-xs text-amber-300 font-semibold">Speaking with {astrologer.name}...</p>
          </div>

          {/* Bottom Call Controls */}
          <div className="relative z-10 flex items-center justify-center gap-4 pt-2">
            <button
              onClick={() => setIsMuted(!isMuted)}
              className={`p-3.5 rounded-2xl transition-all ${isMuted ? "bg-red-600 text-white" : "bg-slate-900 text-slate-200"}`}
            >
              {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            </button>

            <button
              onClick={() => setIsVideoOn(!isVideoOn)}
              className={`p-3.5 rounded-2xl transition-all ${!isVideoOn ? "bg-red-600 text-white" : "bg-slate-900 text-slate-200"}`}
            >
              {!isVideoOn ? <VideoOff className="w-5 h-5" /> : <Video className="w-5 h-5" />}
            </button>

            <button
              onClick={onEndCall}
              className="px-6 py-3.5 rounded-2xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow-lg transition-all flex items-center gap-2"
            >
              <PhoneOff className="w-5 h-5" />
              <span>End Consultation</span>
            </button>
          </div>
        </div>

        {/* Right Call Chat */}
        <div className="p-6 rounded-3xl bg-slate-900/90 border border-purple-900/40 space-y-4 shadow-xl flex flex-col justify-between h-[380px]">
          <h4 className="text-xs font-bold uppercase tracking-wider text-purple-400 flex items-center gap-1.5">
            <MessageSquare className="w-4 h-4" /> Consultation Chat Notes
          </h4>

          <div className="flex-1 overflow-y-auto space-y-2 pr-1 scrollbar-thin">
            {chatMessages.map((m, idx) => (
              <div key={idx} className="p-2.5 rounded-xl bg-slate-950 border border-purple-900/30 text-xs">
                <span className="font-bold text-amber-300 block text-[10px]">{m.author}</span>
                <span className="text-slate-200">{m.text}</span>
              </div>
            ))}
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendChat()}
              placeholder="Send message during call..."
              className="flex-1 px-3 py-2 rounded-xl bg-slate-950 border border-purple-800/50 text-slate-100 text-xs focus:outline-none"
            />
            <button
              onClick={handleSendChat}
              className="px-3 py-2 rounded-xl bg-purple-600 text-white font-bold text-xs"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
