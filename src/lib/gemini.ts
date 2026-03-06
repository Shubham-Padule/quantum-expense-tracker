import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY!);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

export async function analyzeExpense(prompt: string) {
  const result = await model.generateContent(`
    Extract expense details from: "${prompt}". 
    Return ONLY JSON: {"amount": number, "category": string, "description": string}.
    Categories: Food, Transport, Rent, Shopping, Entertainment, Others.
  `);
  
  const text = result.response.text().replace(/```json|```/g, "").trim();
  return JSON.parse(text);
}