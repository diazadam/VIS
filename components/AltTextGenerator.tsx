
import React, { useState } from 'react';
import { generateAltText } from '../services/geminiService';
import { ImageFile } from '../types';
import Card from './Card';
import ImageUpload from './ImageUpload';
import Button from './Button';
import Spinner from './Spinner';
import { Icon } from './Icon';

const AltTextGenerator: React.FC = () => {
  const [image, setImage] = useState<ImageFile | null>(null);
  const [altText, setAltText] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!image) {
      setError('Please upload an image first.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setAltText(null);
    setCopied(false);

    try {
      const result = await generateAltText(image.file);
      setAltText(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleCopy = () => {
    if (altText) {
      navigator.clipboard.writeText(altText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <Card
      title="Alt Text Generator"
      description="Instantly create accessibility-compliant and SEO-friendly descriptions for your product images."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
        <div className="flex flex-col space-y-4">
          <h3 className="text-lg font-semibold text-white">1. Upload Photo</h3>
          <ImageUpload onImageUpload={setImage} clearable={true} onClear={() => { setImage(null); setAltText(null); }} />
          {image && (
            <Button onClick={handleGenerate} disabled={isLoading} className="w-full justify-center mt-4">
              {isLoading ? <Spinner /> : <Icon name="text" className="h-5 w-5 mr-2" />}
              Generate Alt Text
            </Button>
          )}
        </div>
        <div className="flex flex-col space-y-4">
          <h3 className="text-lg font-semibold text-white">2. Get Description</h3>
          <div className="w-full min-h-[150px] bg-gray-800 rounded-lg p-4 border border-gray-600 relative">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center h-full">
                <Spinner size="lg" />
              </div>
            ) : altText ? (
                <>
                  <p className="text-gray-200">{altText}</p>
                  <button onClick={handleCopy} className="absolute top-2 right-2 p-2 rounded-md bg-gray-700 hover:bg-gray-600 transition-colors">
                    <Icon name={copied ? 'check' : 'copy'} className="h-5 w-5 text-gray-300" />
                  </button>
                </>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center text-gray-500">
                <Icon name="text" className="mx-auto h-12 w-12" />
                <p>Your generated alt text will appear here</p>
              </div>
            )}
          </div>
          {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
        </div>
      </div>
    </Card>
  );
};

export default AltTextGenerator;
