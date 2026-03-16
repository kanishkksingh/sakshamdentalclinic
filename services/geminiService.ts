import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const sendMessageToGemini = async (message: string, history: { role: string, parts: { text: string }[] }[]): Promise<string> => {
  try {
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: `You are the virtual assistant for Saksham Dentist Clinic. 
        Your tone is warm, professional, reassuring, and premium.
        You can help with:
        1. Explaining dental procedures (Teeth Cleaning, Whitening, Aligners, Veneers).
        2. General dental hygiene advice.
        3. Scheduling information (encourage them to book instantly via WhatsApp: +91 94157 95878).
        
        Do not give specific medical diagnoses. Always advise visiting the clinic for a checkup.
        Keep responses concise (under 100 words) unless asked for details.`,
        temperature: 0.7,
      },
      history: history.map(h => ({
        role: h.role,
        parts: h.parts
      }))
    });

    const result = await chat.sendMessage({ message });
    return result.text || "I'm sorry, I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};