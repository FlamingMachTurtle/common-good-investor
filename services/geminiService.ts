import { GoogleGenAI, Type } from "@google/genai";
import { PortfolioType } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getCommonGoodAdvice = async (
  finalAmount: number,
  years: number,
  portfolioType: PortfolioType
) => {
  const prompt = `
    The user has simulated an investment plan.
    Projected Wealth: $${finalAmount.toLocaleString()} after ${years} years.
    Portfolio Strategy: ${portfolioType}.

    Context: This app is themed around the University of St. Thomas mission "All for the Common Good".
    We want to show that building wealth isn't just about greed, but about having the capacity to make a difference.

    Task:
    1. Write a short, inspiring message (max 2 sentences) acknowledging their financial discipline and connecting it to the potential for good.
    2. Provide 3 specific, realistic examples of "Common Good" impact they could have with this specific amount of money (e.g., funding scholarships, starting a community garden, micro-loans, sustainable housing support).
    3. Give a "Sustainability Impact Score" from 1-100 based on the portfolio type (Ethical is highest, Aggressive might be lower, Balanced in middle) with a brief 5-word reason.

    Output as JSON.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            message: { type: Type.STRING },
            philanthropyOptions: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            sustainabilityScore: { type: Type.NUMBER },
            scoreReason: { type: Type.STRING }
          }
        }
      }
    });

    return response.text ? JSON.parse(response.text) : null;
  } catch (error) {
    console.error("Error generating impact advice:", error);
    return {
      message: "Build wealth to build a better world.",
      philanthropyOptions: ["Support local education", "Fund community initiatives", "Donate to ethical charities"],
      sustainabilityScore: 80,
      scoreReason: "Standard diversified impact."
    };
  }
};
