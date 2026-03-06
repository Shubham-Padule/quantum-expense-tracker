
import { auth } from "@clerk/nextjs/server";
import { format } from "date-fns";
import { Receipt, Tag, IndianRupee, Clock } from "lucide-react";

export default async function ExpensesPage() {
  const { userId } = await auth();
  
  if (!userId) return null;

  // Real database fetch from Postgres
  const expenses = await prisma.expense.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' }
  });

  return (
    // ml-72 ko hataya kyunki hum layout.tsx mein margin handle kar rahe hain
    <div className="p-4 lg:p-8 min-h-screen bg-[#05070a] text-white">
      
      {/* Header with Icon */}
      <div className="mb-10 flex items-center gap-4">
        <div className="bg-blue-600/20 p-4 rounded-2xl">
          <Receipt className="w-8 h-8 text-blue-500" />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight uppercase italic">Transaction History</h1>
          <p className="text-zinc-500 text-sm">Managing {expenses.length} records from your database.</p>
        </div>
      </div>

      {/* Premium Table Container */}
      <div className="bg-[#0d0f14] border border-white/5 rounded-[2rem] overflow-hidden backdrop-blur-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 text-zinc-600 text-[10px] uppercase tracking-[0.2em] font-bold">
                <th className="px-8 py-6">Description</th>
                <th className="px-8 py-6">Category</th>
                <th className="px-8 py-6 text-right">Amount</th>
                <th className="px-8 py-6 text-right">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {expenses.map((item) => (
                <tr key={item.id} className="hover:bg-white/[0.02] transition-all group">
                  <td className="px-8 py-6">
                    <div className="flex flex-col">
                      <span className="text-zinc-200 font-medium capitalize">{item.description}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full text-[11px] text-zinc-400 border border-white/10 w-fit uppercase">
                      <Tag className="w-3 h-3 text-blue-500" />
                      {item.category}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right font-bold text-white text-lg">
                    <span className="text-blue-500 mr-1">₹</span>
                    {item.amount.toLocaleString()}
                  </td>
                  <td className="px-8 py-6 text-right text-zinc-500 text-sm">
                    <div className="flex items-center justify-end gap-2">
                      <Clock className="w-3 h-3" />
                      {format(new Date(item.createdAt), "MMM dd, yyyy")}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Empty State */}
        {expenses.length === 0 && (
          <div className="py-24 text-center space-y-4">
            <div className="bg-white/5 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
              <Receipt className="w-8 h-8 text-zinc-700" />
            </div>
            <p className="text-zinc-500 font-medium">No transactions found, Shubham.</p>
          </div>
        )}
      </div>
    </div>
  );
}