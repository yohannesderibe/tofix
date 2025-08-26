import React, { useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Typography,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
// import  { type AddRoleModalProps} from "../../types/Role";

// interface AddRoleModalProps {
//   open: boolean;
//   onClose: () => void;
//   onSubmit: (data: {
//     name: string;
//     description: string;
//     privileges: string[];
//   }) => void;
// }
const privilegeGroups = {
  "View Privileges": ["View Users", "View Merchants"],
  "Add Privileges": ["Add User", "Add Merchant"],
  "Update Privileges": ["Update User", "Update Merchant"],
  "Delete Privileges": ["Delete User", "Delete Merchant"],
};

const AddRoleModal = ({ open, onClose, onSubmit }) => {
  const [roleTitle, setRoleTitle] = useState("");
  const [roleRemarks, setRoleRemarks] = useState("");
  const [selectedPrivileges, setSelectedPrivileges] = useState<string[string|null]>([]);

  const handlePrivilegeClick = (priv) => {
    if (!selectedPrivileges.includes(priv)) {
      setSelectedPrivileges([...selectedPrivileges, priv]);
    }
  };

  const handleRemovePrivilege = (priv) => {
    setSelectedPrivileges(selectedPrivileges.filter((p) => p !== priv));
  };

  const handleSubmit = () => {
    if (!roleTitle.trim() || !roleRemarks.trim()) {
      alert("Please fill out both role title and remarks.");
      return;
    }

    onSubmit({
      name: roleTitle,
      description: roleRemarks,
      privileges: selectedPrivileges,
    });

    // Reset on close
    setRoleTitle("");
    setRoleRemarks("");
    setSelectedPrivileges([]);
    onClose();
  };

  const customTextFieldStyles = {
    "& .MuiOutlinedInput-root": {
      borderRadius: "8px",
      fontFamily: "'Inter Tight', sans-serif",
      "& fieldset": {
        borderColor: "#3CA32B",
      },
      "&:hover fieldset": {
        borderColor: "#349826",
      },
      "&.Mui-focused fieldset": {
        borderColor: "#3CA32B",
        boxShadow: "0px 0px 0px 4px rgba(60, 163, 43, 0.25)",
      },
    },
    // Input placeholder color
    "& input::placeholder": {
      color: "#9CA3AF",
      opacity: 1,
    },
    // Label color (default, focused, and shrink states)
    "& .MuiInputLabel-root": {
      color: "#9CA3AF",
    },
    "& .MuiInputLabel-root.Mui-focused": {
      color: "#9CA3AF !important",
    },
    "& .MuiInputLabel-root.MuiFormLabel-filled": {
      color: "#9CA3AF",
    },
    "& .MuiInputLabel-shrink": {
      color: "#9CA3AF !important",
    },
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle sx={{ pb: 1 }}>
        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Typography sx={{ fontWeight: 500, color: "Gray/500" }}>Add New Role</Typography>
          <IconButton aria-label="close" onClick={onClose} sx={{ color: "#DC2626" }}>
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>
      <DialogContent>
        <Box sx={{ border: "1px solid #E5E7EB", borderRadius: 2, backgroundColor: "#F9FAFB", p: 2, mt: 2 }}>
          <Typography variant="subtitle2" sx={{ color: "Gray/500", mb: 1.5 }}>
            Business location address and contact
          </Typography>
          <Box sx={{ borderBottom: "1px solid #E5E7EB", mb: 2 }} />
          <Box display="flex" gap={2}>
            <TextField
              fullWidth
              label="Role Title"
              variant="outlined"
              value={roleTitle}
              onChange={(e) => setRoleTitle(e.target.value)}
              required
              sx={customTextFieldStyles}
            />
            <TextField
              fullWidth
              label="Role Remarks"
              variant="outlined"
              value={roleRemarks}
              onChange={(e) => setRoleRemarks(e.target.value)}
              required
              sx={customTextFieldStyles}
            />
          </Box>
        </Box>

        <Box display="flex" gap={4} mt={4} flexWrap="wrap">
          {/* Added Privileges */}
          <Box flex={1} minWidth="250px">
            <Typography variant="subtitle1" color="Gray/500" sx={{ mb: 1, fontWeight: 500 }}>
              Added Privilege
            </Typography>
            <Box
              sx={{
                border: "1px solid #E5E7EB",
                borderRadius: 2,
                p: 2,
                backgroundColor: "#F9FAFB",
                minHeight: 200,
              }}
            >
              {selectedPrivileges.length === 0 ? (
                <Typography variant="body2" color="text.secondary">
                  No privileges added.
                </Typography>
              ) : (
                selectedPrivileges.map((priv, index) => (
                  <Box
                    key={index}
                    display="flex"
                    alignItems="center"
                    justifyContent="space-between"
                    sx={{
                      backgroundColor: "#E6F4EA",
                      color: "#256029",
                      px: 2,
                      py: 1,
                      mb: 1,
                      borderRadius: 1,
                    }}
                  >
                    <Typography fontSize={14}>{priv}</Typography>
                    <IconButton
                      size="small"
                      onClick={() => handleRemovePrivilege(priv)}
                    >
                      <CloseIcon fontSize="small" sx={{ color: "#DC2626" }} />
                    </IconButton>
                  </Box>
                ))
              )}
            </Box>
          </Box>

          {/* Available Privileges */}
          <Box flex={2} minWidth="300px">
            <Typography variant="subtitle1" color="Gray/500" sx={{ mb: 1, fontWeight: 500 }}>
              Privileges
            </Typography>
            <Box
              display="flex"
              flexDirection="column"
              gap={2}
              sx={{
                border: "1px solid #E5E7EB",
                borderRadius: 2,
                p: 2,
                backgroundColor: "#F9FAFB",
              }}
            >
              {Object.entries(privilegeGroups).map(([group, privileges]) => (
                <Box key={group}>
                  <Typography fontWeight={500} fontSize={14} mb={1}>
                    {group}
                  </Typography>
                  <Box display="flex" flexWrap="wrap" gap={1}>
                    {privileges.map((priv) => {
                      const selected = selectedPrivileges.includes(priv);
                      return (
                        <Button
                          key={priv}
                          variant={selected ? "contained" : "outlined"}
                          size="small"
                          onClick={() => handlePrivilegeClick(priv)}
                          sx={{
                            backgroundColor: selected ? "#3CA32B" : "transparent",
                            color: selected ? "#fff" : "#000",
                            borderColor: selected ? "#3CA32B" : "#D1D5DB",
                            textTransform: "none",
                            fontSize: "0.75rem",
                            fontFamily: "'Inter Tight', sans-serif",
                            "&:hover": {
                              backgroundColor: selected ? "#349826" : "#F3F4F6",
                              borderColor: selected ? "#349826" : "#D1D5DB",
                            },
                            "&:focus": {
                              backgroundColor: selected ? "#349826" : "#F3F4F6",
                              borderColor: "#3CA32B",
                            },
                          }}
                        >
                          {priv}
                        </Button>
                      );
                    })}
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button
          onClick={onClose}
          variant="outlined"
          sx={{
            fontFamily: "'Inter Tight', sans-serif",
            borderColor: "#3CA32B",
            color: "#3CA32B",
            textTransform: "none",
            "&:hover": {
              borderColor: "#349826",
              backgroundColor: "#F0FDF4",
            },
          }}
        >
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          sx={{
            backgroundColor: "#3CA32B",
            color: "#fff",
            fontFamily: "'Inter Tight', sans-serif",
            textTransform: "none",
            "&:hover": {
              backgroundColor: "#349826",
            },
          }}
        >
          Add Role
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddRoleModal;
