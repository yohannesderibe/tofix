// import React, { useState, useEffect } from "react";
// import {
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   TextField,
//   Button,
//   MenuItem,
// } from "@mui/material";
// import ImageIcon from "@mui/icons-material/Image";
// import styles from "./EditCategoryModal.module.css";
// import {
//   editCategory,
//   setCategoryActiveStatus,
// } from "../../api/admin/categoryApi";

// interface Category {
//   id?: string;
//   name: string;
//   description: string;
//   addedOn?: string;
//   status?: string;
//   photo?: string;
// }

// interface EditCategoryModalProps {
//   open: boolean;
//   onClose: () => void;
//   onSave: (formData: FormData, id: string) => void;
//   category: Category | null;
// }

// // const BASE_URL = "https://localhost:7248/"; // ✅ match your backend

// // ✅ helper for image resolution
// const getImageUrl = (path?: string): string => {
//   if (!path) return "https://placehold.co/128x128?text=No+Image";

//   // If already absolute
//   if (path.startsWith("http")) return path;

//   // Normalize (remove leading /)
//   const normalizedPath = path.replace(/^\/+/, "");
//   return `${normalizedPath}`;
// //  return `${BASE_URL}${normalizedPath}`;

// };

// const EditCategoryModal: React.FC<EditCategoryModalProps> = ({
//   open,
//   onClose,
//   onSave,
//   category,
// }) => {
//   const [name, setName] = useState("");
//   const [description, setDescription] = useState("");
//   const [status, setStatus] = useState("Active");
//   const [imageFile, setImageFile] = useState<File | null>(null);
//   const [previewImage, setPreviewImage] = useState("");

// useEffect(() => {
//   if (category) {
//     setName(category.name || "");
//     setDescription(category.description || "");
//     setStatus(category.status || "Active");

//     const imageUrl = getCategoryImage(category);
//     console.log("🔗 Final image URL:", imageUrl);
//     setPreviewImage(imageUrl || "");
//   }
// }, [category]);

// // helper: find first valid image property
// const getCategoryImage = (cat: any): string | null => {
//   if (!cat) return null;

//   const possibleKeys = ["photo", "logo", "imageUrl", "logoFile", "image", "picture"];

//   for (const key of possibleKeys) {
//     if (cat[key]) {
//       return getImageUrl(cat[key]);
//     }
//   }

//   return null;
// };
//   const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (e.target.files && e.target.files[0]) {
//       setImageFile(e.target.files[0]);
//       setPreviewImage(URL.createObjectURL(e.target.files[0])); // ✅ local preview
//     }
//   };

//   const handleSave = async () => {
//     if (!category || !category.id) return;

//     const formData = new FormData();
//     formData.append("Name", name);
//     formData.append("Description", description);
//     formData.append("isActive", JSON.stringify(status === "Active"));
//     if (imageFile) formData.append("ImageFile", imageFile);

//     const token = localStorage.getItem("token");
//     if (!token) {
//       alert("🔒 No token found. Please log in again.");
//       return;
//     }

//     try {
//       await editCategory(category.id, formData, token);
//       await setCategoryActiveStatus(category.id, status === "Active", token);

//       alert("✅ Category updated successfully!");
//       onSave(formData, category.id);
//     } catch (error) {
//       console.error("❌ Failed to update category:", error);
//       alert("❌ Failed to save category. See console for details.");
//     }
//   };

//   return (
//     <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
//       <DialogTitle >Edit Category</DialogTitle>
//       <DialogContent dividers className={styles.dialogContent}>
//         <TextField
//           label="Name"
//           fullWidth
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           margin="normal"
//         />
//         <TextField
//           label="Description"
//           fullWidth
//           multiline
//           rows={3}
//           value={description}
//           onChange={(e) => setDescription(e.target.value)}
//           margin="normal"
//         />
//         <TextField
//           select
//           label="Status"
//           value={status}
//           onChange={(e) => setStatus(e.target.value)}
//           fullWidth
//           margin="normal"
//         >
//           <MenuItem value="Active">Active</MenuItem>
//           <MenuItem value="Inactive">Inactive</MenuItem>
//         </TextField>

//         {/* ✅ Image section */}
//         <div className={styles.imageSection}>
//           <label className="text-sm font-medium">Category Image</label>
//           <div className={styles.imagePreviewWrapper}>
//             <img
//               src={previewImage || "https://placehold.co/128x128?text=No+Image"}
//               alt="Preview"
//               className={styles.previewImage}
//               onError={(e) => {
//                 (e.target as HTMLImageElement).src =
//                   "https://placehold.co/128x128?text=No+Image";
//               }}
//             />
//           </div>
//           <label htmlFor="upload" className={styles.uploadLabel}>
//             <ImageIcon /> {previewImage ? "Replace Image" : "Upload Image"}
//           </label>
//           <input
//             type="file"
//             id="upload"
//             accept="image/*"
//             onChange={handleImageChange}
//             className={styles.uploadInput}
//           />
//         </div>
//       </DialogContent>
//       <DialogActions className={styles.dialogActions}>
//         <Button onClick={onClose}>Cancel</Button>
//         <Button onClick={handleSave} variant="contained" color="primary">
//           Save
//         </Button>
//       </DialogActions>
//     </Dialog>
//   );
// };

