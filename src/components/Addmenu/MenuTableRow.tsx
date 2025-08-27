import React from "react";
import {
  TableRow,
  TableCell,
  IconButton,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import EditIcon from "@mui/icons-material/DriveFileRenameOutline";
import MenuBookIcon from "@mui/icons-material/AutoAwesome";
import BlockIcon from "@mui/icons-material/DisabledByDefault";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import StatusBadge from "./StatusBadge";
import  menuApi from "../../api/admin/menuApi"; // ✅ correct import
import DeleteMenuModal from "./DeleteMenuModal"; // ✅ correct import



interface Props {
  item: MenuItemData;
  index: number;
  anchorEl: HTMLElement | null;
  onMenuOpen: (e: React.MouseEvent<HTMLElement>, index: number) => void;
  onMenuClose: (index: number) => void;
  onView: (id: string) => void;
  onQRManage: (id: string) => void;
  onEdit: (id: string) => void;
  onCategory: (id: string) => void;
  onMenuManage: (id: string) => void;
  onDisable: (id: string, currentStatus: boolean) => void;
  onStatusToggle: (id: string, currentStatus: boolean) => void;
  onToggleSpecial: () => void; // ✅ Add callback for special toggle
  onDeleteSuccess?: (id: string) => void; // ✅ added optional prop
}

interface MenuItemData {
  id: string;
  imageUrl: string;
  name: string;
  ingredients: string;
  categoryName: string;
  price: number;
  isActive: boolean;
  isSpecial: boolean;
}

// const BASE_URL = "https://localhost:7248/";

const MenuTableRow: React.FC<Props> = ({
  item,
  index,
  anchorEl,
  onMenuOpen,
  onMenuClose,
  // onView,
  // onQRManage,
  onEdit,
  // onCategory,
  // onMenuManage,
  // onDisable,
  onStatusToggle,
  onToggleSpecial, // ✅ Add this prop
  onDeleteSuccess, // ✅ received here
}) => {
  const [deleteModalOpen, setDeleteModalOpen] = React.useState(false);
  const fullImageUrl = `${item.imageUrl}`;
 //  const fullImageUrl = `${BASE_URL}${item.imageUrl}`;

  const handleDeleteClick = () => {
    setDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    try {
      await menuApi.deleteMenuPermanently(item.id); // ✅ only once
      setDeleteModalOpen(false);
      alert("✅ Item deleted successfully.");

      if (onDeleteSuccess) {
        onDeleteSuccess(item.id); // ✅ optional callback
      }
    } catch (error) {
      console.error("❌ Failed to delete:", error);
      alert("Failed to delete menu item.");
    }
  };

  return (
    <>
      <TableRow>
        <TableCell>{index + 1}</TableCell>

        <TableCell>
          <img
            src={fullImageUrl}
            alt={item.name}
            className="w-10 h-10 rounded object-cover"
          />
        </TableCell>

        <TableCell>{item.name}</TableCell>
        <TableCell>{item.ingredients}</TableCell>
        <TableCell>{item.categoryName}</TableCell>
        <TableCell>ETB {item.price.toFixed(2)}</TableCell>

        <TableCell>
          <StatusBadge status={item.isActive ? "Available" : "Unavailable"} />
          {item.isSpecial && (
            <span className="ml-2 text-xs text-purple-600 font-medium">Special</span>
          )}
        </TableCell>

        <TableCell>
          <IconButton onClick={(e) => onMenuOpen(e, index)}>
            <MoreVertIcon />
          </IconButton>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={() => onMenuClose(index)}
            PaperProps={{
              sx: {
                borderRadius: 3,
                boxShadow: 3,
                mt: 1,
                minWidth: 180,
                paddingY: 1,
                border: "1px solid #e0e0e0",
                backgroundColor: "#fff",
              },
            }}
            className="shadow-xl text-gray-500"
          >
            <MenuItem
              onClick={() => {
                onEdit(item.id);
                onMenuClose(index);
              }}
            >
              <ListItemIcon>
                <EditIcon fontSize="small" className="text-gray-500" />
              </ListItemIcon>
              <ListItemText primary="Edit" className="text-gray-500" />
            </MenuItem>

            <MenuItem
              onClick={async () => {
                try {
                  await menuApi.markAsSpecial(item.id, !item.isSpecial);
                  alert(`✅ Menu marked as ${!item.isSpecial ? "Special" : "Unspecial"}`);
                  onToggleSpecial(); // ✅ Call parent callback to refresh data
                  onMenuClose(index);
                } catch (error) {
                  console.error("❌ Failed to update special status:", error);
                  alert("❌ Failed to update special status");
                  onMenuClose(index);
                }
              }}
            >
              <ListItemIcon>
                <MenuBookIcon
                  fontSize="small"
                  className={item.isSpecial ? "text-gray-500" : "text-gray-500"}
                />
              </ListItemIcon>
              <ListItemText
                primary={item.isSpecial ? "Unmark Special" : "Mark as Special"} className="text-gray-500"
              />
            </MenuItem>


            <MenuItem
              onClick={() => {
                onStatusToggle(item.id, item.isActive);
                onMenuClose(index);
              }}
            >
              <ListItemIcon>
                <BlockIcon
                  fontSize="small"
                  className={item.isActive ? "text-yellow-400" : "text-yellow-400"}
                />
              </ListItemIcon>
              <ListItemText
                primary={item.isActive ? "Mark as Unavailable" : "Mark as Available"} className="text-yellow-400"
              />
            </MenuItem>

            <MenuItem
              onClick={() => {
                handleDeleteClick();
                onMenuClose(index);
              }}
            >
              <ListItemIcon>
                <DeleteOutlineIcon fontSize="small" className="text-red-500" />
              </ListItemIcon>
              <ListItemText primary="Delete Item" className="text-red-500" />
            </MenuItem>
          </Menu>
        </TableCell>
      </TableRow>

      {/* 🌟 Render Delete Confirmation Modal */}
      <DeleteMenuModal
        open={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onDelete={handleDeleteConfirm}
      />
    </>
  );
};

export default MenuTableRow;
