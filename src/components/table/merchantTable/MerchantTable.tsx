import React, { useState } from "react";
import ReusableTable from "../table";
import { TableRow, TableCell } from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import DropdownMenu from "../../reusable/AdminDropdownMenu";
import { setMerchantStatus } from "../../../api/admin/EnableDisable";
import MerchantDetailModal from "../../../modals/MerchantDetailModal";
import EditMerchantModal from "../../reusable/EditMerchantModal";
import { updateMerchant } from "../../../api/admin/updateMerchant";
import { fetchMerchants } from "../../../api/admin/MerchantTable";
import { useNavigate } from "react-router-dom";
import Pagination from "../../users/Pagination";
import { type Merchant, type MerchantsData } from "../../../types/Merchant";

import styles from "./MerchantTable.module.css";



interface MerchantTableProps {
  merchants: MerchantsData;
  setMerchants: React.Dispatch<React.SetStateAction<MerchantsData>>;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  pageSize?: number;
  setPageSize?: (size: number) => void;
}

const MerchantTable: React.FC<MerchantTableProps> = ({
  merchants,
  setMerchants,
  currentPage,
  setCurrentPage,
  pageSize = 10,
  setPageSize = () => {}
}) => {
  const [editOpen, setEditOpen] = useState<boolean>(false);
  const [editingMerchant, setEditingMerchant] = useState<Merchant | null>(null);
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedMerchant, setSelectedMerchant] = useState<Merchant | null>(null);
  const [viewDetailOpen, setViewDetailOpen] = useState<boolean>(false);
  const [detailId, setDetailId] = useState<string | null>(null);
  const [selectedMerchants, setSelectedMerchants] = useState<string[]>([]);

  const tableData= Array.isArray(merchants.items) ? merchants.items : [];

  const handleSelectMerchant = (id: string) => {
    setSelectedMerchants((prev) => 
      prev.includes(id) ? prev.filter((merchantId) => merchantId !== id) : [...prev, id]
    );
  };

  const handleBulkStatusUpdate = async (isActive: boolean) => {
    try {
      for (const merchantId of selectedMerchants) {
        await setMerchantStatus(merchantId, isActive);
      }
      const fresh = await fetchMerchants(currentPage, 10);
      setMerchants(fresh);
      setSelectedMerchants([]);
      alert(`✅ Merchants updated to ${isActive ? "Active" : "Inactive"} successfully!`);
    } catch (err) {
      console.error("Bulk update error:", err);
      alert("Failed to update merchants");
    }
  };

  const handleEdit = (merchant:any) => {
    setEditingMerchant(merchant);
    setEditOpen(true);
  };

  const handleSaveEdit = async (formData: FormData) => {
    try {
      await updateMerchant(formData);
      const fresh = await fetchMerchants(currentPage, 10);
      setMerchants(fresh);
      setEditOpen(false);
      alert("✅ Merchant updated successfully!");
    } catch (err) {
      console.error("Update error:", err);
      alert("Failed to update merchant");
    }
  };

  const handleViewDetail = (merchant:any) => {
    if (!merchant?.id) return;
    setDetailId(merchant.id);
    setViewDetailOpen(true);
  };

  const handleMenuOpen = (event: React.MouseEvent<HTMLButtonElement>, merchant: Merchant) => {
    setAnchorEl(event.currentTarget);
    setSelectedMerchant(merchant);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setSelectedMerchant(null);
  };

  const handleToggleStatus = async (merchant: any) => {
    try {
      const newStatus = merchant.status === "Active" ? false : true;
      await setMerchantStatus(merchant.id, newStatus);

      setMerchants((prev) => ({
        ...prev,
        items: prev.items.map((m) =>
          m.id === merchant.id ? { ...m, status: newStatus ? "Active" : "Inactive" } : m
        )
      }));
    } catch (error) {
      console.error("❌ Error updating status:", error);
      alert("Failed to update merchant status");
    } finally {
      handleClose();
    }
  };

  return (
    <div>
      <div className={styles['bulk-actions-container']}>
        {selectedMerchants.length >= 2 && (
          <>
            {selectedMerchants.every(id => {
              const merchant = merchants.items.find(m => m.id === id);
              return merchant?.status === 'Inactive';
            }) && (
              <button 
                onClick={() => handleBulkStatusUpdate(true)}
                className={styles['activate-button']}
              >
                Activate Selected ({selectedMerchants.length})
              </button>
            )}
            
            {selectedMerchants.every(id => {
              const merchant = merchants.items.find(m => m.id === id);
              return merchant?.status === 'Active';
            }) && (
              <button 
                onClick={() => handleBulkStatusUpdate(false)}
                className={styles['deactivate-button']}
              >
                Deactivate Selected ({selectedMerchants.length})
              </button>
            )}
          </>
        )}
      </div>

      <ReusableTable
        columns={[
          { label: "Select", key: "select" },
          { label: "#", key: "id" },
          { label: "Logo", key: "logo" },
          { label: "Merchants Name", key: "name" },
          { label: "Contact Person", key: "contactPerson" },
          { label: "Contact Information", key: "phoneNumber" },
          { label: "Added on", key: "addedOn" },
          { label: "Status", key: "status" },
          { label: "Actions", key: "actions" }
        ]}
        data={tableData}
        stickyLastColumn={true}
        renderRow={(merchant: Merchant, index: number) => (
          <TableRow key={merchant.id}>
            <TableCell>
              <input 
                aria-label="select"
                type="checkbox" 
                checked={selectedMerchants.includes(merchant.id)} 
                onChange={() => handleSelectMerchant(merchant.id)} 
              />
            </TableCell>
            <TableCell>{(currentPage - 1) * pageSize + index + 1}</TableCell>
            <TableCell>
              <img 
                src={merchant.imageUrl && merchant.imageUrl !== 'N/A' 
                  ? `${merchant.imageUrl}` 
                  : 'https://via.placeholder.com/50x50?text=No+Image'} 
                alt={merchant.name} 
                className="w-8 h-8 rounded-full object-cover"
              />
            </TableCell>
            <TableCell>{merchant.name}</TableCell>
            <TableCell>{merchant.contactPerson}</TableCell>
            <TableCell>
              {merchant.phoneNumber && merchant.phoneNumber !== 'N/A' ? (
                <div className="flex items-center">
                  <span>{merchant.phoneNumber}</span>
                </div>
              ) : 'N/A'}
            </TableCell>
            <TableCell>{merchant.addedOn}</TableCell>
            <TableCell >
              <span
                className={`text-xs px-2 py-1 rounded-full ${
                  merchant.status === "Active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                }`}
              >
                {merchant.status}
              </span>
            </TableCell>
            <TableCell style={{ 
              position: 'sticky',
              right: 0,
              backgroundColor: 'white',
              zIndex: 10,
              boxShadow: '-2px 0 4px rgba(0, 0, 0, 0.1)'
            }}>
              <button aria-label="open" onClick={(e) => handleMenuOpen(e, merchant) } >
                <MoreVertIcon />
              </button>

              {selectedMerchant?.id === merchant.id && (
                <DropdownMenu
                  anchorEl={anchorEl}
                  onClose={handleClose}
                  onView={() => handleViewDetail(merchant)}
                  onQRManage={(id) => navigate(`/merchant-qr/${id}`)}
                  onEdit={() => handleEdit(selectedMerchant)}
                  onCategory={() => console.log("Categories:", selectedMerchant)}
                  onMenuManage={() => console.log("Managing Menu:", selectedMerchant)}
                  onDisable={() => handleToggleStatus(selectedMerchant)}
                  status={selectedMerchant?.status === "Active" ? "Active" : "Inactive"}
                  merchantId={selectedMerchant?.id ? parseInt(selectedMerchant.id) : 0}
                />
              )}
            </TableCell>
          </TableRow>
        )}
      />

      <Pagination
        page={currentPage}
        pageSize={pageSize}
        total={merchants.totalCount || tableData.length}
        onPageChange={setCurrentPage}
        onPageSizeChange={setPageSize}
      />

      {viewDetailOpen && detailId && (
        <MerchantDetailModal open={viewDetailOpen} onClose={() => setViewDetailOpen(false)} merchantId={detailId} />
      )}

      {editOpen && editingMerchant && (
        <EditMerchantModal open={editOpen} onClose={() => setEditOpen(false)} merchant={editingMerchant} onSave={handleSaveEdit} />
      )}
    </div>
  );
};

export default MerchantTable;
