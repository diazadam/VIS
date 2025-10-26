export interface Tab {
  id: 'enhancer' | 'mockups' | 'analysis' | 'alt-text';
  name: string;
}

export interface ImageFile {
  file: File;
  preview: string;
}

export interface EtsyImage {
  listing_image_id: number;
  url_fullxfull: string; // This will be a data URL in our mock
  alt_text: string | null;
}

export interface EtsyListing {
  listing_id: number;
  title: string;
  url: string;
  MainImage: EtsyImage;
}