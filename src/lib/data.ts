"use server";

import { auth } from "@clerk/nextjs/server";
import { prisma } from "./prisma";

// 1. Dashboard Main Stats (Fake Data)
export async function getDashboardStats() {
  return {
    total: 45230, 
    monthly: 12400,
  };
}

// 2. Dashboard Pie Chart Stats (Fake Data)
export async function getCategoryStats() {
  return [
    { name: 'Food', value: 4000 },
    { name: 'Travel', value: 3000 },
    { name: 'Shopping', value: 2000 },
    { name: 'Bills', value: 3400 },
  ];
}

// 3. Analytics Page Data (Fake Data)
// Isse "auth is not defined" wala error pakka chala jayega
export async function getAnalyticsData() {
  const { userId } = await auth();
  if (!userId) return [];

  const expenses = await prisma.expense.findMany({
    where: { userId },
  });

  // Category wise group karne ka logic
  const grouped = expenses.reduce((acc: any, curr: any) => {
    const existing = acc.find((item: any) => item.name === curr.category);
    if (existing) {
      existing.value += curr.amount;
    } else {
      acc.push({ name: curr.category, value: curr.amount });
    }
    return acc;
  }, []);

  return grouped;
}

// 4. Recent Expenses (Fake Data)
export async function getRecentExpenses() {
  return [
    { id: "1", description: "Starbucks Coffee", amount: 450, category: "Food", createdAt: new Date() },
    { id: "2", description: "Uber Ride", amount: 200, category: "Travel", createdAt: new Date() },
    { id: "3", description: "Zomato Dinner", amount: 800, category: "Food", createdAt: new Date() },
  ];
}