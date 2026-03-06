import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import PremiumAnalytics from "@/components/dashboard/PremiumAnalytics";

export default async function AnalyticsPage() {
  const { userId } = await auth();
  if (!userId) return null;

  // 1. Database se Income Config aur Expenses fetch karein
  const config = await prisma.userConfig.findUnique({ where: { userId } });
  const monthlySalary = config?.monthlyIncome || 17820; // Default salary

  const allExpenses = await prisma.expense.findMany({ where: { userId } });

  // 2. Data ko Chart format (JSON) mein badlein
  const chartData = allExpenses.reduce((acc: any, curr: any) => {
    const existing = acc.find((item: any) => item.name === curr.category);
    if (existing) {
      existing.value += curr.amount;
    } else {
      acc.push({ name: curr.category, value: curr.amount });
    }
    return acc;
  }, []);

  const totalSpent = allExpenses.reduce((acc, curr) => acc + curr.amount, 0);
  const currentBalance = monthlySalary - totalSpent;

  return (
    <div className="bg-[#05070a] min-h-screen">
      {/* Component ko data pass karein */}
      <PremiumAnalytics 
        initialData={chartData} 
        balance={currentBalance} 
        salary={monthlySalary} 
      />
    </div>
  );
}