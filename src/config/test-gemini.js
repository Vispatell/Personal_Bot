import { GoogleGenAI } from "@google/genai";

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const SYSTEM_PROMPT = import.meta.env.VITE_VISHV_SYSTEM_PROMPT;
const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

async function main(prompt) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",

    contents: [
      {
        role: "model",
        parts: [
          {
            text: SYSTEM_PROMPT,
          },
        ],
      },

      {
        role: "user",
        parts: [{ text: prompt }],
      },
    ],
  });

  const text = response.candidates?.[0]?.content?.parts?.[0]?.text || "";

  return text;
}

export default main;
