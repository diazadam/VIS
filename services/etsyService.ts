import { EtsyListing } from '../types';

// Base64 encoded placeholder images (1x1 gray pixels) to avoid external dependencies.
// In a real scenario, these would be actual image URLs.
const MOCK_IMAGE_1 = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAIBAQIBAQICAgICAgICAwUDAwMDAwYEBAMFBwYHBwcGBwcICQsJCAgKCAcHCg0KCgsMDAwMBwkODw0MDgsMDAz/2wBDAQICAgMDAwYDAwYMCAcIDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAz/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAn/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFAEBAAAAAAAAAAAAAAAAAAAAAP/EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhEDEQA/AL+AAf/Z';
const MOCK_IMAGE_2 = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAIBAQIBAQICAgICAgICAwUDAwMDAwYEBAMFBwYHBwcGBwcICQsJCAgKCAcHCg0KCgsMDAwMBwkODw0MDgsMDAz/2wBDAQICAgMDAwYDAwYMCAcIDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAz/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAl/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFAEBAAAAAAAAAAAAAAAAAAAAAP/EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhEDEQA/AKoCA//Z';
const MOCK_IMAGE_3 = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAIBAQIBAQICAgICAgICAwUDAwMDAwYEBAMFBwYHBwcGBwcICQsJCAgKCAcHCg0KCgsMDAwMBwkODw0MDgsMDAz/2wBDAQICAgMDAwYDAwYMCAcIDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAz/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAj/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFAEBAAAAAAAAAAAAAAAAAAAAAP/EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhEDEQA/AHoCA//Z';
const MOCK_IMAGE_4 = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAIBAQIBAQICAgICAgICAwUDAwMDAwYEBAMFBwYHBwcGBwcICQsJCAgKCAcHCg0KCgsMDAwMBwkODw0MDgsMDAz/wBDAQICAgMDAwYDAwYMCAcIDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAz/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAf/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFAEBAAAAAAAAAAAAAAAAAAAAAP/EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhEDEQA/AHICA//Z';


const mockListings: EtsyListing[] = [
  {
    listing_id: 1001,
    title: 'Handmade Rustic Ceramic Coffee Mug',
    url: 'https://www.etsy.com/listing/1001/handmade-rustic-ceramic-coffee-mug',
    MainImage: { listing_image_id: 2001, url_fullxfull: MOCK_IMAGE_1, alt_text: 'A rustic handmade ceramic coffee mug with a blue glaze.' },
  },
  {
    listing_id: 1002,
    title: 'Minimalist Speckled White Pottery Mug',
    url: 'https://www.etsy.com/listing/1002/minimalist-speckled-white-pottery-mug',
    MainImage: { listing_image_id: 2002, url_fullxfull: MOCK_IMAGE_2, alt_text: 'A white pottery mug with black speckles on a clean background.' },
  },
  {
    listing_id: 1003,
    title: 'Large Earth-Tone Stoneware Mug',
    url: 'https://www.etsy.com/listing/1003/large-earth-tone-stoneware-mug',
    MainImage: { listing_image_id: 2003, url_fullxfull: MOCK_IMAGE_3, alt_text: 'A large stoneware mug with green and brown earth tones.' },
  },
  {
    listing_id: 1004,
    title: 'Modern Black Matte Finished Mug',
    url: 'https://www.etsy.com/listing/1004/modern-black-matte-finished-mug',
    MainImage: { listing_image_id: 2004, url_fullxfull: MOCK_IMAGE_4, alt_text: 'A sleek and modern mug with a black matte finish.' },
  },
];

// Simulates calling the Etsy API to get a listing by its URL
export const getListingByUrl = (url: string): Promise<EtsyListing> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // In a real app, you'd parse the listing ID from the URL. Here we just return the first mock listing.
      const listing = mockListings.find(l => url.includes(l.listing_id.toString()));
      if (listing || url) { // Allow any string to succeed for demo purposes
        resolve(listing || mockListings[0]);
      } else {
        reject(new Error('Listing not found.'));
      }
    }, 500);
  });
};

// Simulates calling the Etsy API to find top listings for a keyword
export const findListingsByKeyword = (keyword: string): Promise<EtsyListing[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // In a real app, this would be a true search. Here we just return a few mock competitors.
      // We filter out the first one to simulate not finding the user's own listing in the competition.
      resolve(mockListings.slice(1, 4));
    }, 800);
  });
};