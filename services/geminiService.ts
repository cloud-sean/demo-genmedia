
import { GoogleGenAI, Modality, GenerateContentConfig, Type } from "@google/genai";
import type { AspectRatio, VideoModel, Theme } from '../types';
import { blobToDataURL } from '../utils/blob';

const IMAGE_MODEL_NAME = 'gemini-2.5-flash-image';
const THEME_MODEL_NAME = 'gemini-flash-lite-latest';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const transformImage = async (
  base64Image: string,
  mimeType: string,
  demographics: string,
  aspectRatio: AspectRatio
): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }

  const prompt = `You are an expert photo editor. Your task is to edit the provided image to appeal to a new target demographic. It is crucial that you preserve the original image's composition, layout, and all core elements. Your modifications should focus *only* on changing the people and the background to match the style and interests of the following demographic: "${demographics}". Do not add, remove, or rearrange objects. The final image should be a seamless edit of the original. The final output must have a ${aspectRatio} aspect ratio. Do not include any text or watermarks in the generated image.`;

  try {
    const config: GenerateContentConfig = {
      responseModalities: [Modality.IMAGE],
    };

    if (aspectRatio !== 'Auto') {
      config.imageConfig = { aspectRatio: aspectRatio };
    }

    const response = await ai.models.generateContent({
      model: IMAGE_MODEL_NAME,
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config,
    });
    
    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData && part.inlineData.mimeType.startsWith('image/')) {
        return part.inlineData.data;
      }
    }

    throw new Error('No image was generated in the API response.');
  } catch (error) {
    console.error("Gemini API call failed:", error);
    throw new Error("Failed to transform image. The model may have refused the request due to safety policies or an internal error.");
  }
};

export const generateVideoFromImage = async (
  base64Image: string,
  tagline: string,
  videoModel: VideoModel
): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }

  const prompt = `Create a short, cinematic video that starts with this image. The video should bring the scene to life, inspired by the tagline: "${tagline}". Animate the person and add subtle motion to the background to create a dynamic and engaging clip.`;

  try {
    let operation = await ai.models.generateVideos({
      model: videoModel,
      prompt: prompt,
      image: {
        imageBytes: base64Image,
        mimeType: 'image/png',
      },
      config: {
        numberOfVideos: 1,
        resolution: '720p',
        aspectRatio: '16:9',
      }
    });

    while (!operation.done) {
      await new Promise(resolve => setTimeout(resolve, 10000));
      operation = await ai.operations.getVideosOperation({ operation: operation });
    }
    
    if (operation.error) {
      throw new Error(`Video generation failed: ${operation.error.message}`);
    }

    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;

    if (!downloadLink) {
      throw new Error('No video download link found in the API response.');
    }

    const videoResponse = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
    if (!videoResponse.ok) {
        throw new Error(`Failed to download video file: ${videoResponse.statusText}`);
    }
    
    const videoBlob = await videoResponse.blob();
    return await blobToDataURL(videoBlob);

  } catch (error) {
    console.error("VEO API call failed:", error);
    if (error instanceof Error) {
        if (error.message.includes("NOT_FOUND") || error.message.includes("404")) {
          throw new Error(`Model '${videoModel}' not found. It might not be enabled for your project or region. Please try the other model option.`);
        }
        throw new Error(`Failed to generate video. ${error.message}`);
    }
    throw new Error("Failed to generate video. An unknown error occurred.");
  }
};

const themeSchema = {
    type: Type.OBJECT,
    properties: {
        'brand-primary': { type: Type.STRING, description: "Primary brand color, e.g., for buttons. Hex code." },
        'brand-secondary': { type: Type.STRING, description: "Secondary brand color, for accents. Hex code." },
        'brand-light': { type: Type.STRING, description: "A lighter shade of the primary color. Hex code." },
        'brand-dark': { type: Type.STRING, description: "A darker shade of the primary color. Hex code." },
        'base-100': { type: Type.STRING, description: "The main background color, usually very light gray or off-white. Hex code." },
        'base-200': { type: Type.STRING, description: "The color for card backgrounds, usually white. Hex code." },
        'base-300': { type: Type.STRING, description: "The color for borders, a bit darker than base-100. Hex code." },
        'text-primary': { type: Type.STRING, description: "The color for main text, usually dark gray or black. Hex code." },
        'text-secondary': { type: Type.STRING, description: "The color for secondary/helper text, usually medium gray. Hex code." },
    },
    required: [
        'brand-primary', 'brand-secondary', 'brand-light', 'brand-dark',
        'base-100', 'base-200', 'base-300', 'text-primary', 'text-secondary'
    ]
};

export const generateThemeFromCompanyName = async (companyName: string): Promise<Theme> => {
    if (!process.env.API_KEY) {
        throw new Error("API_KEY environment variable not set");
    }

    const prompt = `Generate a color palette for a company named '${companyName}'. It is crucial that the 'brand-primary' and 'brand-secondary' colors are selected to form a beautiful and harmonious gradient, as they will be used together in UI elements like buttons and headers. The overall theme should be modern and professional, derived from the company's brand identity, and must ensure excellent contrast and accessibility. Provide the output as a single JSON object with the specified schema.`;

    try {
        const response = await ai.models.generateContent({
            model: THEME_MODEL_NAME,
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: themeSchema,
                systemInstruction: "You are a brand identity and UI/UX design expert. You create beautiful and accessible color palettes for web applications."
            }
        });

        const jsonString = response.text;
        const theme = JSON.parse(jsonString);
        return theme as Theme;

    } catch (error) {
        console.error("Theme generation failed:", error);
        throw new Error("Failed to generate theme. The model may have returned an invalid format or an error occurred.");
    }
};