import { GoogleGenAI } from "@google/genai";
import type { Handler, HandlerEvent } from "@netlify/functions";

// Define AspectRatio type locally as we can't import it from the frontend
type AspectRatio = "1:1" | "9:16" | "16:9";

const handler: Handler = async (event: HandlerEvent) => {
  // Only allow POST requests
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  const { prompt, aspectRatio } = JSON.parse(event.body || '{}');

  if (!prompt || !aspectRatio) {
    return { statusCode: 400, body: JSON.stringify({ error: 'Missing prompt or aspectRatio' }) };
  }
  
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    return { statusCode: 500, body: JSON.stringify({ error: 'API key not configured on server' }) };
  }

  const ai = new GoogleGenAI({ apiKey });

  try {
    const generationPromises = Array(4).fill(null).map(() =>
      ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: { parts: [{ text: prompt }] },
        config: {
          imageConfig: { aspectRatio: aspectRatio as AspectRatio },
        },
      })
    );

    const responses = await Promise.all(generationPromises);

    const imageUrls: string[] = [];
    for (const response of responses) {
      const imagePart = response.candidates?.[0]?.content?.parts?.find(part => part.inlineData);
      if (imagePart && imagePart.inlineData) {
        imageUrls.push(`data:image/png;base64,${imagePart.inlineData.data}`);
      }
    }

    if (imageUrls.length === 0) {
      throw new Error("API returned responses, but no valid image data was found.");
    }

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ images: imageUrls }),
    };

  } catch (error) {
    console.error("Error in Netlify function calling Gemini:", error);
    const errorMessage = error instanceof Error ? error.message : "An unknown server error occurred.";
    return {
      statusCode: 500,
      body: JSON.stringify({ error: errorMessage }),
    };
  }
};

export { handler };
