
import { GoogleGenAI } from "@google/genai";

export const getGeminiStrategy = async (gameType: string, balance: number) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    Act as a pro gaming strategist for a high-end online casino platform.
    The player is playing "${gameType}" and has a balance of ${balance}.
    1. Suggest a conservative betting strategy.
    2. Suggest a "high-risk high-reward" move.
    3. Explain the provably fair mechanism for this game briefly.
    Keep it concise and exciting.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.8,
        thinkingConfig: { thinkingBudget: 0 }
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini strategy error:", error);
    return "The stars are cloudy. Trust your gut!";
  }
};
