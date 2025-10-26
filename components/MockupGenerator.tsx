import React, { useState } from 'react';
import { generateMockup } from '../services/geminiService';
import { ImageFile } from '../types';
import Card from './Card';
import ImageUpload from './ImageUpload';
import Button from './Button';
import Spinner from './Spinner';
import { Icon } from './Icon';

const MockupGenerator: React.FC = () => {
  const [productImage, setProductImage] = useState<ImageFile | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!productImage || !prompt) {
      setError('Please upload an image and provide a description for the mockup scene.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const result = await generateMockup(productImage.file, prompt);
      setGeneratedImage(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = () => {
    if (!generatedImage) return;

    const link = document.createElement('a');
    link.href = generatedImage;
    
    const mimeType = generatedImage.match(/data:([a-zA-Z0-9]+\/[a-zA-Z0-9-.+]+).*,.*/)?.[1];
    let extension = 'jpg';
    if (mimeType) {
        if (mimeType.includes('png')) extension = 'png';
        else if (mimeType.includes('jpeg')) extension = 'jpg';
    }

    link.download = `mockup.${extension}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  const examplePrompts = [
    "On a wooden table next to a steaming cup of coffee.",
    "In a minimalist, brightly lit studio setting.",
    "On a sandy beach with waves in the background.",
    "On a marble kitchen counter with fresh fruit.",
  ];

  return (
    <Card
      title="AI Mockup Generator"
      description="Create stunning lifestyle and staging photos. Place your product in any scene you can imagine."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
        <div className="flex flex-col space-y-4">
          <h3 className="text-lg font-semibold text-white">1. Upload Product Photo</h3>
          <p className="text-sm text-gray-400">For best results, use an image with a transparent background.</p>
          <ImageUpload onImageUpload={setProductImage} clearable={true} onClear={() => { setProductImage(null); setGeneratedImage(null); }} />
          
          <h3 className="text-lg font-semibold text-white mt-4">2. Describe the Scene</h3>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., On a rustic wooden table, next to a notebook and a steaming cup of coffee."
            className="w-full p-2 bg-gray-800 border border-gray-600 rounded-md focus:ring-brand-primary focus:border-brand-primary text-white"
            rows={3}
          />
           <div className="text-sm text-gray-400">Examples:</div>
          <div className="flex flex-wrap gap-2">
            {examplePrompts.map(p => (
              <button key={p} onClick={() => setPrompt(p)} className="bg-gray-700 text-xs text-gray-200 px-2 py-1 rounded-full hover:bg-gray-600 transition-colors">
                {p}
              </button>
            ))}
          </div>

          <Button onClick={handleGenerate} disabled={isLoading || !productImage || !prompt} className="w-full justify-center mt-4">
            {isLoading ? <Spinner /> : <Icon name="magic" className="h-5 w-5 mr-2" />}
            Generate Mockup
          </Button>
        </div>
        <div className="flex flex-col space-y-4">
          <h3 className="text-lg font-semibold text-white">3. View Result</h3>
          <div className="w-full aspect-square bg-gray-800 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-600">
             {isLoading ? (
              <div className="text-center">
                <Spinner size="lg" />
                <p className="mt-2 text-gray-400">Generating your mockup...</p>
              </div>
            ) : generatedImage ? (
              <img src={generatedImage} alt="Generated mockup" className="max-w-full max-h-full object-contain rounded-lg" />
            ) : (
              <div className="text-center text-gray-500">
                <Icon name="image" className="mx-auto h-12 w-12" />
                <p>Your generated mockup will appear here</p>
              </div>
            )}
          </div>
          {generatedImage && !isLoading && (
            <Button onClick={handleDownload} variant="secondary" className="w-full justify-center mt-2">
                <Icon name="download" className="h-5 w-5 mr-2" />
                Download Mockup
            </Button>
          )}
          {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
        </div>
      </div>
    </Card>
  );
};

export default MockupGenerator;