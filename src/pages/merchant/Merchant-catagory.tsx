import { useState } from 'react';
import CategoriesTable from '../../components/table/categories-table';
import { useNavigate } from 'react-router-dom';
import CategoryForm from '../../components/AddNewCatagory/CategoryForm'
import Top from '../../components/bars/merchant/Navbar'
import { addCategory, type Category} from '../../api/admin/categoryApi';
// import { getCategories, addCategory, type Category } from '../../api/admin/categoryApi';


// ✅ make sure this is imported


const CategoryPage = () => {
  const [search, setSearch] = useState('');
  const currentStep = 2; // Categories
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [, setCategories] = useState<Category[]>([]);
  const [refreshTrigger, setRefreshTrigger] = useState(0); // Add refresh trigger
  const [isSuccess, setIsSuccess] = useState(false); // success state
 
  // Function to trigger table refresh
  const refreshTable = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  // Handle data changes from the table component
  const handleDataChange = (newCategories:any) => {
    setCategories(newCategories);
  };

  const handleAdd = async (newCategoryData:any) => {
    const token = localStorage.getItem("token");

    if (!token) {
      console.error("❌ No token found. Redirecting to login.");
      navigate("/login");
      return;
    }

    try {
      console.log("📤 Submitting category with data:", newCategoryData);

      const response = await addCategory(newCategoryData, token);
      console.log("✅ Category added:", response.data);

      // Close modal first
      setOpen(false);
      
      // Trigger table refresh
      refreshTable();
      
      // Show success message
// Show success overlay
setIsSuccess(true);

// Auto-hide overlay after 2s
setTimeout(() => {
  setIsSuccess(false);
}, 2000);

    } catch (error:any) {
      if (error.response?.status === 401) {
        console.error("🔒 Unauthorized. Redirecting to login...");
        navigate("/login");
      } else {
        console.error("❌ Failed to add category:", error);
        alert("Something went wrong while adding the category.");
      }
    }
  };

  // const handlePrev = () => {
  //   navigate('/');
  // };

  // const handleNext = () => {
  //   navigate('/menu-manager');
  // };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6 space-y-6">
      {/* Step Navigation Bar */}
      <Top currentStep={currentStep} />

      {/* Top Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-2 md:space-y-0">
        <input
          type="text"
          placeholder="Search category..."
          className="w-full md:w-80 px-4 py-2 border rounded-full bg-gray-100 shadow-sm focus:ring-primary  focus:outline-none focus:ring-2 focus:ring-green-400"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button
          className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition-all"
          onClick={() => setOpen(true)}
        >
          + Add Category
        </button>
      </div>

      {/* Table */}
      <CategoriesTable
        search={search}
        refreshTrigger={refreshTrigger}
        onDataChange={handleDataChange}
      />

      {/* Step Buttons */}
      {/* <div className="flex justify-between mt-6">
        <button
          className="px-4 py-2 rounded-md bg-gray-300 hover:bg-gray-400 text-gray-800"
          onClick={handlePrev}
        >
          ← Previous
        </button>
        <button
          className="px-4 py-2 rounded-md bg-green-600 hover:bg-green-700 text-white"
          onClick={handleNext}
        >
          Next →
        </button>
      </div> */}

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 bg-transparent bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-xl relative">
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-red-500"
              onClick={() => setOpen(false)}
            >
              ✕
            </button>
            <div className="p-6">
              <CategoryForm
                onSubmit={handleAdd}
                onClose={() => setOpen(false)}
              />
            </div>
          </div>
        </div>
      )}

{isSuccess && (
  <div className="fixed inset-0 bg-white/90 flex items-center justify-center z-[99999]">
    <div className="text-center animate-fade-in">
      <div className="text-green-600 text-5xl mb-4">✅</div>
      <p className="text-lg font-semibold">Category added successfully!</p>
    </div>
  </div>
)}


    </div>
  );
};

export default CategoryPage;
