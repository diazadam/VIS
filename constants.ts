import { Tab } from './types';

export const TABS: Tab[] = [
  { id: 'enhancer', name: 'AI Photo Enhancer' },
  { id: 'mockups', name: 'Mockup Generator' },
  { id: 'analysis', name: 'Competition Analysis' },
  { id: 'alt-text', name: 'Alt Text Generator' },
];

export const MODELS = {
  image: 'gemini-2.5-flash-image', // For image generation/editing
  pro: 'gemini-2.5-pro',         // For complex reasoning and analysis
  flash: 'gemini-2.5-flash',       // For fast, general-purpose tasks like alt text
};
