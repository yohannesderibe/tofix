// import React, { useState, useEffect } from 'react';
// import { fetchFullMerchantDetails } from '../api/admin/getFullMerchantDetails';

// interface MerchantDetailModalProps {
//   open: boolean;
//   onClose: () => void;
//   merchantId: string | null;
// }

// const BASE_URL = "https://localhost:7248/";

// const MerchantDetailModal: React.FC<MerchantDetailModalProps> = ({ 
//   open, 
//   onClose, 
//   merchantId 
// }) => {
//   const [merchant, setMerchant] = useState<any>(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     if (!open || !merchantId) {
//       setMerchant(null);
//       return;
//     }

//     const loadMerchant = async () => {
//       setLoading(true);
//       setError(null);
//       try {
//         const data = await fetchFullMerchantDetails(merchantId);
//         console.log("📦 Full merchant data:", data);
//         setMerchant(data);
//       } catch (err: any) {
//         console.error("❌ Error loading full merchant detail:", err);
//         setError('Failed to load merchant details');
//       } finally {
//         setLoading(false);
//       }
//     };

//     loadMerchant();
//   }, [open, merchantId]);

//   if (!open) return null;

//   // ✅ Helper: safe value getter + BASE_URL prepend for images
//   const getValue = (obj: any, ...keys: string[]) => {
//     if (!obj) return "N/A";

//     for (const key of keys) {
//       const value = key.split('.').reduce((current, k) => current?.[k], obj);

//       if (value !== undefined && value !== null && value !== '') {
//         // If the key is an image field, prepend BASE_URL
//         if (['logo', 'imageUrl', 'logoFile'].includes(key)) {
//           return `${BASE_URL}${value}`;
//         }
//         return value;
//       }
//     }

//     return "N/A";
//   };

//   return (
//     <div 
// className="fixed inset-0 bg-white/30 backdrop-blur-sm flex items-center justify-center z-50"
//       onClick={onClose}
//     >
//       <div 
//         className="bg-white rounded-lg p-6 max-w-2xl w-full shadow-lg max-h-[80vh] overflow-y-auto"
//         onClick={(e) => e.stopPropagation()}
//       >
//         <div className="flex justify-between items-center mb-4">
//           <h2 className="text-xl font-bold">Merchant Details</h2>
//           <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">
//             &times;
//           </button>
//         </div>

//         {loading && <p className="text-gray-600">Loading...</p>}
//         {error && <p className="text-red-500">{error}</p>}

//         {merchant && (
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
//             {/* Basic Information */}
//             <div className="md:col-span-2 font-semibold text-lg border-b pb-2 mb-2">Basic Information</div>
            
//             <div><strong>Business Name:</strong> {getValue(merchant, 'businessName', 'name', 'brandName', 'businessName')}</div>
//             <div><strong>Brand Name:</strong> {getValue(merchant, 'brandName', 'businessName', 'name')}</div>
//             <div><strong>Merchant ID:</strong> {getValue(merchant, 'id', 'username', 'userId')}</div>
//             <div><strong>Status:</strong> 
//               <span className={`px-2 py-1 rounded text-xs ${merchant.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
//                 {merchant.isActive ? "Active" : merchant.status || "Inactive"}
//               </span>
//             </div>

//             {/* Contact Information */}
//             <div className="md:col-span-2 font-semibold text-lg border-b pb-2 mb-2 mt-4">Contact Information</div>
            
//             <div><strong>Contact Person:</strong> {getValue(merchant, 'businessName', 'name', 'brandName', 'fullName')}</div>
//             <div><strong>Email:</strong> {getValue(merchant, 'email', 'contactEmail', 'businessEmail')}</div>
//             <div><strong>Phone:</strong> {getValue(merchant, 'phoneNumber', 'mobile', 'phone', 'contact', 'mobilePhone', 'contactInfo')}</div>
//             <div><strong>Address:</strong> {getValue(merchant, 'address', 'businessAddress', 'location', 'fullAddress')}</div>

