// import React, { useEffect, useState } from "react";
// import {
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   TextField,
//   Button,
// } from "@mui/material";

// interface Merchant {
//   id: string;
//   name?: string;
//   contactPerson?: string;
//   phoneNumber?: string;
//   email?: string; 
//   imageUrl?: string; // Existing logo path/filename from server
//   status?: "Active" | "Inactive";
// }

// interface EditMerchantModalProps {
//   open: boolean;
//   onClose: () => void;
//   onSave: (updatedMerchant: FormData) => void;
//   merchant: Merchant | null;
// }

// const BASE_URL = "https://localhost:7248/"; // ✅ same as MerchantTable

// const EditMerchantModal: React.FC<EditMerchantModalProps> = ({
//   open,
//   onClose,
//   onSave,
//   merchant,
// }) => {
//   const [edited, setEdited] = useState<Merchant | null>(null);
//   const [logoFile, setLogoFile] = useState<File | null>(null);

//   useEffect(() => {
//     if (merchant) {
//       setEdited({ ...merchant, email: merchant.email });
//       setLogoFile(null); // Reset when merchant changes
//     }
//   }, [merchant]);

//   const handleChange = (field: keyof Merchant, value: string) => {
//     if (edited) {
//       setEdited({ ...edited, [field]: value });
//     }
//   };

//   const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (file) {
//       setLogoFile(file);
//     }
//   };

//   const handleSave = () => {
//     if (!edited || !edited.id) {
//       console.error("Merchant ID is missing");
//       return;
//     }

//     const formData = new FormData();

//     formData.append("Id", edited.id);
//     formData.append("BusinessName", edited.name || "");
//     formData.append("FullName", edited.contactPerson ?? "");
//     formData.append("MobilePhone", edited.phoneNumber?? "");
//     formData.append("Email", edited.email || "merchant@example.com");

//     if (logoFile) {
//       formData.append("LogoFile", logoFile);
//     } else if (edited.imageUrl) {
//       formData.append("Logo", edited.imageUrl);
//     }

//     console.log("FormData contents:");
//     for (let [key, value] of formData.entries()) {
//       console.log(key, value);
//     }

//     onSave(formData);
//   };

//   // ✅ determine which logo to show
//   const logoPreview = logoFile 
//     ? URL.createObjectURL(logoFile) // new uploaded preview
//     : edited?.imageUrl 
//       ? `${BASE_URL}${edited.imageUrl}` // existing server image
//       : null;

//   return (
//     <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
//       <DialogTitle>Edit Merchant</DialogTitle>
//       <DialogContent dividers>
//         <TextField
//           label="Business Name"
//           fullWidth
//           margin="normal"
//           value={edited?.name || ""}
//           onChange={(e) => handleChange("name", e.target.value)}
//         />
//         <TextField
//           label="Contact Person"
//           fullWidth
//           margin="normal"
//           value={edited?.contactPerson || ""}
//           onChange={(e) => handleChange("contactPerson", e.target.value)}
//         />
//         <TextField
//           label="Phone Number"
//           fullWidth
//           margin="normal"
//           value={edited?.phoneNumber || ""}
//           onChange={(e) => handleChange("phoneNumber", e.target.value)}
//         />
//         <TextField
//           label="Email"
//           type="email"
//           fullWidth
//           margin="normal"
//           value={edited?.email || ""}
//           onChange={(e) => handleChange("email", e.target.value)}
//           required
//           helperText="This email will be used for merchant communications"
//         />

//         {/* ✅ Show current logo + replace option */}
//         <div className="mt-4">
//           <label className="text-sm font-medium">Merchant Logo</label>
//           {logoPreview ? (
//             <div className="flex items-center gap-4 mt-2">
//               <img
//                 src={logoPreview}
//                 alt="Merchant Logo"
//                 className="w-24 h-24 object-cover rounded border"
//                 onError={(e) => {
//                   (e.target as HTMLImageElement).src =
//                     "https://via.placeholder.com/96x96?text=No+Logo";
//                 }}
//               />
//               <div>
//                 <Button variant="outlined" 
//                   sx={{ backgroundColor: "#22c55e", "&:hover": { backgroundColor: "#16a34a" } }} // Tailwind green-500
//                 component="label">
//                   Replace Logo
//                   <input
//                     type="file"
//                     accept="image/*"
//                     hidden
//                     onChange={handleLogoChange}
//                   />
//                 </Button>
//               </div>
//             </div>
//           ) : (
//             <div className="mt-2">
//               <Button variant="outlined" component="label">
//                 Upload Logo
//                 <input
//                   type="file"
//                   accept="image/*"
//                   hidden
//                   onChange={handleLogoChange}
//                 />
//               </Button>
//             </div>
//           )}
//         </div>
//       </DialogContent>
//       <DialogActions>
//         <Button onClick={onClose}
//         >Cancel</Button>
//         <Button
//           onClick={handleSave}
//           variant="contained"
//   sx={{ backgroundColor: "#22c55e", "&:hover": { backgroundColor: "#16a34a" } }} // Tailwind green-500
//         >
//           Save
//         </Button>
//       </DialogActions>
//     </Dialog>
//   );
// };

