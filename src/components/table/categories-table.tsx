import React, { useState, useEffect } from "react";
import ReusableTable from "./table";
import DeleteModal from "../reusable/DeleteModal";
import EditModal from "../reusable/EditCategoryModal";
import { IconButton, Menu, MenuItem, Chip } from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import DriveFileRenameOutlineIcon from "@mui/icons-material/DriveFileRenameOutline";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import {
  getCategories,
  deleteCategory,
  editCategory as editCategoryAPI,
  type Category,
} from "../../api/admin/categoryApi";
import Pagination from "../users/Pagination";


const columns = [
  { label: "#", key: "id" },
  { label: "Photo", key: "photo" },
  { label: "Category Name", key: "name" },
  { label: "Description", key: "description" },
  { label: "Added on", key: "addedOn" },
  { label: "Status", key: "status" },
  { label: "Actions", key: "actions" },
];

interface CategoryTableProps {
  search?: string;
  refreshTrigger?: number;
  onDataChange?: (categories: Category[]) => void;
}

// const BASE_URL = "https://localhost:7248/";

const CategoryTable: React.FC<CategoryTableProps> = ({
  search = "",
  refreshTrigger,
  onDataChange,
}) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [anchorEls, setAnchorEls] = useState<(null | HTMLElement)[]>([]);
  const [deleteIndex, setDeleteIndex] = useState<number | null>(null);
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [editCategoryData, setEditCategoryData] = useState<Category | null>(
    null
  );

  const [page, setPage] = useState(1);
const [pageSize, setPageSize] = useState(5);


  const fetchCategories = async () => {
    try {
      const data = await getCategories();
      setCategories(data);
      onDataChange?.(data);
    } catch (error) {
      console.error("❌ Failed to fetch categories:", error);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, [refreshTrigger]);

  const filteredCategories = categories.filter((cat) =>
    cat.name?.toLowerCase().includes(search.toLowerCase())
  );

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, index: number) => {
    const newEls = [...anchorEls];
    newEls[index] = event.currentTarget;
    setAnchorEls(newEls);
  };

  const handleMenuClose = (index: number) => {
    const newEls = [...anchorEls];
    newEls[index] = null;
    setAnchorEls(newEls);
  };

  const handleDeleteConfirm = async () => {
    if (deleteIndex !== null) {
      const categoryToDelete = filteredCategories[deleteIndex];
      const categoryId = categoryToDelete?.id;
      const token = localStorage.getItem("token");

      if (!categoryId || !token) {
        alert("Error: Missing category ID or token");
        setDeleteIndex(null);
        return;
      }

      try {
        await deleteCategory(categoryId, token);
        await fetchCategories();
        alert(`✅ Category "${categoryToDelete.name}" deleted successfully!`);
      } catch (error: any) {
        console.error("❌ Delete error:", error);
        alert(`❌ ${error.message || "Failed to delete category"}`);
      }

      setDeleteIndex(null);
    }
  };

  const startIndex = (page - 1) * pageSize;
const endIndex = startIndex + pageSize;

const paginatedCategories = filteredCategories.slice(startIndex, endIndex);
console.log("📦 Paginated Categories:", paginatedCategories);
  const handleEdit = (index: number) => {
    setEditCategoryData(filteredCategories[index]);
    setEditIndex(index);
  };

  const handleEditSave = async (updatedData: FormData, id: string) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("Token not found");

      await editCategoryAPI(id, updatedData, token);
      await fetchCategories();

      setEditIndex(null);
      setEditCategoryData(null);
      // alert("✅ Category updated successfully!");
    } catch (error: any) {
      console.error("❌ Failed to update category:", error);
      alert(`❌ ${error.message || "Error updating category"}`);
    }
  };

  return (
    <>
      <ReusableTable
        columns={columns}
        data={filteredCategories}
        stickyLastColumn={true}
        renderRow={(row, index) => {
              console.log("📦 Row data:", row); // <-- ADD THIS LINE

          const imageUrl = row.imageUrl
            ? `${row.imageUrl}`
            //`${BASE_URL}${row.imageUrl}`
            : null;

          return (
            <tr key={row.id}>
              <td>{index + 1}</td>
              <td>
                <div className="h-12 w-12">
                  {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt={row.name || "Category"}
                      className="h-12 w-12 rounded object-cover"
                    
                    />
                  ) : (
                    <div className="h-12 w-12 flex items-center justify-center bg-gray-200 text-sm text-gray-500 rounded">
                      {row.name?.charAt(0)?.toUpperCase() || "C"}
                    </div>
                  )}
                </div>
              </td>
              <td>{row.name}</td>
              <td>{row.description}</td>
              <td>
                {row.createdAt
                  ? new Date(row.createdAt).toLocaleDateString("en-US", {
                      month: "2-digit",
                      day: "2-digit",
                      year: "numeric",
                    })
                  : "N/A"}
              </td>
              <td>
                <Chip
                  label={row.status || "Active"}
                  color={row.status === "Active" ? "success" : "default"}
                  size="small"
                />
              </td>
              <td className="sticky-action-cell">
                <IconButton onClick={(e) => handleMenuOpen(e, index)}>
                  <MoreVertIcon />
                </IconButton>
                <Menu
                  anchorEl={anchorEls[index]}
                  open={Boolean(anchorEls[index])}
                  onClose={() => handleMenuClose(index)}
                >
                  <MenuItem
                    onClick={() => {
                      handleMenuClose(index);
                      handleEdit(index);
                    }}
                  >
                    <DriveFileRenameOutlineIcon fontSize="small" />
                    Edit
                  </MenuItem>
                  <MenuItem
                    onClick={() => {
                      handleMenuClose(index);
                      setDeleteIndex(index);
                    }}
                    style={{ color: "red" }}
                  >
                    <DeleteOutlineIcon fontSize="small" />
                    Remove
                  </MenuItem>
                </Menu>
              </td>
            </tr>
          );
        }}
      />
      <Pagination
  page={page}
  pageSize={pageSize}
  total={filteredCategories.length}
  onPageChange={setPage}
  onPageSizeChange={(size) => {
    setPageSize(size);
    setPage(1); // reset to first page when size changes
  }}
/>


      <DeleteModal
        open={deleteIndex !== null}
        onClose={() => setDeleteIndex(null)}
        onConfirm={handleDeleteConfirm}
      />
      <EditModal
        open={editIndex !== null}
        category={editCategoryData}
        onClose={() => {
          setEditIndex(null);
          setEditCategoryData(null);
        }}
        onSave={handleEditSave}
      />
    </>
  );
};

export default CategoryTable;