//             {/* Location Details */}
//             <div><strong>Region:</strong> {getValue(merchant, 'region', 'state', 'province')}</div>
//             <div><strong>City:</strong> {getValue(merchant, 'city', 'town')}</div>
//             <div><strong>Sub-City:</strong> {getValue(merchant, 'subCity', 'woreda', 'district', 'area')}</div>
//             <div><strong>Coordinates:</strong> {getValue(merchant, 'latitude')}, {getValue(merchant, 'longitude')}</div>

//             {/* Business Details */}
//             <div className="md:col-span-2 font-semibold text-lg border-b pb-2 mb-2 mt-4">Business Details</div>
            
//             <div><strong>Description:</strong> {getValue(merchant, 'description', 'businessDescription', 'about', 'bio')}</div>
//             <div><strong>Category:</strong> {getValue(merchant, 'category', 'businessCategory', 'type')}</div>
//             <div><strong>Trade License:</strong> {getValue(merchant, 'tradeLicenseNumber', 'licenseNumber', 'businessLicense')}</div>
//             <div><strong>TIN/VAT:</strong> {getValue(merchant, 'vatRegistrationNumber', 'taxNumber', 'tinNumber')}</div>

//             {/* Registration Info */}
//             <div className="md:col-span-2 font-semibold text-lg border-b pb-2 mb-2 mt-4">Registration Information</div>
            
//             <div><strong>Registered On:</strong> {getValue(merchant, 'createdAt', 'addedOn', 'dateCreated', 'registrationDate', 'joinedDate')}</div>
//             <div><strong>Last Updated:</strong> {getValue(merchant, 'updatedAt', 'lastModified', 'modifiedDate')}</div>

//             {/* Logo */}
//             {getValue(merchant, 'logo', 'imageUrl', 'logoFile') !== "N/A" && (
//               <div className="md:col-span-2">
//                 <strong>Logo:</strong>
//                 <img 
//                   src={getValue(merchant, 'logo', 'imageUrl', 'logoFile')}
//                   alt="Merchant Logo" 
//                   className="w-32 h-32 object-cover mt-2 rounded border"
//                   onError={(e) => {
//                     (e.target as HTMLImageElement).src = 'https://via.placeholder.com/128x128?text=No+Logo';
//                   }}
//                 />
//               </div>
//             )}

//             {/* Debug Info */}
//             <div className="md:col-span-2 mt-4 p-2 bg-gray-100 rounded">
//               <details>
//                 <summary className="cursor-pointer text-xs text-gray-600">Show Raw Data</summary>
//                 <pre className="text-xs mt-2 overflow-auto max-h-40">
//                   {JSON.stringify(merchant, null, 2)}
//                 </pre>
//               </details>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default MerchantDetailModal;
//img fixed 
import React, { useState, useEffect } from 'react';
import { fetchFullMerchantDetails } from '../api/admin/getFullMerchantDetails';

interface MerchantDetailModalProps {
  open: boolean;
  onClose: () => void;
  merchantId: string | null;
}

// const BASE_URL = "https://localhost:7248/";

