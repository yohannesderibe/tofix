import  { useEffect, useState, useMemo } from "react";
import ReusableTable from "../../../components/table/table";
// import roleApi, { type CreateRoleRequest, type Privilege } from "../../../api/admin/Roles/roles";
// import type { Role } from "../../../types/Role";
import roleApi, {  type CreateRoleRequest,  type Privilege } from "../../../api/admin/Roles/roles";
import  { type Role } from "../../../types/Role";
import DeleteRoleModal from "../../../components/Roles/DeleteRoleModal";
import AddRoleModal from "../../../components/Roles/AddRoleModal";
import EditRoleModal from "../../../components/Roles/EditRoleModal";
import {
  Button,
  IconButton,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  InputBase,
  InputAdornment
 
} from "@mui/material";
import Pagination from "../../../components/users/Pagination";
import { Tooltip } from "@mui/material"; 

import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  MoreVert as MoreVertIcon,
  Search as SearchIcon,
} from "@mui/icons-material";

const Roles = () => {
  const [roles, setRoles] = useState<Role[]>([]);
  const [privileges, setPrivileges] = useState<Privilege[]>([]);
  const [filteredRoles, setFilteredRoles] = useState<Role[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);
  const [selectedRoleId, setSelectedRoleId] = useState<number | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editRoleData, setEditRoleData] = useState<Role | null>(null);

  useEffect(() => {
    // Load roles and privileges in parallel
    Promise.allSettled([roleApi.getRoles(), roleApi.getPrivileges()])
      .then(([rolesRes, privsRes]) => {
        if (rolesRes.status === 'fulfilled') {
          const data = rolesRes.value;
          setRoles(Array.isArray(data) ? data : []);
          setFilteredRoles(Array.isArray(data) ? data : []);
        } else {
          console.error('Failed to fetch roles:', rolesRes.reason);
          setRoles([]);
          setFilteredRoles([]);
        }
        if (privsRes.status === 'fulfilled') {
          setPrivileges(privsRes.value);
        } else {
          console.warn('Failed to fetch privileges:', privsRes.reason);
        }
      });
  }, []);

  // Filter roles
  useEffect(() => {
    const lower = searchTerm.toLowerCase();
    setFilteredRoles(
      (roles || []).filter((role) => {
        if (!role) return false;
        const name = (role.name || '').toLowerCase();
        const description = (role.description || '').toLowerCase();
        const status = (role.status || '').toLowerCase();
        return name.includes(lower) || description.includes(lower) || status.includes(lower);
      })
    );
  }, [searchTerm, roles]);

  const selectedRole = roles.find((r) => r.id === selectedRoleId);
  const isProtectedRole = selectedRole ? (selectedRole.name || '').toLowerCase() === 'superadmin' : false;
const [page, setPage] = useState(1);
const [pageSize, setPageSize] = useState(10);

const total = filteredRoles.length;
const totalPages = Math.max(1, Math.ceil(total / pageSize));

useEffect(() => {
  if (page > totalPages) setPage(totalPages);
}, [totalPages, page]);

const pageData = useMemo(() => {
  const start = (page - 1) * pageSize;
  return filteredRoles.slice(start, start + pageSize);
}, [filteredRoles, page, pageSize]);

  const formatDate = (value:string) => {
    if (!value) return '';
    const d = new Date(value);
    if (!isNaN(d.getTime())) {
      return d.toLocaleDateString();
    }
    const parts = String(value).split('T')[0];
    return parts || String(value);
  };

  // Menu handlers
  const handleMenuOpen = (event:any, id:number) => {
    setMenuAnchor(event.currentTarget);
    setSelectedRoleId(id);
  };

  const handleMenuClose = () => {
    setMenuAnchor(null);
    // setSelectedRoleId(null);
  };

const handleEdit = () => {
    const roleToEdit = roles.find((r) => r.id === selectedRoleId);
    if (roleToEdit) {
      setEditRoleData(roleToEdit);
      setEditDialogOpen(true);
    }
    handleMenuClose();
  };
  const handleDeleteClick = () => {
    // Prevent deleting protected roles like SuperAdmin
    const role = roles.find((r) => r.id === selectedRoleId);
    if (role && (role.name || '').toLowerCase() === 'superadmin') {
      alert('SuperAdmin role cannot be deleted.');
      setMenuAnchor(null);
      return;
    }
    setDeleteDialogOpen(true);
    handleMenuClose();
    setMenuAnchor(null);
  };

