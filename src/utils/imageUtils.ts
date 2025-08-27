// // utils/imageUtils.ts
// export const getMerchantImageUrl = (imagePath: string | undefined) => {
//   if (!imagePath) return null;
  
//   // Handle full URLs
//   if (imagePath.startsWith('http')) return imagePath;
  
//   // Handle local paths
//   const BASE_URL = "https://localhost:7248/";
//   return `${BASE_URL}${imagePath.startsWith('Uploads/') ? imagePath : `Uploads/${imagePath}`}`;
// };
//     img fixed
// utils/imageUtils.ts
export const getMerchantImageUrl = (imagePath: string | undefined) => {
  if (!imagePath) return null;
  
  // Handle full URLs
  if (imagePath.startsWith('http')) return imagePath;
  
  // Handle local paths
  // const BASE_URL = "https://localhost:7248/";
  return `${imagePath.startsWith('Uploads/') ? imagePath : `Uploads/${imagePath}`}`;
  // return `${BASE_URL}${imagePath.startsWith('Uploads/') ? imagePath : `Uploads/${imagePath}`}`;

};