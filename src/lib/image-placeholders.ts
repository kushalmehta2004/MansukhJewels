// Image placeholder generator for development
// These are SVG data URIs that serve as placeholders until real images are added

const generatePlaceholder = (
  width: number,
  height: number,
  bgColor: string,
  textColor: string,
  text: string
) => {
  const svg = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${width}" height="${height}" fill="${bgColor}"/>
      <text x="50%" y="50%" font-family="Georgia, serif" font-size="24" fill="${textColor}" text-anchor="middle" dominant-baseline="middle">
        ${text}
      </text>
    </svg>
  `.trim();
  
  return `data:image/svg+xml;base64,${btoa(svg)}`;
};

// Hero Images
export const HERO_IMAGES = {
  BRIDAL_MODEL: generatePlaceholder(1920, 1080, '#E8D8C8', '#2B2B2B', 'Bridal Model Hero'),
  LUXURY_CAMPAIGN: generatePlaceholder(1920, 1080, '#1F3A5F', '#FFFFFF', 'Luxury Campaign'),
};

// Jewelry Images
export const JEWELRY_IMAGES = {
  MACRO_NECKLACE: generatePlaceholder(1920, 1080, '#F6F1EB', '#2B2B2B', 'Macro Necklace Detail'),
  EMERALD_COLLECTION: generatePlaceholder(1200, 1200, '#0F3D2E', '#FFFFFF', 'Emerald Collection'),
  SIGNATURE_DIAMOND: generatePlaceholder(1600, 1600, '#C9A646', '#FFFFFF', 'Signature Diamond'),
  FLOATING_NECKLACE: generatePlaceholder(1200, 1200, '#D9B8A0', '#FFFFFF', 'Floating Necklace'),
};

// Product Images
export const PRODUCT_IMAGES = {
  BRIDAL_NECKLACE: generatePlaceholder(800, 800, '#E8D8C8', '#2B2B2B', 'Bridal Necklace'),
  SOLITAIRE_RING: generatePlaceholder(800, 800, '#F6F1EB', '#2B2B2B', 'Solitaire Ring'),
  EMERALD_EARRINGS: generatePlaceholder(800, 800, '#0F3D2E', '#FFFFFF', 'Emerald Earrings'),
  PEARL_BRACELET: generatePlaceholder(800, 800, '#D9B8A0', '#FFFFFF', 'Pearl Bracelet'),
  ROYAL_TIARA: generatePlaceholder(800, 800, '#1F3A5F', '#FFFFFF', 'Royal Tiara'),
};

// Model Images
export const MODEL_IMAGES = {
  EDITORIAL_PORTRAIT: generatePlaceholder(1920, 1080, '#E8D8C8', '#2B2B2B', 'Editorial Portrait'),
};

// Editorial Images
export const EDITORIAL_IMAGES = {
  BRIDAL_PORTRAIT_1: generatePlaceholder(600, 900, '#E8D8C8', '#2B2B2B', 'Bridal Portrait 1'),
  NECKLACE_CLOSEUP: generatePlaceholder(600, 600, '#F6F1EB', '#2B2B2B', 'Necklace Closeup'),
  RINGS_COLLECTION: generatePlaceholder(600, 600, '#D9B8A0', '#2B2B2B', 'Rings Collection'),
  MODEL_EDITORIAL_2: generatePlaceholder(600, 900, '#1F3A5F', '#FFFFFF', 'Model Editorial 2'),
  EARRINGS_DETAIL: generatePlaceholder(600, 600, '#C9A646', '#FFFFFF', 'Earrings Detail'),
  BRACELET_LIFESTYLE: generatePlaceholder(600, 600, '#0F3D2E', '#FFFFFF', 'Bracelet Lifestyle'),
  CAMPAIGN_VISUAL_1: generatePlaceholder(600, 600, '#E8D8C8', '#2B2B2B', 'Campaign Visual 1'),
  VINTAGE_COLLECTION: generatePlaceholder(600, 600, '#F6F1EB', '#2B2B2B', 'Vintage Collection'),
  LUXURY_DISPLAY: generatePlaceholder(600, 600, '#D9B8A0', '#2B2B2B', 'Luxury Display'),
};

// Texture Images
export const TEXTURE_IMAGES = {
  LUXURY_PATTERN: generatePlaceholder(1920, 1080, '#E8D8C8', '#C9A646', 'Luxury Pattern'),
};

// Helper function to get image path with fallback to placeholder
export const getImagePath = (
  category: 'hero' | 'jewelry' | 'products' | 'models' | 'editorial' | 'textures',
  filename: string,
  placeholder: string
) => {
  // In production, this would check if the actual image exists
  // For now, return placeholder
  return placeholder;
};
