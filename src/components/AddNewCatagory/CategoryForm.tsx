import { useState } from "react";

interface Props {
  onSubmit: (formData: FormData) => void;
  onClose: () => void;
}

const CategoryForm: React.FC<Props> = ({ onSubmit, onClose }) => {
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [imageUrl, setImage] = useState<File | null>(null);
  const [error, setError] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
    }
  };

 const handleSubmit = () => {
  if (!name || !desc || !imageUrl) {
    setError("⚠️ All fields are required.");
    console.warn("⚠️ Missing fields:", { name, desc, imageUrl });
    return;
  }

  const formData = new FormData();
  formData.append("Name", name);
  formData.append("Description", desc);
  formData.append("ImageFile", imageUrl, imageUrl.name);
  formData.append("IsActive", "true");

  console.log("📤 Submitting category with data:", {
    name,
    desc,
    imageName: imageUrl.name,
  });

  try {
    onSubmit(formData);
  } catch (err: any) {
    setError("❌ Submission failed. Try again.");
    console.error("❌ Error during submit:", err);
  }
};

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Add New Category</h2>

      {error && <div className="text-red-500 mb-2">{error}</div>}

      {/* Image upload */}
      <div className="border border-dashed p-4 mb-4 rounded text-center text-sm text-gray-500 border-green-500">
        <label className="cursor-pointer">
          📷 {imageUrl ? imageUrl.name : "Drop logo here or browse"}
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />
        </label>
        <div className="text-xs">Maximum size: 5MB</div>
        {imageUrl && (
          <div className="mt-2">
            <img
              src={URL.createObjectURL(imageUrl)}
              alt="Preview"
              className="h-16 w-16 object-cover mx-auto rounded"
            />
          </div>
        )}
      </div>

      {/* Name field */}
      <div className="mb-4">
        <label className="block mb-1 font-medium">
          Category Name <span className="text-red-500">*</span>
        </label>
        <input
          className="border rounded w-full p-2 focus:ring focus:ring-green-500 border-green-400"
          placeholder="Enter category name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      {/* Description field */}
      <div className="mb-4">
        <label className="block mb-1 font-medium">
          Category Description <span className="text-red-500">*</span>
        </label>
        <textarea
          className="border rounded w-full p-2 focus:ring focus:ring-green-500 border-green-500"
          placeholder="Write category description..."
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-2">
        <button
          onClick={onClose}
          className="px-4 py-2 rounded border hover:bg-gray-100"
        >
          Cancel
        </button>
        <button
          onClick={handleSubmit}
          className="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700"
        >
          Add Category
        </button>
      </div>
    </div>
  );
};

export default CategoryForm;
