
import type { AspectRatio } from '../types';

export async function generateImagesFromPrompt(
    prompt: string, 
    aspectRatio: AspectRatio
): Promise<string[]> {
    try {
        const response = await fetch('/.netlify/functions/generate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ prompt, aspectRatio }),
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || `Request failed with status ${response.status}`);
        }

        const data = await response.json();
        
        if (!data.images || !Array.isArray(data.images)) {
            throw new Error("No images were returned from the server.");
        }

        return data.images;

    } catch (error) {
        console.error("Failed to generate images:", error);
        const userMessage = error instanceof Error ? error.message : "An unknown error occurred.";
        throw new Error(userMessage);
    }
}
