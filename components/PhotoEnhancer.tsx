import React, { useState } from 'react';
import { ImageFile } from '../types';
import { enhancePhoto } from '../services/geminiService';
import Card from './Card';
import ImageUpload from './ImageUpload';
import Button from './Button';
import Spinner from './Spinner';
import { Icon } from './Icon';

const PhotoEnhancer: React.FC = () => {
  const [sourceImage, setSourceImage] = useState<ImageFile | null>(null);
  const [enhancedImage, setEnhancedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [enhancementType, setEnhancementType] = useState<'auto' | 'background' | null>(null);

  const handleEnhance = async (type: 'auto' | 'background') => {
    if (!sourceImage) {
      setError('Please upload an image first.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setEnhancedImage(null);
    setEnhancementType(type);

    try {
      const result = await enhancePhoto(sourceImage.file, type);
      setEnhancedImage(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = () => {
    if (!enhancedImage) return;

    const link = document.createElement('a');
    link.href = enhancedImage;

    const mimeType = enhancedImage.match(/data:([a-zA-Z0-9]+\/[a-zA-Z0-9-.+]+).*,.*/)?.[1];
    let extension = 'jpg';
    if (mimeType) {
        if (mimeType.includes('png')) extension = 'png';
        else if (mimeType.includes('jpeg')) extension = 'jpg';
    }

    link.download = `enhanced-image.${extension}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Card
      title="AI Photo Enhancer"
      description="Automatically improve product photos. Enhance brightness and contrast or remove the background with one click."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
        <div className="flex flex-col space-y-4">
          <h3 className="text-lg font-semibold text-white">1. Upload Photo</h3>
          <ImageUpload onImageUpload={setSourceImage} clearable={true} onClear={() => { setSourceImage(null); setEnhancedImage(null); }} />
          {sourceImage && (
            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <Button onClick={() => handleEnhance('auto')} disabled={isLoading} className="w-full justify-center">
                {isLoading && enhancementType === 'auto' ? <Spinner /> : <Icon name="sparkles" className="h-5 w-5 mr-2" />}
                Auto Enhance
              </Button>
              <Button onClick={() => handleEnhance('background')} disabled={isLoading} variant="secondary" className="w-full justify-center">
                {isLoading && enhancementType === 'background' ? <Spinner /> : <Icon name="scissors" className="h-5 w-5 mr-2" />}
                Remove Background
              </Button>
            </div>
          )}
        </div>
        <div className="flex flex-col space-y-4">
          <h3 className="text-lg font-semibold text-white">2. View Result</h3>
          <div className="w-full aspect-square bg-gray-800 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-600">
            {isLoading ? (
              <div className="text-center">
                <Spinner size="lg" />
                <p className="mt-2 text-gray-400">Enhancing your image...</p>
              </div>
            ) : enhancedImage ? (
              <img src={enhancedImage} alt="Enhanced product" className="max-w-full max-h-full object-contain rounded-lg" />
            ) : (
              <div className="text-center text-gray-500">
                <Icon name="image" className="mx-auto h-12 w-12" />
                <p>Your enhanced image will appear here</p>
              </div>
            )}
          </div>
          {enhancedImage && !isLoading && (
            <Button onClick={handleDownload} variant="secondary" className="w-full justify-center mt-2">
                <Icon name="download" className="h-5 w-5 mr-2" />
                Download Image
            </Button>
          )}
          {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
        </div>
      </div>
    </Card>
  );
};

export default PhotoEnhancer;