
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateDailyLoveNote = async () => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "Write a unique, deeply poetic daily love letter to my girlfriend. Context: We are Grade 10 students living with our parents. The letter should be innocent, sweet, and incredibly romantic. STRICTLY avoid any mention of coffee, alcohol, driving, or living together. Use evocative language about school hallways, shared notes, the moon, rainy days, or the feeling of seeing her in the crowd. DO NOT mention her name 'Nusba' in the text of the letter. Maximum 60 words. Make it feel like a soul-stirring boost for her day.",
      config: {
        temperature: 0.9,
      }
    });
    return response.text || "Every time I see you in the hallways, my world stops. You are the brightest star in my sky.";
  } catch (error) {
    console.error("Error generating note:", error);
    const defaults = [
      "You are the poem I never knew how to write. Even in the busiest school days, my heart only beats for you.",
      "Just a reminder that you are the most beautiful part of my reality. I am so lucky to walk this journey with you.",
      "Your laugh is my favorite melody. I promise to cherish every small moment we share together, always."
    ];
    return defaults[Math.floor(Math.random() * defaults.length)];
  }
};
