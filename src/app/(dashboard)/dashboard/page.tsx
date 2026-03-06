import AiInput from "@/components/dashboard/AIInput";
import PremiumAnalytics from "@/components/dashboard/PremiumAnalytics"; // Analytics Component
import { Wallet, ArrowUpRight, Clock, Calendar, Edit2, BrainCircuit } from "lucide-react";
import { format } from "date-fns";
import { auth } from "@clerk/nextjs/server";
import { updateMonthlyIncome } from "@/lib/ai-action";
import { prisma } from "@/lib/prisma";

export default async function PremiumDashboard() {
  const { userId } = await auth();
  if (!userId) return null;

  // 1. Database se Configurations fetch karein
  const config = await prisma.userConfig.findUnique({ 
    where: { userId: userId } 
  });
  
  // Default salary ₹17,820 set ki hai
  const monthlySalary = config?.monthlyIncome || 17820; 

  // 2. Analytics ke liye grouped data fetch karein
  const allExpenses = await prisma.expense.findMany({
    where: { userId: userId }
  });

  const chartData = allExpenses.reduce((acc: any, curr: any) => {
    const existing = acc.find((item: any) => item.name === curr.category);
    if (existing) {
      existing.value += curr.amount;
    } else {
      acc.push({ name: curr.category, value: curr.amount });
    }
    return acc;
  }, []);

  // 3. Transactions List (Top 5)
  const latestExpenses = await prisma.expense.findMany({
    where: { userId: userId },
    orderBy: { createdAt: "desc" },
    take: 5,
  });

  // 4. Calculations
  const totalSpent = allExpenses.reduce((acc, curr) => acc + curr.amount, 0);
  const balance = monthlySalary - totalSpent; 
  const savingsPercent = ((balance / monthlySalary) * 100).toFixed(1);

  return (
    <div className="min-h-screen bg-[#05070a] text-zinc-400 p-4 lg:p-8 space-y-8 font-sans">
      
      {/* Header Section */}
      <div className="flex justify-between items-center">
        <div className="relative pl-6">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-12 bg-blue-600 rounded-full shadow-[0_0_20px_#2563eb]" />
          <h1 className="text-3xl font-black text-white tracking-tighter italic uppercase">Nexus AI</h1>
          <p className="text-[10px] text-zinc-500 font-black uppercase tracking-[0.4em]">User: Shubham // System Active</p>
        </div>
        <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-6 py-3 rounded-2xl backdrop-blur-md">
          <Calendar className="w-4 h-4 text-blue-400" />
          <span className="text-sm font-black text-zinc-200 uppercase">{format(new Date(), "MMM dd, yyyy")}</span>
        </div>
      </div>

      {/* Main Grid: Balance & AI Input */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Futuristic Balance Card */}
        <div className="bg-gradient-to-br from-blue-700 via-blue-900 to-[#05070a] p-8 rounded-[2.5rem] text-white relative overflow-hidden group border border-white/10 shadow-2xl">
          <div className="relative z-10 space-y-6">
            <div className="flex justify-between items-start">
              <div className="bg-white/10 p-3 rounded-2xl backdrop-blur-md">
                <Wallet className="w-6 h-6 text-blue-200" />
              </div>
              <div className="text-right">
                <p className="text-[10px] font-black uppercase tracking-widest opacity-50">Liquidity</p>
                <div className="flex items-center justify-end gap-2 text-emerald-400 font-bold italic">
                  <ArrowUpRight className="w-4 h-4" /> {savingsPercent}%
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-5xl font-black italic tracking-tighter drop-shadow-lg">₹{balance.toLocaleString()}</h2>
              <p className="text-[10px] font-black opacity-40 uppercase mt-2 tracking-[0.3em]">Operational Capital</p>
            </div>

            {/* Income Editor */}
            <form action={async (formData) => {
              "use server";
              const newIncome = Number(formData.get("income"));
              await updateMonthlyIncome(newIncome);
            }} className="flex items-center gap-2 bg-black/20 p-2 rounded-xl border border-white/5">
              <input 
                name="income" 
                type="number" 
                placeholder={`Set Capital (Current: ₹${monthlySalary})`}
                className="bg-transparent border-none text-[10px] w-full outline-none text-white font-bold"
              />
              <button type="submit" className="p-1.5 bg-white/10 rounded-lg hover:bg-white/20">
                <Edit2 className="w-3 h-3" />
              </button>
            </form>
          </div>
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-400/10 rounded-full blur-[60px]" />
        </div>

        {/* AI Processing Unit */}
        <div className="lg:col-span-2 relative flex flex-col justify-center bg-[#0d0f14] border border-white/10 p-10 rounded-[2.5rem] backdrop-blur-3xl shadow-2xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse shadow-[0_0_15px_#3b82f6]" />
            <p className="text-white font-black uppercase tracking-[0.3em] text-[10px]">Neural Processor Active</p>
          </div>
          <AiInput />
        </div>
      </div>

      {/* 📊 Analytics Section */}
      <PremiumAnalytics 
        initialData={chartData} 
        balance={balance} 
        salary={monthlySalary} 
      />

      {/* ⚡ Live Postgres Feed */}
      <div className="bg-[#0d0f14]/60 border border-white/5 rounded-[3rem] overflow-hidden shadow-2xl">
        <div className="p-8 flex justify-between items-center border-b border-white/5">
          <h3 className="text-white font-black flex items-center gap-4 uppercase text-[10px] tracking-[0.4em]">
            <div className="w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_10px_#10b981]" />
            System Ledger Feed
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[9px] text-zinc-600 uppercase tracking-[0.3em] bg-black/20">
                <th className="px-10 py-6">Entity</th>
                <th className="px-10 py-6">Classification</th>
                <th className="px-10 py-6">Quantum</th>
                <th className="px-10 py-6 text-right">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {latestExpenses.map((item) => (
                <tr key={item.id} className="group hover:bg-white/[0.02] transition-all">
                  <td className="px-10 py-8 text-zinc-200 font-bold capitalize">{item.description}</td>
                  <td className="px-10 py-8">
                    <span className="px-3 py-1 bg-white/5 rounded-lg text-[9px] border border-white/10 uppercase font-black text-zinc-500">
                      {item.category}
                    </span>
                  </td>
                  <td className="px-10 py-8 text-white font-black text-2xl italic tracking-tighter">₹{item.amount.toLocaleString()}</td>
                  <td className="px-10 py-8 text-[10px] font-bold text-zinc-600 text-right font-mono">
                    {format(new Date(item.createdAt), "HH:mm:ss")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}