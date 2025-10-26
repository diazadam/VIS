import { GoogleGenAI, Modality, Part } from "@google/genai";
import { MODELS } from "../constants";

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
  throw new Error("API_KEY environment variable not set. Please create a .env file.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const fileToGenerativePart = async (file: File): Promise<Part> => {
  const base64EncodedDataPromise = new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
    reader.readAsDataURL(file);
  });
  return {
    inlineData: {
      data: await base64EncodedDataPromise,
      mimeType: file.type,
    },
  };
};

export const dataUrlToGenerativePart = async (dataUrl: string): Promise<Part> => {
  const [header, base64Data] = dataUrl.split(',');
  const mimeType = header.match(/:(.*?);/)?.[1] || 'image/jpeg';
  return {
    inlineData: {
      data: base64Data,
      mimeType: mimeType,
    },
  };
};


export const enhancePhoto = async (imageFile: File, enhancementType: 'auto' | 'background'): Promise<string> => {
  const imagePart = await fileToGenerativePart(imageFile);
  let promptText: string;

  if (enhancementType === 'auto') {
    promptText = 'Automatically enhance this product photograph to look professional. Improve brightness, contrast, and color balance for a clean, commercial look. Return only the enhanced image.';
  } else {
    promptText = 'Isolate the main product in this image and remove the background completely. Return the product on a transparent background.';
  }
  
  const response = await ai.models.generateContent({
    model: MODELS.image,
    contents: { parts: [imagePart, { text: promptText }] },
    config: {
        responseModalities: [Modality.IMAGE],
    },
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
    }
  }
  throw new Error("No image was generated.");
};

export const generateMockup = async (productImageFile: File, prompt: string): Promise<string> => {
  const imagePart = await fileToGenerativePart(productImageFile);
  const textPart = {
    text: `Place this product into a realistic lifestyle photo based on the following description: "${prompt}". The product should look naturally integrated into the scene. Make the lighting on the product match the scene.`,
  };

  const response = await ai.models.generateContent({
    model: MODELS.image,
    contents: { parts: [imagePart, textPart] },
    config: {
        responseModalities: [Modality.IMAGE],
    },
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
    }
  }
  throw new Error("No mockup image was generated.");
};

export const analyzeCompetition = async (userImagePart: Part, competitorImageParts: Part[]): Promise<string> => {
  const prompt = `
    You are an expert Etsy visual merchandising consultant.
    The first image is from my Etsy listing. The subsequent images are from top-selling competitor listings found on Etsy.

    Please provide a detailed, actionable analysis comparing my photo to the competitors. Focus on what makes the competitor photos successful and how I can improve my own. Structure your feedback into these sections:

    ### Overall Impression & Market Fit
    * First, give a brief, high-level summary. Does my photo look professional and fit in with the top sellers on Etsy for this type of product?

    ### Strengths
    * What are the strongest elements of my photo? What should I keep doing?

    ### Areas for Improvement
    * **Lighting & Color:** Is my lighting flat, harsh, or appealing? Is the color accurate? Compare it to the competitors' use of light (e.g., natural light, soft shadows, vibrant colors).
    * **Composition & Staging:** How is my product framed? Is the angle effective? Analyze the props and background. Competitors often use specific props or lifestyle settings to create a mood. What can I learn from them?
    * **Clarity & Focus:** Is the product sharp and in focus? Are the details clear? Is the background distracting?
    * **Brand Identity & Storytelling:** Does my photo tell a story or convey a brand identity? How does this compare to the feeling evoked by the competitor images?

    ### Actionable Recommendations
    * Provide a numbered list of 3-5 specific, concrete steps I should take to elevate my product photography to the level of these top competitors. For example: "1. Shoot in the morning next to a large window for softer, natural light." or "2. Add a [specific prop like a coffee cup or plant] to create a cozy lifestyle scene."

    Format the entire output in Markdown.
  `;
  
  const response = await ai.models.generateContent({
    model: MODELS.pro,
    contents: { parts: [userImagePart, ...competitorImageParts, { text: prompt }] },
  });

  return response.text;
};

export const generateAltText = async (imageFile: File): Promise<string> => {
  const imagePart = await fileToGenerativePart(imageFile);
  const prompt = "Generate a concise, descriptive, and SEO-friendly alt text for this product image. The alt text should be suitable for an e-commerce website and meet accessibility standards. Focus on the key visual features of the product.";
  
  const response = await ai.models.generateContent({
    model: MODELS.flash,
    contents: { parts: [imagePart, { text: prompt }] },
  });
  
  return response.text.trim();
};