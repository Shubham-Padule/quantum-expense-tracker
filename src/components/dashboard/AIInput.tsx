"use client"
import { useState } from "react";
import { Sparkles, Send, Loader2, BrainCircuit, Cpu } from "lucide-react";
import { processExpenseWithAI } from "@/lib/ai-action";
import { motion, AnimatePresence } from "framer-motion";

export default function AiInput() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

 const handleSend = async () => {
  setLoading(true);
  const aiResult = await processExpenseWithAI(input); //
  
  if (!aiResult.success && aiResult.message) {
    alert(aiResult.message); // Quota error message yaha dikhega
  } else if (aiResult.success) {
    setInput("");
    router.refresh();
  }
  setLoading(false);
};

  return (
    <div className="relative w-full max-w-3xl mx-auto group">
      {/* 🚀 AI Aura Glow (Visible only when generating) */}
      <AnimatePresence>
        {loading && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-cyan-400 to-purple-600 rounded-[2rem] blur-xl opacity-40 animate-pulse z-0"
          />
        )}
      </AnimatePresence>

      <div className="relative z-10 bg-[#0d0f14]/80 backdrop-blur-2xl border border-white/10 rounded-[2rem] p-1.5 transition-all duration-500 group-focus-within:border-blue-500/50 group-focus-within:shadow-[0_0_30px_rgba(59,130,246,0.1)]">
        
        <div className="flex items-center">
          <div className="pl-5 flex items-center justify-center">
            {loading ? (
              <BrainCircuit className="w-6 h-6 text-blue-400 animate-pulse" />
            ) : (
              <Sparkles className="w-6 h-6 text-zinc-500 group-focus-within:text-blue-400 transition-colors" />
            )}
          </div>

          <input 
            type="text"
            value={input}
            disabled={loading}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder={loading ? "Nexus Neural Engine processing..." : "Describe your expense, Shubham..."}
            className="w-full bg-transparent py-5 px-4 outline-none text-zinc-100 placeholder:text-zinc-600 font-medium italic tracking-tight"
          />

          <button 
            onClick={handleSend}
            disabled={loading || !input.trim()}
            className={`mr-2 p-4 rounded-2xl transition-all duration-500 flex items-center justify-center ${
              loading 
                ? "bg-white/5 text-blue-400 cursor-not-allowed" 
                : "bg-blue-600 text-white hover:bg-blue-500 shadow-lg shadow-blue-600/20 active:scale-95"
            }`}
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Send className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* ⚡ Scanning Progress Bar */}
        <AnimatePresence>
          {loading && (
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-transparent via-blue-400 to-transparent shadow-[0_0_10px_#3b82f6]"
            />
          )}
        </AnimatePresence>
      </div>

      {/* Helper Micro-text */}
      <div className="mt-3 flex justify-between px-6">
        <div className="flex items-center gap-2">
          <Cpu className="w-3 h-3 text-zinc-700" />
          <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest">
            {loading ? "Analyzing Semantics..." : "AI Engine Standby"}
          </p>
        </div>
        <p className="text-[10px] text-zinc-700 italic">Press Enter to Commit</p>
      </div>
    </div>
  );
}