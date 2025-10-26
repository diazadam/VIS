// Fix: Created the Video Mockup Generator component.
import React, { useState, useEffect } from 'react';
import { generateVideoMockup } from '../services/geminiService';
import { ImageFile } from '../types';
import Card from './Card';
import ImageUpload from './ImageUpload';
import Button from './Button';
import Spinner from './Spinner';
import { Icon } from './Icon';

// This is a global object that would be provided in a real environment.
declare global {
  interface Window {
    aistudio: {
      hasSelectedApiKey: () => Promise<boolean>;
      openSelectKey: () => Promise<void>;
    };
  }
}

const VideoMockupGenerator: React.FC = () => {
  const [productImage, setProductImage] = useState<ImageFile | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [generatedVideo, setGeneratedVideo] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [progressMessage, setProgressMessage] = useState('');
  const [apiKeySelected, setApiKeySelected] = useState(false);
  const [checkingApiKey, setCheckingApiKey] = useState(true);

  useEffect(() => {
    const checkKey = async () => {
      if (window.aistudio && await window.aistudio.hasSelectedApiKey()) {
        setApiKeySelected(true);
      }
      setCheckingApiKey(false);
    };
    checkKey();
  }, []);

  const handleSelectKey = async () => {
    await window.aistudio.openSelectKey();
    // Assume selection is successful to avoid race conditions.
    // The user can proceed, and we'll catch auth errors on the API call.
    setApiKeySelected(true);
  };
  
  const handleGenerate = async () => {
    if (!productImage || !prompt) {
      setError('Please upload an image and provide a description for the video scene.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setGeneratedVideo(null);
    setProgressMessage('');

    try {
      const result = await generateVideoMockup(productImage.file, prompt, setProgressMessage);
      setGeneratedVideo(result);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(errorMessage);
      if (errorMessage.includes("Requested entity was not found.")) {
        setError("API Key error. Please re-select your API key.");
        setApiKeySelected(false);
      }
    } finally {
      setIsLoading(false);
      setProgressMessage('');
    }
  };

  if (checkingApiKey) {
    return (
        <Card title="AI Video Mockups" description="Generate dynamic, high-quality video mockups of your products.">
            <div className="mt-8 text-center">
                <Spinner size="lg" />
                <p className="mt-4 text-gray-300">Checking API key status...</p>
            </div>
        </Card>
    );
  }

  if (!apiKeySelected) {
    return (
        <Card title="AI Video Mockups" description="Generate dynamic, high-quality video mockups of your products.">
            <div className="mt-8 text-center p-6 bg-gray-800 rounded-lg">
                <Icon name="video" className="mx-auto h-16 w-16 text-gray-500" />
                <h3 className="mt-4 text-xl font-semibold text-white">API Key Required</h3>
                <p className="mt-2 text-gray-300">Video generation requires a Google AI API key. Please select a key to continue.</p>
                <p className="mt-2 text-sm text-gray-400">
                    For information on billing, please visit <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noopener noreferrer" className="text-brand-primary hover:underline">ai.google.dev/gemini-api/docs/billing</a>.
                </p>
                <Button onClick={handleSelectKey} className="mt-6 mx-auto">
                    Select API Key
                </Button>
            </div>
        </Card>
    );
  }

  return (
    <Card
      title="AI Video Mockups"
      description="Generate dynamic, high-quality video mockups of your products in any setting."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
        <div className="flex flex-col space-y-4">
          <h3 className="text-lg font-semibold text-white">1. Upload Product Photo</h3>
          <p className="text-sm text-gray-400">For best results, use an image with a transparent background.</p>
          <ImageUpload onImageUpload={setProductImage} clearable={true} onClear={() => { setProductImage(null); setGeneratedVideo(null); }} />
          
          <h3 className="text-lg font-semibold text-white mt-4">2. Describe the Video Scene</h3>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., A slow-motion pan around the product on a rotating marble stand with studio lighting."
            className="w-full p-2 bg-gray-800 border border-gray-600 rounded-md focus:ring-brand-primary focus:border-brand-primary text-white"
            rows={3}
          />
          <Button onClick={handleGenerate} disabled={isLoading || !productImage || !prompt} className="w-full justify-center mt-4">
            {isLoading ? <Spinner /> : <Icon name="video" className="h-5 w-5 mr-2" />}
            Generate Video
          </Button>
        </div>
        <div className="flex flex-col space-y-4">
          <h3 className="text-lg font-semibold text-white">3. View Result</h3>
          <div className="w-full aspect-video bg-gray-800 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-600 overflow-hidden">
             {isLoading ? (
              <div className="text-center p-4">
                <Spinner size="lg" />
                <p className="mt-4 font-semibold text-gray-300">Generating your video...</p>
                <p className="mt-2 text-gray-400 text-sm">{progressMessage || "This can take several minutes. Please be patient."}</p>
              </div>
            ) : generatedVideo ? (
              <video src={generatedVideo} controls autoPlay loop className="w-full h-full object-contain" />
            ) : (
              <div className="text-center text-gray-500">
                <Icon name="video" className="mx-auto h-12 w-12" />
                <p>Your generated video will appear here</p>
              </div>
            )}
          </div>
          {generatedVideo && !isLoading && (
            <a href={generatedVideo} download="mockup-video.mp4" className="w-full block">
              <Button variant="secondary" className="w-full justify-center mt-2">
                  <Icon name="download" className="h-5 w-5 mr-2" />
                  Download Video
              </Button>
            </a>
          )}
          {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
        </div>
      </div>
    </Card>
  );
};

export default VideoMockupGenerator;
