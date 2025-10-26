// Fix: Implemented all Gemini API service functions.
import { GoogleGenAI, Modality, Part } from "@google/genai";

// Helper function to convert a File object to a base64 string
const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve((reader.result as string).split(',')[1]);
        reader.onerror = (error) => reject(error);
    });
};

// Helper function to convert File to a GenerativePart
const fileToGenerativePart = async (file: File): Promise<Part> => {
    const base64Data = await fileToBase64(file);
    return {
        inlineData: {
            mimeType: file.type,
            data: base64Data,
        },
    };
};

// Helper function to convert a data URL to a GenerativePart
export const dataUrlToGenerativePart = async (dataUrl: string): Promise<Part> => {
    const response = await fetch(dataUrl);
    const blob = await response.blob();
    const reader = new FileReader();
    return new Promise((resolve, reject) => {
        reader.onloadend = () => {
            const base64data = (reader.result as string).split(',')[1];
            resolve({
                inlineData: {
                    mimeType: blob.type,
                    data: base64data
                }
            });
        };
        reader.onerror = reject;
        reader.readAsDataURL(blob);
    });
};

const getAi = () => new GoogleGenAI({ apiKey: process.env.API_KEY });


export const enhancePhoto = async (imageFile: File, type: 'auto' | 'background'): Promise<string> => {
    const ai = getAi();
    const imagePart = await fileToGenerativePart(imageFile);
    let prompt;
    if (type === 'auto') {
        prompt = 'Enhance this product photograph for an e-commerce listing. Improve lighting, contrast, and color balance to make it look professional and appealing. Do not add or remove any elements from the original image.';
    } else {
        prompt = 'Remove the background from this product photograph, leaving only the main product on a transparent background.';
    }

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: { parts: [imagePart, { text: prompt }] },
        config: {
            responseModalities: [Modality.IMAGE],
        },
    });

    const firstPart = response.candidates?.[0]?.content?.parts?.[0];
    if (firstPart && firstPart.inlineData) {
        const mimeType = firstPart.inlineData.mimeType;
        const base64Data = firstPart.inlineData.data;
        return `data:${mimeType};base64,${base64Data}`;
    }
    throw new Error('Failed to enhance photo. No image data returned.');
};

export const generateMockup = async (productImageFile: File, scenePrompt: string): Promise<string> => {
    const ai = getAi();
    const imagePart = await fileToGenerativePart(productImageFile);
    const textPrompt = `Place the following product image into this scene: "${scenePrompt}". The product image has a transparent background. Make the final image look photorealistic.`;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: { parts: [imagePart, { text: textPrompt }] },
        config: {
            responseModalities: [Modality.IMAGE],
        },
    });

    const firstPart = response.candidates?.[0]?.content?.parts?.[0];
    if (firstPart && firstPart.inlineData) {
        const mimeType = firstPart.inlineData.mimeType;
        const base64Data = firstPart.inlineData.data;
        return `data:${mimeType};base64,${base64Data}`;
    }
    throw new Error('Failed to generate mockup. No image data returned.');
};

export const generateAltText = async (imageFile: File): Promise<string> => {
    const ai = getAi();
    const imagePart = await fileToGenerativePart(imageFile);
    const prompt = 'Generate a concise, SEO-friendly alt text description for this product image. Focus on what the product is, its main features, and any important visual details. Do not use phrases like "Image of" or "A photo of".';

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: { parts: [imagePart, { text: prompt }] },
    });

    return response.text;
};

export const analyzeCompetition = async (userImagePart: Part, competitorImageParts: Part[]): Promise<string> => {
    const ai = getAi();
    const prompt = `
As an expert e-commerce visual strategist, analyze the provided product images. 
The VERY FIRST image is my product. The subsequent images are from my top competitors.

Provide a detailed visual analysis and actionable feedback for my product image. Structure your response in Markdown format with the following sections:

### Overall Impression
Give a brief, high-level summary of how my image compares to the competition.

### Strengths
Identify 2-3 specific aspects where my product photo excels. (e.g., lighting, clarity, composition).

### Areas for Improvement
Identify 2-3 key areas where my product photo is weaker than the competitors. Be specific. (e.g., "Competitor A's use of a lifestyle context makes the product more relatable," or "Competitor C's image has better color accuracy.")

### Actionable Recommendations
Provide a bulleted list of 3-5 concrete, actionable steps I can take to improve my product photography to better compete with these examples.
    `;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-pro',
        contents: { parts: [userImagePart, ...competitorImageParts, { text: prompt }] }
    });
    
    return response.text;
};

export const generateVideoMockup = async (
    productImageFile: File, 
    scenePrompt: string, 
    onProgress: (message: string) => void
): Promise<string> => {
    onProgress('Initializing video generation...');
    const ai = getAi();

    const base64Image = await fileToBase64(productImageFile);

    let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: `Create a short, photorealistic video of the following product in a dynamic scene. Scene description: "${scenePrompt}". The product should be the central focus.`,
        image: {
            imageBytes: base64Image,
            mimeType: productImageFile.type,
        },
        config: {
            numberOfVideos: 1,
            resolution: '720p',
            aspectRatio: '16:9',
        }
    });

    onProgress('Video generation started. This may take a few minutes...');
    let pollCount = 0;
    while (!operation.done) {
        pollCount++;
        await new Promise(resolve => setTimeout(resolve, 10000));
        onProgress(`Checking status... (Attempt ${pollCount})`);
        operation = await ai.operations.getVideosOperation({ operation: operation });
    }

    onProgress('Video generation complete! Fetching video...');
    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
    if (!downloadLink) {
        throw new Error('Video generation failed or returned no URI.');
    }

    const videoResponse = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
    if (!videoResponse.ok) {
        throw new Error(`Failed to fetch video file: ${videoResponse.statusText}`);
    }
    const videoBlob = await videoResponse.blob();
    
    return URL.createObjectURL(videoBlob);
};
