"use client"
import { motion } from "framer-motion";

export default function StatsGrid({ totalBalance, monthlyExpense }: any) {
  const cards = [
    { title: "Current Balance", value: `₹${totalBalance}`, color: "text-blue-500" },
    { title: "Monthly Spending", value: `₹${monthlyExpense}`, color: "text-emerald-500" },
    { title: "AI Health Score", value: "85/100", color: "text-orange-500" }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {cards.map((item, i) => (
        <motion.div
          key={item.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md"
        >
          <p className="text-zinc-500 text-xs font-semibold uppercase">{item.title}</p>
          <h3 className={`text-3xl font-bold mt-2 ${item.color}`}>{item.value}</h3>
        </motion.div>
      ))}
    </div>
  );
}