
import { GoogleGenAI } from "@google/genai";
import type { AspectRatio } from '../types';

export async function generateImagesFromPrompt(
    prompt: string, 
    aspectRatio: AspectRatio, 
    onImageGenerated: (imageUrl: string) => void
): Promise<void> {
    if (!process.env.API_KEY) {
        throw new Error("API_KEY environment variable not set.");
    }

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    try {
        const generationPromises = Array(4).fill(null).map(() => 
            ai.models.generateContent({
                model: 'gemini-2.5-flash-image',
                contents: {
                    parts: [{ text: prompt }],
                },
                config: {
                    imageConfig: {
                        aspectRatio: aspectRatio,
                    },
                },
            })
        );

        // Await all promises. If any fails, this will throw an error and be caught below.
        const responses = await Promise.all(generationPromises);

        let imagesFound = 0;
        for (const response of responses) {
            const imagePart = response.candidates?.[0]?.content?.parts?.find(part => part.inlineData);
            if (imagePart && imagePart.inlineData) {
                const imageUrl = `data:image/png;base64,${imagePart.inlineData.data}`;
                onImageGenerated(imageUrl);
                imagesFound++;
            }
        }

        if (imagesFound === 0) {
             throw new Error("The API returned a response, but it contained no valid image data.");
        }

    } catch (error) {
        console.error("Gemini API call failed:", error);
        
        let userMessage = "An unknown error occurred during image generation.";
        if (error instanceof Error) {
            if (error.message.includes("PERMISSION_DENIED")) {
                userMessage = "API Permission Denied. Please check if your API key is correct and has the necessary permissions enabled.";
            } else if (error.message.includes("API key not valid")) {
                 userMessage = "Invalid API Key. Please verify your API key and try again.";
            } else {
                userMessage = error.message;
            }
        }
        
        throw new Error(userMessage);
    }
}