// export default EditMerchantModal;
//img fixed
import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
} from "@mui/material";

interface Merchant {
  id: string;
  name?: string;
  contactPerson?: string;
  phoneNumber?: string;
  email?: string; 
  imageUrl?: string; // Existing logo path/filename from server
  status?: "Active" | "Inactive";
}

interface EditMerchantModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (updatedMerchant: FormData) => void;
  merchant: Merchant | null;
}

// const BASE_URL = "https://localhost:7248/"; // ✅ same as MerchantTable

const EditMerchantModal: React.FC<EditMerchantModalProps> = ({
  open,
  onClose,
  onSave,
  merchant,
}) => {
  const [edited, setEdited] = useState<Merchant | null>(null);
  const [logoFile, setLogoFile] = useState<File | null>(null);

  useEffect(() => {
    if (merchant) {
      setEdited({ ...merchant, email: merchant.email });
      setLogoFile(null); // Reset when merchant changes
    }
  }, [merchant]);

  const handleChange = (field: keyof Merchant, value: string) => {
    if (edited) {
      setEdited({ ...edited, [field]: value });
    }
  };

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setLogoFile(file);
    }
  };

  const handleSave = () => {
    if (!edited || !edited.id) {
      console.error("Merchant ID is missing");
      return;
    }

    const formData = new FormData();

    formData.append("Id", edited.id);
    formData.append("BusinessName", edited.name || "");
    formData.append("FullName", edited.contactPerson ?? "");
    formData.append("MobilePhone", edited.phoneNumber?? "");
    formData.append("Email", edited.email || "merchant@example.com");

    if (logoFile) {
      formData.append("LogoFile", logoFile);
    } else if (edited.imageUrl) {
      formData.append("Logo", edited.imageUrl);
    }

    console.log("FormData contents:");
    for (let [key, value] of formData.entries()) {
      console.log(key, value);
    }

    onSave(formData);
  };

  // ✅ determine which logo to show
  const logoPreview = logoFile 
    ? URL.createObjectURL(logoFile) // new uploaded preview
    : edited?.imageUrl 
      ? `${edited.imageUrl}` // existing server image
//      ? `${BASE_URL}${edited.imageUrl}` // existing server image

      : null;

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Edit Merchant</DialogTitle>
      <DialogContent dividers>
        <TextField
          label="Business Name"
          fullWidth
          margin="normal"
          value={edited?.name || ""}
          onChange={(e) => handleChange("name", e.target.value)}
        />
        <TextField
          label="Contact Person"
          fullWidth
          margin="normal"
          value={edited?.contactPerson || ""}
          onChange={(e) => handleChange("contactPerson", e.target.value)}
        />
        <TextField
          label="Phone Number"
          fullWidth
          margin="normal"
          value={edited?.phoneNumber || ""}
          onChange={(e) => handleChange("phoneNumber", e.target.value)}
        />
        <TextField
          label="Email"
          type="email"
          fullWidth
          margin="normal"
          value={edited?.email || ""}
          onChange={(e) => handleChange("email", e.target.value)}
          required
          helperText="This email will be used for merchant communications"
        />

        {/* ✅ Show current logo + replace option */}
        <div className="mt-4">
          <label className="text-sm font-medium">Merchant Logo</label>
          {logoPreview ? (
            <div className="flex items-center gap-4 mt-2">
              <img
                src={logoPreview}
                alt="Merchant Logo"
                className="w-24 h-24 object-cover rounded border"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "https://via.placeholder.com/96x96?text=No+Logo";
                }}
              />
              <div>
                <Button variant="outlined" 
                  sx={{ backgroundColor: "#22c55e", "&:hover": { backgroundColor: "#16a34a" } }} // Tailwind green-500
                component="label">
                  Replace Logo
                  <input
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={handleLogoChange}
                  />
                </Button>
              </div>
            </div>
          ) : (
            <div className="mt-2">
              <Button variant="outlined" component="label">
                Upload Logo
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={handleLogoChange}
                />
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}
        >Cancel</Button>
        <Button
          onClick={handleSave}
          variant="contained"
  sx={{ backgroundColor: "#22c55e", "&:hover": { backgroundColor: "#16a34a" } }} // Tailwind green-500
        >
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditMerchantModal;