const MerchantDetailModal: React.FC<MerchantDetailModalProps> = ({ 
  open, 
  onClose, 
  merchantId 
}) => {
  const [merchant, setMerchant] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open || !merchantId) {
      setMerchant(null);
      return;
    }

    const loadMerchant = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchFullMerchantDetails(merchantId);
        console.log("📦 Full merchant data:", data);
        setMerchant(data);
      } catch (err: any) {
        console.error("❌ Error loading full merchant detail:", err);
        setError('Failed to load merchant details');
      } finally {
        setLoading(false);
      }
    };

    loadMerchant();
  }, [open, merchantId]);

  if (!open) return null;

  // ✅ Helper: safe value getter + BASE_URL prepend for images
  const getValue = (obj: any, ...keys: string[]) => {
    if (!obj) return "N/A";

    for (const key of keys) {
      const value = key.split('.').reduce((current, k) => current?.[k], obj);

      if (value !== undefined && value !== null && value !== '') {
        // If the key is an image field, prepend BASE_URL
        if (['logo', 'imageUrl', 'logoFile'].includes(key)) {
          return `${value}`;
//           return `${BASE_URL}${value}`;

        }
        return value;
      }
    }

    return "N/A";
  };

  return (
    <div 
className="fixed inset-0 bg-white/30 backdrop-blur-sm flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-lg p-6 max-w-2xl w-full shadow-lg max-h-[80vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Merchant Details</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">
            &times;
          </button>
        </div>

        {loading && <p className="text-gray-600">Loading...</p>}
        {error && <p className="text-red-500">{error}</p>}

        {merchant && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            {/* Basic Information */}
            <div className="md:col-span-2 font-semibold text-lg border-b pb-2 mb-2">Basic Information</div>
            
            <div><strong>Business Name:</strong> {getValue(merchant, 'businessName', 'name', 'brandName', 'businessName')}</div>
            <div><strong>Brand Name:</strong> {getValue(merchant, 'brandName', 'businessName', 'name')}</div>
            <div><strong>Merchant ID:</strong> {getValue(merchant, 'id', 'username', 'userId')}</div>
            <div><strong>Status:</strong> 
              <span className={`px-2 py-1 rounded text-xs ${merchant.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {merchant.isActive ? "Active" : merchant.status || "Inactive"}
              </span>
            </div>

            {/* Contact Information */}
            <div className="md:col-span-2 font-semibold text-lg border-b pb-2 mb-2 mt-4">Contact Information</div>
            
            <div><strong>Contact Person:</strong> {getValue(merchant, 'businessName', 'name', 'brandName', 'fullName')}</div>
            <div><strong>Email:</strong> {getValue(merchant, 'email', 'contactEmail', 'businessEmail')}</div>
            <div><strong>Phone:</strong> {getValue(merchant, 'phoneNumber', 'mobile', 'phone', 'contact', 'mobilePhone', 'contactInfo')}</div>
            <div><strong>Address:</strong> {getValue(merchant, 'address', 'businessAddress', 'location', 'fullAddress')}</div>

            {/* Location Details */}
            <div><strong>Region:</strong> {getValue(merchant, 'region', 'state', 'province')}</div>
            <div><strong>City:</strong> {getValue(merchant, 'city', 'town')}</div>
            <div><strong>Sub-City:</strong> {getValue(merchant, 'subCity', 'woreda', 'district', 'area')}</div>
            <div><strong>Coordinates:</strong> {getValue(merchant, 'latitude')}, {getValue(merchant, 'longitude')}</div>

            {/* Business Details */}
            <div className="md:col-span-2 font-semibold text-lg border-b pb-2 mb-2 mt-4">Business Details</div>
            
            <div><strong>Description:</strong> {getValue(merchant, 'description', 'businessDescription', 'about', 'bio')}</div>
            <div><strong>Category:</strong> {getValue(merchant, 'category', 'businessCategory', 'type')}</div>
            <div><strong>Trade License:</strong> {getValue(merchant, 'tradeLicenseNumber', 'licenseNumber', 'businessLicense')}</div>
            <div><strong>TIN/VAT:</strong> {getValue(merchant, 'vatRegistrationNumber', 'taxNumber', 'tinNumber')}</div>

            {/* Registration Info */}
            <div className="md:col-span-2 font-semibold text-lg border-b pb-2 mb-2 mt-4">Registration Information</div>
            
            <div><strong>Registered On:</strong> {getValue(merchant, 'createdAt', 'addedOn', 'dateCreated', 'registrationDate', 'joinedDate')}</div>
            <div><strong>Last Updated:</strong> {getValue(merchant, 'updatedAt', 'lastModified', 'modifiedDate')}</div>

            {/* Logo */}
            {getValue(merchant, 'logo', 'imageUrl', 'logoFile') !== "N/A" && (
              <div className="md:col-span-2">
                <strong>Logo:</strong>
                <img 
                  src={getValue(merchant, 'logo', 'imageUrl', 'logoFile')}
                  alt="Merchant Logo" 
                  className="w-32 h-32 object-cover mt-2 rounded border"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://via.placeholder.com/128x128?text=No+Logo';
                  }}
                />
              </div>
            )}

            {/* Debug Info */}
            <div className="md:col-span-2 mt-4 p-2 bg-gray-100 rounded">
              <details>
                <summary className="cursor-pointer text-xs text-gray-600">Show Raw Data</summary>
                <pre className="text-xs mt-2 overflow-auto max-h-40">
                  {JSON.stringify(merchant, null, 2)}
                </pre>
              </details>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MerchantDetailModal;