// export default EditCategoryModal;
// nicer look
import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  MenuItem,
} from "@mui/material";
import ImageIcon from "@mui/icons-material/Image";
import { editCategory, setCategoryActiveStatus } from "../../api/admin/categoryApi";

interface Category {
  id?: string;
  name: string;
  description: string;
  addedOn?: string;
  status?: string;
  photo?: string;
}

interface EditCategoryModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (formData: FormData, id: string) => void;
  category: Category | null;
}

const EditCategoryModal: React.FC<EditCategoryModalProps> = ({
  open,
  onClose,
  onSave,
  category,
}) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Active");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewImage, setPreviewImage] = useState("");

  useEffect(() => {
    if (category) {
      setName(category.name || "");
      setDescription(category.description || "");
      setStatus(category.status || "Active");
      setPreviewImage(category.photo || "https://placehold.co/128x128?text=No+Image");
    }
  }, [category]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
      setPreviewImage(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleSave = async () => {
    if (!category || !category.id) return;
    const formData = new FormData();
    formData.append("Name", name);
    formData.append("Description", description);
    formData.append("isActive", JSON.stringify(status === "Active"));
    if (imageFile) formData.append("ImageFile", imageFile);

    const token = localStorage.getItem("token");
    if (!token) return alert("🔒 No token found. Please log in.");

    try {
      await editCategory(category.id, formData, token);
      await setCategoryActiveStatus(category.id, status === "Active", token);
      onSave(formData, category.id);
    } catch (err) {
      console.error(err);
      alert("❌ Failed to save category.");
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      classes={{ paper: "rounded-xl shadow-lg border border-green-400" }}
    >
      <DialogTitle className="bg-green-500 text-white font-bold text-lg rounded-t-xl">
        Edit Category
      </DialogTitle>
   <DialogContent dividers sx={{ pt: 3 }}>
  {/* Image centered with Replace button below */}
  <div className="flex flex-col items-center gap-3 mb-6">
    <img
      src={previewImage}
      alt="Preview"
      className="w-32 h-32 object-cover rounded-lg border border-green-500 shadow-sm"
      onError={(e) => {
        (e.target as HTMLImageElement).src =
          "https://placehold.co/128x128?text=No+Image";
      }}
    />
    <label
      htmlFor="upload"
      className="cursor-pointer text-green-600 font-semibold flex items-center gap-1 hover:text-green-800"
    >
      <ImageIcon fontSize="small" /> {previewImage ? "Replace Image" : "Upload Image"}
    </label>
    <input
      type="file"
      id="upload"
      accept="image/*"
      onChange={handleImageChange}
      className="hidden"
    />
  </div>

  {/* Name + Status side by side */}
  <div className="flex gap-4 mb-4">
    <TextField
      label="Name"
      fullWidth
      value={name}
      onChange={(e) => setName(e.target.value)}
      sx={{
        "& .MuiOutlinedInput-root": {
          borderRadius: "8px",
          "& fieldset": { borderColor: "#16a34a" }, // green border
          "&:hover fieldset": { borderColor: "#15803d" },
          "&.Mui-focused fieldset": { borderColor: "#15803d" }, // keep green on focus
        },
      }}
    />
    <TextField
      select
      label="Status"
      value={status}
      onChange={(e) => setStatus(e.target.value)}
      sx={{
        minWidth: 160,
        "& .MuiOutlinedInput-root": {
          borderRadius: "8px",
          "& fieldset": { borderColor: "#16a34a" },
          "&:hover fieldset": { borderColor: "#15803d" },
          "&.Mui-focused fieldset": { borderColor: "#15803d" },
        },
      }}
    >
      <MenuItem value="Active">Active</MenuItem>
      <MenuItem value="Inactive">Inactive</MenuItem>
    </TextField>
  </div>

  {/* Description full width */}
  <TextField
    label="Description"
    fullWidth
    multiline
    rows={3}
    value={description}
    onChange={(e) => setDescription(e.target.value)}
    sx={{
      "& .MuiOutlinedInput-root": {
        borderRadius: "8px",
        "& fieldset": { borderColor: "#16a34a" },
        "&:hover fieldset": { borderColor: "#15803d" },
        "&.Mui-focused fieldset": { borderColor: "#15803d" },
      },
    }}
  />
</DialogContent>

<DialogActions className="justify-end px-4 pb-4 gap-3">
  <Button
    onClick={onClose}
    variant="outlined"
    sx={{
      color: "#16a34a",
      borderColor: "#16a34a",
      fontWeight: 600,
      textTransform: "none",
      "&:hover": { borderColor: "#15803d", backgroundColor: "#f0fdf4" },
    }}
  >
    Cancel
  </Button>
  <Button
    onClick={handleSave}
    variant="contained"
    sx={{
      backgroundColor: "#16a34a",
      fontWeight: 600,
      textTransform: "none",
      "&:hover": { backgroundColor: "#15803d" },
    }}
  >
    Save
  </Button>
</DialogActions>

    </Dialog>
  );
};

export default EditCategoryModal;
