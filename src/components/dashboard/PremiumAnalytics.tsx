"use client";

import { useState, useEffect } from "react";
import { 
  BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, 
  AreaChart, Area, Cell, PieChart, Pie
} from 'recharts';
import { Activity, Sparkles, Target, Wallet, PieChart as PieIcon, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#10b981', '#f59e0b'];

export default function PremiumAnalytics({ initialData = [], balance = 0, salary = 17820 }: any) {
  const [data, setData] = useState(initialData);

  useEffect(() => {
    setData(initialData);
  }, [initialData]);

  const totalSpent = data.reduce((acc: number, curr: any) => acc + curr.value, 0);
  const topCategory = data.length > 0 ? [...data].sort((a,b) => b.value - a.value)[0] : null;

  // Capital Distribution Data
  const pieData = [
    { name: "Savings", value: balance > 0 ? balance : 0 },
    { name: "Expenses", value: totalSpent }
  ];

  return (
    <div className="p-4 lg:p-12 space-y-10 bg-[#05070a] min-h-screen text-zinc-400 selection:bg-blue-500/30">
      
      {/* 🚀 AI Status Header */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex flex-col gap-2 relative border-l-4 border-blue-600 pl-6"
      >
        <h1 className="text-4xl font-black text-white tracking-tighter uppercase italic leading-none">
          Neural <span className="text-blue-500">Intelligence</span>
        </h1>
        <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.4em]">
          User: Shubham // Spero Healthcare Analytics
        </p>
      </motion.div>

      {/* 📊 Matrix Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white/5 border border-white/10 p-8 rounded-[2.5rem] backdrop-blur-xl group hover:border-blue-500/30 transition-all shadow-xl">
          <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 mb-2 font-black">Capital Flow</p>
          <h3 className="text-3xl font-black text-white italic tracking-tighter">₹{salary.toLocaleString()}</h3>
        </div>
        
        <div className="bg-white/5 border border-white/10 p-8 rounded-[2.5rem] backdrop-blur-xl group hover:border-red-500/30 transition-all shadow-xl">
          <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 mb-2 font-black">System Leakage (Expenses)</p>
          <h3 className="text-3xl font-black text-red-500 italic tracking-tighter">₹{totalSpent.toLocaleString()}</h3>
        </div>

        <div className="bg-blue-600/10 border border-blue-500/20 p-8 rounded-[2.5rem] backdrop-blur-xl relative overflow-hidden shadow-xl">
          <p className="text-[10px] uppercase tracking-[0.2em] text-blue-400 mb-2 font-black">Available Liquidity</p>
          <h3 className="text-3xl font-black text-white italic tracking-tighter">₹{balance.toLocaleString()}</h3>
          <Wallet className="absolute -bottom-4 -right-4 w-16 h-16 opacity-10" />
        </div>
      </div>

      {/* 📈 Charts Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        
        {/* Neon Pie Chart: Expense vs Savings */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-[#0d0f14] border border-white/5 rounded-[3rem] p-10 flex flex-col items-center justify-center shadow-2xl relative"
        >
          <h3 className="text-white font-black flex items-center gap-3 uppercase text-[10px] tracking-[0.3em] mb-6 self-start">
            <PieIcon className="w-4 h-4 text-pink-500" /> Capital Ratio
          </h3>
          <div className="h-[300px] w-full relative flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  innerRadius={90}
                  outerRadius={110}
                  paddingAngle={10}
                  dataKey="value"
                  stroke="none"
                >
                  <Cell fill="#3b82f6" fillOpacity={0.8} /> {/* Savings */}
                  <Cell fill="#ef4444" fillOpacity={0.1} stroke="#ef4444" strokeWidth={1} /> {/* Expenses */}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#05070a', border: '1px solid #27272a', borderRadius: '16px' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute flex flex-col items-center">
              <span className="text-4xl font-black text-white italic tracking-tighter">
                {((balance / salary) * 100).toFixed(0)}%
              </span>
              <span className="text-[8px] text-zinc-500 font-bold uppercase tracking-widest">Net Margin</span>
            </div>
          </div>
        </motion.div>

        {/* Sector Quantum Bar Chart */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-[#0d0f14] border border-white/5 rounded-[3rem] p-10 space-y-8 shadow-2xl"
        >
          <div className="flex justify-between items-center">
            <h3 className="text-white font-black flex items-center gap-3 uppercase text-[10px] tracking-[0.3em]">
              <Target className="w-4 h-4 text-purple-500" /> Sector Quantum
            </h3>
            <span className="text-[10px] font-bold text-purple-400 uppercase italic bg-purple-500/10 px-3 py-1 rounded-full border border-purple-500/20">
              Top: {topCategory?.name || "N/A"}
            </span>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} fontSize={10} tick={{ fill: '#52525b' }} />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.02)' }}
                  contentStyle={{ backgroundColor: '#05070a', border: '1px solid #27272a', borderRadius: '24px' }}
                />
                <Bar dataKey="value" radius={[12, 12, 12, 12]} barSize={50}>
                  {data.map((entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} fillOpacity={0.8} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

    </div>
  );
}