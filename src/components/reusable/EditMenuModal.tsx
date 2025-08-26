import React, { useEffect, useState } from "react";
import menuApi from "../../api/admin/menuApi";

interface Props {
  item: {
    id: string;
    name: string;
    ingredients: string;
    price: number;
    categoryId: string;
    photo: string;
  };
  onClose: () => void;
  onSubmit: () => void;
}

interface Category {
  id: string;
  name: string;
}

const EditMenuModal: React.FC<Props> = ({ item, onClose, onSubmit }) => {
  const [itemName, setItemName] = useState(item.name);
  const [categoryId, setCategoryId] = useState(item.categoryId);
  const [ingredients, setIngredients] = useState(item.ingredients);
  const [price, setPrice] = useState(item.price.toString());
  const [image, setImage] = useState<File | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await menuApi.fetchCategories();
        setCategories(data);
      } catch (error) {
        console.error("Failed to fetch categories", error);
      }
    };
    fetchCategories();
  }, []);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setImage(file);
  };

const handleSubmit = async () => {
  if (!itemName.trim() || !categoryId || !price.trim() || isNaN(Number(price))) {
    alert("Please fill in all fields properly: Name, Category, Price.");
    return;
  }

  const formData = new FormData();
  formData.append("Name", itemName.trim());
  formData.append("CategoryId", categoryId);
  formData.append("Ingredients", ingredients.trim());
  formData.append("Price", price.trim());
  formData.append("Status", "Available");

  if (image) {
    formData.append("ImageFile", image);
  } else {
    // Send old photo if backend requires it
    formData.append("Photo", item.photo);
  }

  try {
    await menuApi.updateMenuItem(item.id, formData);
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      onSubmit();
      onClose();
    }, 1500);
  } catch (error: any) {
    console.error("❌ Failed to update item", error);
    alert("❌ Update failed. Please make sure all fields are valid.");
  }
};


  return (
<div className="fixed inset-0 z-[9999] flex items-center justify-center backdrop-blur-sm bg-black/10 px-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden relative">
        <div className="p-8">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 text-gray-400 hover:text-red-500 text-xl"
          >
            ✕
          </button>

          <h2 className="text-xl font-bold mb-6 text-gray-800">Edit Menu Item</h2>

          {/* Image Dropzone */}
          <div className="border-2 border-dashed border-green-500 rounded-lg flex flex-col items-center justify-center py-10 text-center mb-6">
            <label className="cursor-pointer flex flex-col items-center justify-center">
              <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
              <div className="text-gray-400 mb-2">
                <svg className="w-10 h-10 mx-auto" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 16v4m0 0H8m4 0h4m-4-4v-4m0 4l-4-4m4 4l4-4m-4-8a9 9 0 100 18 9 9 0 000-18z" />
                </svg>
              </div>
              <p className="text-gray-500">
                Drop image here or <span className="text-green-600 font-medium">browse</span>
              </p>
              <p className="text-gray-400 text-sm">Maximum size: 5MB</p>
            </label>
          </div>

          {/* Item Name */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1 text-gray-700">Item Name <span className="text-red-500">*</span></label>
            <input
              type="text"
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              placeholder="Enter item name"
              className="w-full border border-green-500 rounded-md px-4 py-3 focus:outline-none focus:border-green-500"
            />
          </div>

          {/* Category & Price */}
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <div className="flex-1">
              <label className="block text-sm font-medium mb-1 text-gray-700">Category <span className="text-red-500">*</span></label>
              <select
               aria-label="identifier"
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full border border-green-500 rounded px-4 py-3 focus:outline-none focus:border-green-500"
              >
                <option value="">Select item category</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium mb-1 text-gray-700">Price <span className="text-red-500">*</span></label>
              <div className="flex rounded-md border border-green-500 focus-within:border-green-500">
                <span className="flex items-center px-3 text-gray-500 bg-gray-50 border-r border-gray-300">$</span>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="Enter item price"
                  className="w-full px-4 py-3 focus:outline-none"
                />
                <span className="flex items-center px-3 text-gray-500 bg-gray-50 border-l border-gray-300">ETB</span>
              </div>
            </div>
          </div>

          {/* Ingredients */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-1 text-gray-700">Ingredients <span className="text-red-500">*</span></label>
            <textarea
              value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
              placeholder="Write item ingredients"
              className="w-full border border-green-500 rounded-md px-4 py-3 focus:outline-none focus:border-green-500"
              rows={3}
            />
          </div>

          {/* Action buttons */}
          <div className="flex justify-end gap-4">
            <button
              onClick={onClose}
              className="px-5 py-3 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              className="px-6 py-3 bg-green-600 text-white font-semibold rounded-md hover:bg-green-700 transition"
            >
              Save Changes
            </button>
          </div>
        </div>

        {isSuccess && (
  <div className="absolute inset-0 bg-white/40 backdrop-blur-sm flex items-center justify-center z-50 rounded-2xl">
            <div className="text-center">
              <div className="text-green-600 text-5xl mb-4">✅</div>
              <p className="text-lg font-semibold">Item updated successfully!</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EditMenuModal;
