"use client"
import { useState } from "react";
import { useUser } from "@clerk/nextjs";
import { User, Shield, Bell, Moon, Wallet, Target, Trash2, ArrowRight, Save } from "lucide-react";
import { updateMonthlyIncome } from "@/lib/ai-action"; //
import { motion } from "framer-motion";

export default function SettingsPage() {
  const { user } = useUser();
  const [income, setIncome] = useState(17820); // Default from user data
  const [goal, setGoal] = useState(5000); // User savings goal
  const [isSaving, setIsSaving] = useState(false);

const handleUpdate = async () => {
  setIsSaving(true);
  const result = await updateMonthlyIncome(Number(income));
  
  if (result.success) {
    alert("✅ Salary Updated! Dashboard par balance change ho jayega.");
  } else {
    alert("❌ Kuch error aaya hai. Console check karein.");
  }
  setIsSaving(false);
};
  return (
    <div className="p-4 lg:p-12 min-h-screen bg-[#05070a] text-white">
      <div className="max-w-5xl mx-auto space-y-12">
        
        {/* Header with Save Button */}
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-bold tracking-tighter uppercase italic">Settings</h1>
            <p className="text-zinc-500 text-sm">Personalize your Nexus AI experience.</p>
          </div>
          <button 
            onClick={handleUpdate}
            disabled={isSaving}
            className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-2xl flex items-center gap-2 font-bold transition-all disabled:opacity-50 shadow-lg shadow-blue-600/20"
          >
            {isSaving ? "Saving..." : <><Save className="w-5 h-5" /> Save Changes</>}
          </button>
        </div>

        {/* Profile Card Section */}
        <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 backdrop-blur-md flex flex-col md:flex-row items-center gap-8">
          <div className="w-24 h-24 rounded-full border-2 border-blue-500 p-1">
             <img src={user?.imageUrl} alt="profile" className="rounded-full w-full h-full object-cover" />
          </div>
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-2xl font-bold uppercase italic">{user?.fullName || "Shubham"}</h2>
            <p className="text-zinc-500 text-sm">{user?.primaryEmailAddress?.emailAddress}</p>
            <div className="mt-3 flex gap-2 justify-center md:justify-start">
              <span className="px-3 py-1 bg-blue-600/10 text-blue-400 text-[10px] font-black uppercase rounded-full border border-blue-600/20">Premium</span>
              <span className="px-3 py-1 bg-white/5 text-zinc-500 text-[10px] font-black uppercase rounded-full border border-white/10">v1.0.4</span>
            </div>
          </div>
        </div>

        {/* Core Features: Financial Config */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Monthly Income Setting */}
          <div className="bg-[#0d0f14] border border-white/5 p-8 rounded-[2rem] space-y-6 group hover:border-blue-500/30 transition-all">
            <div className="flex items-center gap-3 text-blue-400">
              <Wallet className="w-6 h-6" />
              <h3 className="font-bold uppercase text-xs tracking-[0.2em]">Monthly Income</h3>
            </div>
            <div className="space-y-4">
              <p className="text-xs text-zinc-500">Set your fixed monthly take-home salary.</p>
              <input 
                type="number"
                value={income}
                onChange={(e) => setIncome(Number(e.target.value))}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-blue-500 text-2xl font-black italic text-blue-500 transition-all"
              />
            </div>
          </div>

          {/* Savings Goal Setting */}
          <div className="bg-[#0d0f14] border border-white/5 p-8 rounded-[2rem] space-y-6 group hover:border-purple-500/30 transition-all">
            <div className="flex items-center gap-3 text-purple-400">
              <Target className="w-6 h-6" />
              <h3 className="font-bold uppercase text-xs tracking-[0.2em]">Savings Target</h3>
            </div>
            <div className="space-y-4">
              <p className="text-xs text-zinc-500">How much do you want to save this month?</p>
              <input 
                type="number"
                value={goal}
                onChange={(e) => setGoal(Number(e.target.value))}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-purple-500 text-2xl font-black italic text-purple-500 transition-all"
              />
            </div>
          </div>
        </div>

        {/* Secondary Settings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-8 bg-white/5 rounded-[2rem] border border-white/10 flex items-center justify-between group cursor-pointer">
            <div className="flex items-center gap-6">
              <Moon className="w-6 h-6 text-zinc-500 group-hover:text-blue-400" />
              <div>
                <h4 className="font-bold text-xs uppercase text-zinc-200">Dark Appearance</h4>
                <p className="text-[10px] text-zinc-500 uppercase">Always On (Default)</p>
              </div>
            </div>
            <div className="w-12 h-6 bg-blue-600 rounded-full flex items-center px-1 shadow-[0_0_10px_#2563eb]">
               <div className="w-4 h-4 bg-white rounded-full ml-auto" />
            </div>
          </div>

          <div className="p-8 bg-white/5 rounded-[2rem] border border-white/10 flex items-center justify-between group cursor-pointer">
            <div className="flex items-center gap-6">
              <Bell className="w-6 h-6 text-zinc-500 group-hover:text-blue-400" />
              <div>
                <h4 className="font-bold text-xs uppercase text-zinc-200">Expense Alerts</h4>
                <p className="text-[10px] text-zinc-500 uppercase">Enabled</p>
              </div>
            </div>
            <div className="w-12 h-6 bg-white/10 rounded-full flex items-center px-1">
               <div className="w-4 h-4 bg-zinc-700 rounded-full" />
            </div>
          </div>
        </div>

        {/* Data Security Section */}
        <div className="p-8 border border-red-500/10 bg-red-500/[0.02] rounded-[2rem] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <h3 className="text-red-500 font-black uppercase text-[10px] tracking-[0.3em]">Danger Zone</h3>
            <p className="text-zinc-600 text-xs">Purge all PostgreSQL transaction history permanently.</p>
          </div>
          <button className="flex items-center gap-2 border border-red-500/20 hover:bg-red-500 text-red-500 hover:text-white px-8 py-3 rounded-2xl transition-all text-xs font-bold uppercase tracking-tighter">
            <Trash2 className="w-4 h-4" /> Reset Database
          </button>
        </div>

      </div>
    </div>
  );
}