
import { GoogleGenAI, Type } from "@google/genai";
import { Product } from "./types";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateStorytelling = async (product: Product): Promise<string> => {
  try {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Write a poetic, luxury-brand storytelling paragraph (approx 60 words) for a jewelry piece called "${product.name}" made of ${product.materials}. It belongs to the "${product.collection}" collection. Focus on craftsmanship, emotion, and heritage. Language: English.`,
      config: {
        temperature: 0.8,
        topP: 0.95,
      },
    });

    return response.text || "Craftsmanship beyond compare, designed for those who seek the extraordinary.";
  } catch (error) {
    console.error("Gemini storytelling error:", error);
    return product.story; // Fallback to hardcoded story
  }
};

export const getAIPoeticHook = async (productName: string): Promise<string> => {
    try {
      const ai = getAI();
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Write a single, very short, sophisticated sentence (max 10 words) that creates a luxury "hook" for a product named "${productName}".`,
      });
      return response.text || "Elegance redefined for the modern age.";
    } catch (e) {
      return "The pinnacle of refined luxury.";
    }
}
