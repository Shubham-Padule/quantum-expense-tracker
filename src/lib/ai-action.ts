"use server"; // Server-side execution ensure karta hai

import { GoogleGenerativeAI } from "@google/generative-ai";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { prisma } from "./prisma";


const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

// 1. AI se Expense Process karke Save karna
export async function processExpenseWithAI(text: string) {
  try {
    const { userId } = await auth();
    if (!userId) return { success: false, error: "Unauthorized" };

    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" }); // Stable model
    
    const prompt = `Extract info from: "${text}". Return JSON only: {"amount": number, "category": string, "description": string}`;
    const result = await model.generateContent(prompt);
    const data = JSON.parse(result.response.text().replace(/```json|```/g, ""));

    const entry = await prisma.expense.create({
      data: {
        userId,
        amount: data.amount,
        category: data.category,
        description: data.description,
      },
    });

    revalidatePath("/dashboard");
    revalidatePath("/expenses");
    return { success: true, data: entry };
  } catch (error) {
    console.error("AI Action Error:", error);
    return { success: false };
  }
}

// 2. Expense Delete karna
export async function deleteExpense(id: string) {
  try {
    await prisma.expense.delete({
      where: { id }
    });
    revalidatePath("/dashboard");
    revalidatePath("/expenses");
    return { success: true };
  } catch (error) {
    return { success: false };
  }
}

// 3. Monthly Income Update karna (FIXED VERSION)
export async function updateMonthlyIncome(amount: number) {
  try {
    const { userId } = await auth();
    if (!userId) return { success: false, error: "Unauthorized" };

    // Case-sensitive fix: 'userConfig' (lowercase 'u') Prisma client ke liye
    await prisma.userConfig.upsert({
      where: { userId },
      update: { monthlyIncome: amount },
      create: { userId, monthlyIncome: amount },
    });
    
    revalidatePath("/dashboard");
    revalidatePath("/settings");

    // Ye return hona zaroori hai taaki client par 'success' read ho sake
    return { success: true }; 
  } catch (error) {
    console.error("Income Update Error:", error);
    return { success: false };
  }
}