
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    console.warn("API_KEY environment variable not set. Character generation will not work.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const generateCharacterImage = async (prompt: string): Promise<string> => {
    if(!API_KEY) {
        throw new Error("API Key is not configured. Cannot generate characters.");
    }

    const fullPrompt = `A cute, friendly, cartoon character of a ${prompt}. Simple vector illustration style for a kids game, on a plain pastel background. No text or watermarks.`;
    
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: {
                parts: [{ text: fullPrompt }],
            },
        });

        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
                const base64EncodeString: string = part.inlineData.data;
                return `data:image/png;base64,${base64EncodeString}`;
            }
        }
        throw new Error("No image data found in API response.");

    } catch (error) {
        console.error("Error generating character image:", error);
        throw new Error("Failed to generate character. Please try again.");
    }
};
