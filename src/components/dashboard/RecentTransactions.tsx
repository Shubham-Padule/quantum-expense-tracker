// src/components/RecentTransactions.tsx

import { prisma } from "@/lib/prisma";
import { format } from "date-fns"; // 'npm install date-fns' kar lena

export default async function RecentTransactions() {
  // Database se top 5 latest kharche le rahe hain
  const transactions = await prisma.expense.findMany({
    orderBy: { createdAt: "desc" },
    take: 5,
  });

  return (
    <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
      <h3 className="text-xl font-semibold text-white mb-6">Recent Transactions</h3>
      <div className="space-y-4">
        {transactions.map((t) => (
          <div key={t.id} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all">
            <div>
              <p className="text-zinc-200 font-medium capitalize">{t.description}</p>
              <p className="text-sm text-zinc-500">{t.category} • {format(new Date(t.createdAt), "dd MMM, hh:mm a")}</p>
            </div>
            <div className="text-right">
              <p className="text-blue-400 font-bold">₹{t.amount}</p>
            </div>
          </div>
        ))}
        {transactions.length === 0 && (
          <p className="text-zinc-500 text-center py-4">Abhi tak koi kharcha nahi hai, Shubham!</p>
        )}
      </div>
    </div>
  );
}