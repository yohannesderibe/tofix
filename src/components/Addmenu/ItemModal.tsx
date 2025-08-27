import  { useState, useEffect, type ChangeEvent } from "react";
import menuApi from "../../api/admin/menuApi";

interface MenuItemModalProps {
  onClose: () => void;
  onSubmit: () => void; // no param, parent reloads data after submit
}

interface Category {
  id: string;
  name: string;
}

const ItemModal = ({ onClose, onSubmit }: MenuItemModalProps) => {
  const [itemName, setItemName] = useState("");
  const [categoryId, setCategoryId] = useState(""); // store selected category ID here
  const [ingredients, setIngredients] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await menuApi.fetchCategories();
        if (Array.isArray(data)) {
          setCategories(data);
        } else {
          setCategories([]);
        }
      } catch (error) {
        console.error("Failed to fetch categories", error);
        setCategories([]);
      }
    };
    fetchCategories();
  }, []);

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setImage(file);
  };

 const handleSubmit = async () => {
  if (!itemName  ||!categoryId  || !ingredients || !price) {
    alert("Please fill all required fields");
    return;
  }

  if (!image) {
    alert("Please upload an image");
    return;
  }

  const formData = new FormData();
  formData.append("Name", itemName);
  formData.append("CategoryId", categoryId);
  formData.append("Ingredients", ingredients);
  formData.append("Price", Number(price).toString());
  formData.append("Status", "Available");
  formData.append("ImageFile", image);

  try {
    await menuApi.addMenuItem(formData);
    setIsSuccess(true); // show success modal
    setTimeout(() => {
      setIsSuccess(false);
      onSubmit(); // refresh parent
      onClose(); // close modal after success
    }, 1500); // delay close for effect
  } catch (error) {
    console.error("Failed to add menu item", error);
    alert("Failed to add menu item. Please try again.");
  }
};

  return (
    <div className=" fixed inset-0 z-50 flex items-center justify-center bg-white   px-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl">
        <div className="p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-red-500 text-xl"
          >
            ✕
          </button>

          <h2 className="text-lg font-semibold mb-4">Add New Item</h2>

          {/* Upload Box */}
          <div className="border-2 border-dashed border-green-300 rounded-lg h-40 mb-6 flex flex-col items-center justify-center text-gray-500 text-sm relative">
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
              id="upload"
            />
               {image ? (
              <div className="relative w-full h-full flex items-center justify-center">
                <img
                  src={URL.createObjectURL(image)}
                  alt="Preview"
        className="max-h-36 max-w-full object-contain rounded"
                />
                  <button
        onClick={() => setImage(null)}
        className="absolute top-2 right-2 bg-white border border-gray-300 rounded-full px-2 text-xs text-red-500 hover:bg-gray-100"
      >
        ✕
      </button>
              </div>
            ) : (
            <label htmlFor="upload" className="cursor-pointer text-center w-full h-full flex flex-col items-center justify-center ">
              <div className="flex flex-col items-center border-green-400">
                <span className="text-4xl">🖼</span>
                <p className="mt-2">
                  Drop logo here or <span className="text-green-600">browse</span>
                </p>
                <p className="text-xs">Maximum size: 5MB</p>
              </div>
            </label>
            )}
          </div>
          {/* Item Name */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Item Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              placeholder="Enter Item name"
              className="w-full border border-green-400 rounded-md px-4 py-2 focus:outline-none focus:ring-1 focus:ring-green-500"
            />
          </div>

          {/* Category + Price */}
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Category <span className="text-red-500">*</span>
              </label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full border  rounded-md px-4 py-2 border-green-400"
                aria-label="categoryId"
              >
                <option value="">Select item category</option>
                {categories.map((cat: Category) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1 ">
                Price <span className="text-red-500">*</span>
              </label>
              <div className="flex">
                <span className="flex items-center px-3 bg-gray-100 border border-r-0 border-green-400 rounded-l-md text-sm text-gray-500">
                  ETB
                </span>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="Enter item price"
                  className="w-full border border-green-400 rounded-r-md px-4 py-2"
                />
              </div>
            </div>
          </div>

          {/* Ingredients */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Ingredients <span className="text-red-500">*</span>
            </label>
            <textarea
              value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
              placeholder="Write item Ingredients"
              rows={3}
              className="w-full border border-green-300 rounded-md px-4 py-2"
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-4 mt-6">
            <button
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              className="px-6 py-2 bg-green-600 text-white font-semibold rounded hover:bg-green-700"
            >
              Add Item to menu
            </button>
          </div>
        </div>
      </div>

      {isSuccess && (
  <div className="absolute inset-0 bg-white/90 flex items-center justify-center z-50 rounded-lg">
    <div className="text-center">
      <div className="text-green-600 text-5xl mb-4">✅</div>
      <p className="text-lg font-semibold">Menu item added successfully!</p>
    </div>
  </div>
)}

    </div>
  );
};

export default ItemModal;