const handleConfirmDelete = async () => {
  if (selectedRoleId) {
    try {
      await roleApi.deleteRole(selectedRoleId);
      const fresh = await roleApi.getRoles();
      setRoles(Array.isArray(fresh) ? fresh : []);
      setFilteredRoles(Array.isArray(fresh) ? fresh : []);
    } catch (err) {
      console.error('Failed to delete role:', err);
      // Fallback: optimistic removal
      setRoles((prev) => prev.filter((role) => role.id !== selectedRoleId));
      setFilteredRoles((prev) => prev.filter((role) => role.id !== selectedRoleId));
    }
  }
  setDeleteDialogOpen(false);
  setSelectedRoleId(null); // ✅ clear only after finishing
};

  return (
    <div className="p-6">
   {/* Top Controls */}
<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-2 sm:gap-3">
  {/* Search bar */}
  <div className="w-full sm:w-auto">
    <InputBase
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      placeholder="Search roles..."
      startAdornment={
        <InputAdornment position="start">
          <SearchIcon sx={{ color: "#9CA3AF", marginRight: "0.25rem" }} />
        </InputAdornment>
      }
      sx={{
        width: "100%",
        height: "48px",
        border: "1px solid #3CA32B",
        borderRadius: "8px",
        px: 2,
        fontSize: "0.875rem",
        fontFamily: "'Inter Tight', sans-serif",
        color: "#000",
        backgroundColor: "#fff",
        "& input::placeholder": {
          color: "#9CA3AF",
          opacity: 1,
        },
        "&:focus-within": {
          boxShadow: "0px 0px 0px 4px rgba(60, 163, 43, 0.25)",
          borderColor: "#3CA32B",
        },
        transition: "box-shadow 0.2s ease, border-color 0.2s ease",
      }}
    />
  </div>
<div className="flex justify-center sm:justify-end w-full sm:w-auto">
  <Button
    variant="contained"
    onClick={() => setAddDialogOpen(true)}
    startIcon={<AddIcon fontSize="small" />}
    sx={{
      backgroundColor: "#3CA32B",
      color: "#fff",
      fontFamily: "'Inter Tight', sans-serif",
      borderRadius: "0.5rem",
      textTransform: "none",
      px: { xs: 2, sm: 3 }, // smaller padding on mobile
      py: { xs: 1, sm: 1.5 },
      fontSize: { xs: "0.75rem", sm: "0.875rem" }, // smaller text on mobile
      "&:hover": {
        backgroundColor: "#349826",
      },
    }}
  >
    Add New Role
  </Button>
</div>

</div>


      {/* Table */}
     <ReusableTable
  columns={[
    { label: "#", key: "id" },
    { label: "Role Title", key: "name" },
    { label: "Remark", key: "description" },
    { label: "Privileges", key: "privileges" },
    { label: "Added on", key: "createdAt" },
    { label: "Actions", key: "actions", align: "center" },
  ]}
  data={pageData}   // ✅ use paginated data
  renderRow={(row, index) => (
    <tr key={row.id ?? `${row.name}-${index}`}>
      <td className="px-4 py-2">{(page - 1) * pageSize + index + 1}</td>
      <td className="px-4 py-2">{row.name}</td>
      <td className="px-4 py-2">{row.description}</td>

<td className="px-4 py-2">
  <div className="max-w-[220px] truncate">
    {Array.isArray(row.privileges) && row.privileges.length > 0 ? (
      <Tooltip
        title={row.privileges.join(", ")}
        arrow
        enterTouchDelay={0}      // show instantly on tap (mobile)
        leaveTouchDelay={3000}   
      >
        <span className="block truncate cursor-pointer text-gray-800">
          {row.privileges.join(", ")}
        </span>
      </Tooltip>
    ) : (
      <span className="text-gray-400 text-sm italic">No privileges</span>
    )}
  </div>
</td>

      <td className="px-4 py-2">{formatDate(row.createdAt)}</td>
      <td className="px-4 py-2 text-center">
        <IconButton onClick={(e) => handleMenuOpen(e, row.id)}>
          <MoreVertIcon />
        </IconButton>
      </td>
    </tr>
  )}
/>


      {/* Menu */}
      <Menu anchorEl={menuAnchor} open={Boolean(menuAnchor)} onClose={handleMenuClose}>
        <MenuItem onClick={handleEdit}>
          <ListItemIcon><EditIcon fontSize="small" /></ListItemIcon>
          <ListItemText>Edit Role</ListItemText>
        </MenuItem>
        <MenuItem onClick={handleDeleteClick} sx={{ color: "#DC2626" }} disabled={isProtectedRole}>
          <ListItemIcon><DeleteIcon fontSize="small" sx={{ color: "#DC2626" }} /></ListItemIcon>
          <ListItemText>Delete Role</ListItemText>
        </MenuItem>
      </Menu>

      {/* Delete Role Modal */}
      <DeleteRoleModal
        open={deleteDialogOpen}
        onClose={() => {
          setDeleteDialogOpen(false);
          setSelectedRoleId(null); // clear selection if user cancels
        }}
        onDeleted={handleConfirmDelete}
        roleId={selectedRoleId}
      />
       <Pagination
        page={page}
        pageSize={pageSize}
        total={total}
        onPageChange={setPage}
        onPageSizeChange={(s) => {
          setPageSize(s);
          setPage(1);
        }}
      />

 {/* Add Role Modal */}
      <AddRoleModal
        open={addDialogOpen}
        onClose={() => setAddDialogOpen(false)}
        onSubmit={async (data: { name: string; description: string; privileges?: string[] }) => {
          const payload:CreateRoleRequest = {
            roleName: data.name,
            roleDescription: data.description,
            createdAt: new Date().toISOString(),
            privilegeIds: (data.privileges || [])
              .map((pName:any) => privileges.find((p) => p.name === pName)?.id)
              .filter((id:any) => typeof id === 'number'),
          };
          try {
            const result = await roleApi.createRole(payload);
            console.log("Successfully created role:", result);
            try {
              const fresh = await roleApi.getRoles();
              setRoles(Array.isArray(fresh) ? fresh : []);
              setFilteredRoles(Array.isArray(fresh) ? fresh : []);
            } catch (refreshErr) {
              // Fallback: insert locally from create response and map privilege names
              const newRole = {
                id: Date.now(),
                name: data.name,
                description: data.description,
                createdAt: new Date().toLocaleDateString(),
                privileges: (data.privileges || []).slice(),
              };
              setRoles((prev) => [newRole, ...prev]);
              setFilteredRoles((prev) => [newRole, ...prev]);
            }
            setAddDialogOpen(false);
          } catch (e:any) {
            console.error("Failed to create role:", e);
            alert(e || 'Failed to create role');
          }
        }}
      />

      {/* Edit Role Modal */}
      <EditRoleModal
        open={editDialogOpen}
        onClose={() => {
          setEditDialogOpen(false);
          setEditRoleData(null);
        }}
        role={editRoleData}
        onSubmit={async (updatedData:Role) => {
          if (!editRoleData) return;

          try {
            // Prepare the payload for the API call
            const payload:CreateRoleRequest = {
              roleName: updatedData.name,
              roleDescription: updatedData.description,
              createdAt: editRoleData.createdAt,
              privilegeIds: (updatedData.privileges || [])
                .map((pName) => privileges.find((p) => p.name === pName)?.id)
                .filter((id): id is number => typeof id === 'number'),
            };

            // Call the API to update the role
            await roleApi.updateRole(editRoleData.id, payload);

            // Refresh the roles list from the server to ensure we have the latest data
            try {
              const fresh = await roleApi.getRoles();
              setRoles(Array.isArray(fresh) ? fresh : []);
              setFilteredRoles(Array.isArray(fresh) ? fresh : []);
            } catch (refreshErr) {
              console.error('Failed to refresh roles after update:', refreshErr);
              // Fallback: update local state optimistically
              const updatedRole = {
                ...editRoleData,
                ...updatedData,
              };
              setRoles((prev) =>
                prev.map((role) =>
                  role.id === updatedRole.id ? updatedRole : role
                )
              );
              setFilteredRoles((prev) =>
                prev.map((role) =>
                  role.id === updatedRole.id ? updatedRole : role
                )
              );
            }

            setEditDialogOpen(false);
            setEditRoleData(null);
          } catch (e:any) {
            console.error("Failed to update role:", e);
            // alert(e?.message || 'Failed to update role');
            alert(e || 'Failed to update role');
          }
        }}
      />
    </div>
  );
};


export default Roles; 
