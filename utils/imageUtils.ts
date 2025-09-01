// Fallback images for different categories
export const fallbackImages = {
  Vehicle: require('@/assets/images/react-logo.png'), // Placeholder for vehicle
  Jewelry: require('@/assets/images/react-logo.png'), // Placeholder for jewelry  
  General: require('@/assets/images/react-logo.png'), // Placeholder for general items
  Electronics: require('@/assets/images/react-logo.png'), // Placeholder for electronics
  default: require('@/assets/images/react-logo.png'), // Default fallback
};

export const getImageSource = (imageUrl: string, category: string) => {
  if (!imageUrl) {
    return fallbackImages[category as keyof typeof fallbackImages] || fallbackImages.default;
  }
  return { uri: imageUrl };
};
