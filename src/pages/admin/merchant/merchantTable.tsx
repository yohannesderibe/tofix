import { useEffect, useState } from "react";
import { fetchMerchants } from "../../../api/admin/MerchantTable";
import MerchantTable from "../../../components/table/merchantTable/MerchantTable";
import { useNavigate } from "react-router-dom";
import type { Merchant } from "../../../types/Merchant";
import { useAuth } from "../../../context/AuthContext"; // Importing useAuth
// import { useLocation } from 'react-router-dom';

const MerchantDashboard = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [allMerchants, setAllMerchants] = useState<Merchant[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { hasPrivilege } = useAuth(); // Accessing hasPrivilege from AuthContext

useEffect(() => {
  const getAll = async () => {
    try {
      setLoading(true);
      const data = await fetchMerchants(1, 1000);
      setAllMerchants(data.items);
      setError(null);
    } catch (err) {
      console.error("❌ Failed to fetch merchants:", err);
      setError("Failed to fetch merchants");
    } finally {
      setLoading(false);
    }
  };
  getAll();
}, []);



  // const location = useLocation();
  // const justAdded = location.state?.justAdded;

// Front-end filtering and pagination
const term = searchTerm.trim().toLowerCase();
const filtered = term
  ? allMerchants.filter(m =>
      (m.name || '').toLowerCase().includes(term) ||
      (m.contactPerson || '').toLowerCase().includes(term) ||
      (m.contactInfo || '').toLowerCase().includes(term) ||
      (m.phoneNumber || '').toLowerCase().includes(term) ||
      (m.email || '').toLowerCase().includes(term)
    )
  : allMerchants;
const totalFiltered = filtered.length;
const startIndex = (currentPage - 1) * pageSize;
const currentItems = filtered.slice(startIndex, startIndex + pageSize);

// Reset to first page on new search
useEffect(() => {
  setCurrentPage(1);
}, [searchTerm, pageSize]);

// Adapter so child updates reflect into allMerchants
const setMerchants = (updater: any) => {
  setAllMerchants((prev) => {
    if (typeof updater === 'function') {
      const prevObj = { items: prev, totalCount: prev.length } as any;
      const nextObj = updater(prevObj);
      if (nextObj && Array.isArray(nextObj.items)) return nextObj.items as Merchant[];
      return prev;
    }
    if (updater && Array.isArray(updater.items)) return updater.items as Merchant[];
    return prev;
  });
};


  return (
    <div className="p-6 space-y-6">
     <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-4">
  {/* 🔍 Search Box comes first */}
  <input
    type="text"
    value={searchTerm}
    onChange={(e) => { setSearchTerm(e.target.value); setError(null); }}
    placeholder="Search merchant"
    className="w-full md:w-1/3 px-4 py-2 rounded-full bg-gray-100 focus:outline-none focus:ring-2 focus:ring-green-400"
  />

  {/* ➕ Add Merchant Button second - Only show if user has "Add Merchant" privilege */}
  {hasPrivilege("add_merchant") && (
    <button 
      onClick={() => navigate("/business-details")}  
      className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md"
    >
      + Add Merchant
    </button>
  )}
</div>


      {loading ? (
        <p>Loading merchants...</p>
      ) : (
        <>
          <MerchantTable 
            merchants={{ items: currentItems, totalCount: totalFiltered }}
            setMerchants={setMerchants}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            pageSize={pageSize}
            setPageSize={(size: number) => setPageSize(size)}
          />
          {error && <p className="text-red-500">{error}</p>}
        </>
      )}
    </div>
  );
};

export default MerchantDashboard;