// Fix: Defined core TypeScript types for the application.
export interface ImageFile {
  file: File;
  preview: string;
}

export interface Tab {
  id: string;
  name: string;
  component: React.ComponentType;
}

export interface EtsyListingImage {
  listing_image_id: number;
  url_fullxfull: string;
  alt_text: string | null;
}

export interface EtsyListing {
  listing_id: number;
  title: string;
  url: string;
  MainImage: EtsyListingImage;
}
