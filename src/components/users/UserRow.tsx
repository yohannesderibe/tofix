// src/components/users/UserRow.tsx
import React from "react";
import {
  TableRow,
  TableCell,
  Avatar,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Button,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  styled
} from "@mui/material";
import DriveFileRenameOutlineIcon from "@mui/icons-material/DriveFileRenameOutline";
import DisabledByDefaultIcon from "@mui/icons-material/DisabledByDefault";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { useAuth } from "../../context/AuthContext"; // Importing useAuth

// interface User {
//   id: string;
//   firstName: string;
//   lastName: string;
//   username?: string;
//   email: string;
//   phone: string;
//   role: string;
//   status: "Active" | "Inactive";
//   createdAt: string; // ISO
//   avatarUrl?: string;
//   address?: string;
// }

const fullName = (u:any) => `${u.firstName} ${u.lastName}`;

// interface Props {
//   user: User;
//   onEdit: (u: User) => void;
//   onToggleStatus: (id: string) => void;
//   onDelete: (id: string) => void;
// }

// Styled components for customizing the menu
const StyledMenu = styled(Menu)({
  '& .MuiPaper-root': {
    minWidth: '140px',
    borderRadius: '6px',
    boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.15)',
  },
});

const StyledMenuItem = styled(MenuItem)({
  padding: '6px 12px',
  '& .MuiListItemIcon-root': {
    minWidth: '36px',
  },
});

// Custom CSS classes for colors
const menuItemStyles = {
  edit: {
    color: '#757575', // Light grey
    iconColor: '#757575'
  },
  markInactive: {
    color: '#EDC001', // Yellow/Orange
    iconColor: '#EDC001'
  },
  markActive: {
    color: '#FF0000', // Red
    iconColor: '#FF0000'
  },
  delete: {
    color: '#d32f2f', // Red
    iconColor: '#d32f2f'
  }
};

const UserRow = ({ user, onEdit, onToggleStatus, onDelete }) => {
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = React.useState(false);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const menuOpen = Boolean(anchorEl);
  const { hasPrivilege } = useAuth(); // Accessing hasPrivilege from AuthContext

  const handleMenuClick = (event:any) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleDeleteClick = () => {
    setIsDeleteDialogOpen(true);
    handleMenuClose();
  };

  const handleConfirmDelete = () => {
    setIsDeleteDialogOpen(false);
    onDelete(user.id);
  };

  return (
    <>
      <TableRow hover key={user.id} className="align-middle">
        <TableCell>
          <div className="flex items-center gap-3">
            <Avatar alt={user.firstName} src={user.avatarUrl} />
            <div>
              <div className="font-semibold">{fullName(user)}</div>
              <div className="text-xs text-gray-500">{user.username}</div>
            </div>
          </div>
        </TableCell>

        <TableCell>{user.role}</TableCell>
        <TableCell>{user.phone}</TableCell>
        <TableCell>{user.email}</TableCell>
        <TableCell>{new Date(user.createdAt).toLocaleDateString()}</TableCell>
        <TableCell>
          <span
            className={`px-2 py-1 rounded text-xs ${
              user.status === "Active"
                ? "bg-green-100 text-green-800"
                : "bg-gray-100 text-gray-700"
            }`}
          >
            {user.status}
          </span>
        </TableCell>

        <TableCell
          align="right"
          style={{
            position: "sticky",
            right: 0,
            backgroundColor: "white",
            zIndex: 10,
            boxShadow: "-2px 0 4px rgba(0, 0, 0, 0.1)",
          }}
        >
          <button
          type="button"
            onClick={handleMenuClick}
            className="p-1 rounded hover:bg-gray-100"
            aria-label="actions"
            aria-controls={menuOpen ? 'user-menu' : undefined}
            aria-haspopup="true"
            aria-expanded={menuOpen ? 'true' : undefined}
          >
            <MoreVertIcon fontSize="medium" />
          </button>

          <StyledMenu
            id="user-menu"
            anchorEl={anchorEl}
            open={menuOpen}
            onClose={handleMenuClose}
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            transformOrigin={{ vertical: "top", horizontal: "right" }}
            MenuListProps={{
              'aria-labelledby': 'actions-button',
            }}
          >
            
            <StyledMenuItem
              onClick={() => {
                handleMenuClose();
                onEdit(user);
              }}
              style={{ color: menuItemStyles.edit.color }}
            >
              <ListItemIcon>
                <DriveFileRenameOutlineIcon 
                  fontSize="small" 
                  style={{ color: menuItemStyles.edit.iconColor }} 
                />
              </ListItemIcon>
              <ListItemText 
                primary="Edit User" 
                primaryTypographyProps={{ fontSize: '14px' }} 
              />
            </StyledMenuItem>

            <StyledMenuItem
              onClick={() => {
                handleMenuClose();
                onToggleStatus(user.id);
              }}
              style={{ 
                color: user.status === "Active" 
                  ? menuItemStyles.markInactive.color 
                  : menuItemStyles.markActive.color 
              }}
            >
              <ListItemIcon>
                <DisabledByDefaultIcon 
                  fontSize="small" 
                  style={{ 
                    color: user.status === "Active" 
                      ? menuItemStyles.markInactive.iconColor 
                      : menuItemStyles.markActive.iconColor 
                  }} 
                />
              </ListItemIcon>
              <ListItemText 
                primary={user.status === "Active" ? "Mark as Inactive" : "Mark as Active"} 
                primaryTypographyProps={{ fontSize: '14px' }}
              />
            </StyledMenuItem>
{hasPrivilege("delete_user") && (
            <StyledMenuItem 
              onClick={handleDeleteClick} 
              style={{ color: menuItemStyles.delete.color }}
            > 
              <ListItemIcon>
                <DeleteOutlineIcon 
                  fontSize="small" 
                  style={{ color: menuItemStyles.delete.iconColor }} 
                />
              </ListItemIcon>
             
              <ListItemText 
                primary="Delete User" 
                primaryTypographyProps={{ fontSize: '14px' }}
              /> 
            </StyledMenuItem>
          )}
          </StyledMenu>
          
        </TableCell>
      </TableRow>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={isDeleteDialogOpen}
        onClose={() => setIsDeleteDialogOpen(false)}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">Confirm Delete</DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            Are you sure you want to delete {fullName(user)}? This action cannot
            be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setIsDeleteDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleConfirmDelete} color="error" autoFocus>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default UserRow;