import React from "react";
import { Menu, MenuItem } from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import BlockIcon from "@mui/icons-material/Block";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";

interface Props {
  anchorEl: HTMLElement | null;
  onClose: () => void;
  onView: () => void;
  onQRManage: (merchantId: number) => void; // ✅ pass merchantId
  onEdit: () => void;
  onCategory: () => void;
  onMenuManage: () => void;
  onDisable: () => void;
  status: "Active" | "Inactive";
  merchantId: number; // ✅ receive merchantId as prop
}

const DropdownMenu: React.FC<Props> = ({
  anchorEl,
  onClose,
  onView,
  onEdit,
  onDisable,
  status,
}) => {
  const open = Boolean(anchorEl);

  return (
    <Menu anchorEl={anchorEl} open={open} onClose={onClose} className="shadow-xl">
      <MenuItem onClick={onView}>
        <VisibilityIcon fontSize="small" className="mr-2 text-gray-500" /> View Detail
      </MenuItem>

      <MenuItem onClick={onEdit}  >
        <EditIcon fontSize="small" className="mr-2 text-yellow-500" /> 
        <span className="text-yellow-400" > Edit Information </span>
      </MenuItem>

      <MenuItem onClick={onDisable}>
  {status === "Active" ? (
    <>
      <BlockIcon fontSize="small" className="mr-2 text-red-500" />
      <span className="text-red-500">Disable</span>
    </>
  ) : (
    <>
      <ThumbUpIcon fontSize="small" className="mr-2 text-green-500" />
      <span className="text-green-500">Enable</span>
    </>
  )}
</MenuItem>
    </Menu>
  );
};

export default DropdownMenu;
