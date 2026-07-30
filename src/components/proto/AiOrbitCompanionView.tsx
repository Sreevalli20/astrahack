// src/components/proto/AiOrbitCompanionView.tsx
import React, { useState } from "react";
import { Bot, Send, Sparkles, Loader2, Video, ArrowRight, User } from "lucide-react";
import { UserProfile } from "../../types";
import { sendAiOrbitChat } from "../../services/api";
import { PrototypeScreenId } from "../Sidebar";

interface AiOrbitCompanionViewProps {
  currentUser: UserProfile;
  onNavigate: (screen: PrototypeScreenId) => void;
}

export const AiOrbitCompanionView: React.FC<AiOrbitCompanionViewProps> = ({ currentUser, onNavigate }) => {
  const [messages, setMessages] = useState<Array<{ role: "user" | "assistant"; text: string; actions?: string[] }>>([
    {
      role: "assistant",
      text: `Greetings ${currentUser.name}! I am your AstroVerse AI Orbit Companion, powered by Gemini 3.6 Flash. I have loaded your birth chart (${currentUser.sunSign} Sun, ${currentUser.moonSign} Moon, ${currentUser.ascendantSign} Ascendant). How may I illuminate your celestial path today?`,
      actions: ["What does today's transit mean for my career?", "Calculate Synastry with my partner", "Connect with Human Astrologer Acharya Vikram"]
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const newMessages = [...messages, { role: "user" as const, text: query }];
    setMessages(newMessages);
    setInput("");
    setIsLoading(true);

    const response = await sendAiOrbitChat(query, newMessages, currentUser);

    setMessages([
      ...newMessages,
      {
        role: "assistant",
        text: response.reply,
        actions: response.suggestedNextActions
      }
    ]);
    setIsLoading(false);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-purple-950 to-indigo-950 border border-purple-800/40 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-900/80 border border-purple-500/40 text-purple-300 text-xs font-semibold">
            <Bot className="w-3.5 h-3.5 text-amber-400" />
            <span>SERVER-SIDE GEMINI 3.6 FLASH INTEGRATION</span>
          </div>
          <h2 className="text-2xl font-extrabold text-white">AI Orbit Companion</h2>
          <p className="text-xs text-slate-300">
            24/7 Astrological Intelligence trained on Vedic Jyotish & Western Placidus ephemeris logic.
          </p>
        </div>

        <button
          onClick={() => onNavigate("astrologers")}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-purple-600 text-slate-950 font-bold text-xs shadow-md hover:opacity-95 transition-all flex items-center gap-2 shrink-0"
        >
          <Video className="w-4 h-4 text-slate-950" />
          <span>Switch to Human 1-on-1 Call</span>
        </button>
      </div>

      {/* Chat Container */}
      <div className="p-6 rounded-3xl bg-slate-900/90 border border-purple-900/40 space-y-6 shadow-xl flex flex-col h-[520px]">
        {/* Messages List */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-2 scrollbar-thin scrollbar-thumb-purple-950">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex gap-3 text-xs ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {msg.role === "assistant" && (
                <div className="w-8 h-8 rounded-xl bg-purple-950 border border-purple-800 flex items-center justify-center text-amber-400 shrink-0 shadow-sm">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div className={`max-w-[80%] space-y-2`}>
                <div
                  className={`p-4 rounded-2xl leading-relaxed ${
                    msg.role === "user"
                      ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-br-none shadow-md"
                      : "bg-slate-950 text-slate-200 border border-purple-900/40 rounded-bl-none"
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                </div>

                {/* Suggested Action Chips */}
                {msg.actions && msg.actions.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {msg.actions.map((act, aIdx) => (
                      <button
                        key={aIdx}
                        onClick={() => {
                          if (act.includes("Human Astrologer") || act.includes("Connect")) {
                            onNavigate("astrologers");
                          } else if (act.includes("Synastry")) {
                            onNavigate("synastry");
                          } else {
                            handleSend(act);
                          }
                        }}
                        className="px-3 py-1.5 rounded-xl bg-purple-950/80 hover:bg-purple-900 border border-purple-700/50 text-amber-300 text-[11px] font-medium flex items-center gap-1.5 transition-all"
                      >
                        <Sparkles className="w-3 h-3 text-amber-400" />
                        <span>{act}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {msg.role === "user" && (
                <div className="w-8 h-8 rounded-xl bg-indigo-950 border border-indigo-800 flex items-center justify-center text-indigo-300 shrink-0 shadow-sm">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex gap-3 text-xs justify-start items-center">
              <div className="w-8 h-8 rounded-xl bg-purple-950 border border-purple-800 flex items-center justify-center text-amber-400 shrink-0">
                <Loader2 className="w-4 h-4 animate-spin text-amber-400" />
              </div>
              <div className="p-3 rounded-2xl bg-slate-950 border border-purple-900/40 text-slate-400 italic">
                Gemini 3.6 Flash synthesizing planetary aspects...
              </div>
            </div>
          )}
        </div>

        {/* Chat Input Box */}
        <div className="flex items-center gap-2 pt-3 border-t border-purple-900/30">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Ask about your natal chart, transits, career, or synastry..."
            className="flex-1 px-4 py-3 rounded-xl bg-slate-950 border border-purple-800/50 text-slate-100 text-xs focus:outline-none focus:border-amber-400"
          />
          <button
            onClick={() => handleSend()}
            disabled={isLoading || !input.trim()}
            className="px-5 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-purple-600 text-slate-950 font-bold text-xs shadow-md hover:opacity-95 transition-all disabled:opacity-50 flex items-center gap-1.5"
          >
            <span>Ask AI</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
