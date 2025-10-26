
import React, { useRef, useState } from 'react';
import { ImageFile } from '../types';
import { Icon } from './Icon';

interface ImageUploadProps {
  onImageUpload: (file: ImageFile) => void;
  clearable?: boolean;
  onClear?: () => void;
  hidePreview?: boolean;
}

const ImageUpload: React.FC<ImageUploadProps> = ({ onImageUpload, clearable = false, onClear, hidePreview = false }) => {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const previewUrl = reader.result as string;
        setImagePreview(previewUrl);
        onImageUpload({ file, preview: previewUrl });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImagePreview(null);
    if (fileInputRef.current) {
        fileInputRef.current.value = "";
    }
    if (onClear) onClear();
  };

  const handleContainerClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div
      onClick={handleContainerClick}
      className="relative w-full aspect-square bg-gray-800 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-600 hover:border-brand-primary transition-colors cursor-pointer"
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/png, image/jpeg, image/webp"
        className="hidden"
      />
      {imagePreview && !hidePreview ? (
        <>
          <img src={imagePreview} alt="Preview" className="max-w-full max-h-full object-contain rounded-lg" />
          {clearable && (
             <button onClick={handleClear} className="absolute top-2 right-2 bg-black/50 rounded-full p-1.5 text-white hover:bg-red-500 transition-colors">
                <Icon name="close" className="h-4 w-4" />
             </button>
          )}
        </>
      ) : (
        <div className="text-center text-gray-500">
          <Icon name="upload" className="mx-auto h-12 w-12" />
          <p className="mt-2 text-sm">Click to upload an image</p>
          <p className="text-xs">PNG, JPG, WEBP</p>
        </div>
      )}
    </div>
  );
};

export default ImageUpload;
