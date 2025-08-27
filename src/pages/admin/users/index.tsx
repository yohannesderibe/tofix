// src/pages/UsersPage.tsx
import React, { useEffect, useMemo, useState } from "react";
import ReusableTable from "../../../components/table/table"; // your existing table wrapper
import { fetchUsers, updateUser, addUser, deleteUser, setUserStatus } from "../../../api/admin/users/users";
import type  User  from "../../../types/user";
import SearchBar from "../../../components/users/SearchBar";
import Pagination from "../../../components/users/Pagination";
import UserRow from "../../../components/users/UserRow";
import UserModal from "../../../components/users/UserModal";
import { v4 as uuidv4 } from "uuid";
import { useAuth } from "../../../context/AuthContext"; // Importing useAuth


const Users: React.FC = () => {
  const [data, setData] = useState<User[]>([]);
  const [, setLoading] = useState(false);

  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [isModalOpen, setModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

   const { hasPrivilege } = useAuth(); // Accessing hasPrivilege from AuthContext
const [isSuccess, setIsSuccess] = useState(false);



  useEffect(() => {
    (async () => {
      setLoading(true);
      const users = await fetchUsers();
      setData(users);
      setLoading(false);
    })();
  }, []);

      // search filter: prioritize full name, but also match phone/email/role
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    // Ensure data is always an array before filtering
    if (!Array.isArray(data)) {
      console.warn('Users data is not an array:', data);
      return [];
    }
    if (!q) return data;
    return data.filter((u) => {
      const full = `${u.firstName} ${u.lastName}`.toLowerCase();
      return (
        full.includes(q) ||
        (u.phone || "").toLowerCase().includes(q) ||
        (u.email || "").toLowerCase().includes(q) ||
        String(u.role || "").toLowerCase().includes(q) ||
        (u.username || "").toLowerCase().includes(q)
      );
    });
  }, [data, query]);

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [totalPages, page]);

  const pageData = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, page, pageSize]);

  const handleOpenAdd = () => {
    setEditingUser(null);
    setModalOpen(true);
  };

  const handleEdit = (u: User) => {
    setEditingUser(u);
    setModalOpen(true);
  };

  const handleToggleStatus = async (id: string) => {
    const found = data.find((d) => d.id === id);
    if (!found) return;
    const isActive = found.status !== "Active"; // toggle target

    // Call the dedicated status endpoint (PATCH with query param)
    await setUserStatus(id, isActive);

    // Optimistically update local state
    setData((prev) => prev.map((p) => (
      p.id === id ? { ...p, status: isActive ? "Active" : "Inactive" } : p
    )));
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this user?")) return;
    await deleteUser(id);
    setData((prev) => prev.filter((p) => p.id !== id));
  };

  const handleSave = async (payload: Partial<User>) => {
    try {
      if (editingUser) {
        // update
        const updated = await updateUser(editingUser.id, payload);
        setData((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));

        setIsSuccess(true);
setTimeout(() => setIsSuccess(false), 2000);

      } else {
      // add - use role ID instead of name
        const newUser: User = {
          id: uuidv4(),
          firstName: payload.firstName || "",
          lastName: payload.lastName || "",
          username: payload.username || `${payload.firstName?.toLowerCase()}.${payload.lastName?.toLowerCase()}`,
          email: payload.email || "",
          phone: payload.phone || "",
          role: String(payload.role || ""), // This will now be the role ID
          status: (payload as any).status || "Active",
          createdAt: new Date().toISOString(),
          avatarUrl: "/images/avatar-placeholder-1.png",
          address: payload.address || "",
          
        };
        
        // Validate role is provided
        if (!newUser.role || newUser.role.trim() === "") {
          throw new Error("Please select a valid role");
        }
        
        const added = await addUser(newUser);
        setData((prev) => [added, ...prev]);
        setPage(1);

        setIsSuccess(true);
setTimeout(() => setIsSuccess(false), 2000);

      }
    } catch (error: any) {
      console.error("Error saving user:", error);
      // Provide better error feedback
      if (error.message?.includes("Role not found")) {
        alert("Error: The selected role is not valid. Please choose from available roles.");
      } else {
        alert(`Error: ${error.message || "Failed to save user"}`);
      }
      throw error;
    }
  };

  const columns = [
    { key: "name", label: "User Full Name", align: "left" as const },
    { key: "role", label: "Role", align: "left" as const },
    { key: "phone", label: "Phone Number", align: "left" as const },
    { key: "email", label: "Email", align: "left" as const },
    { key: "createdAt", label: "Added On", align: "left" as const },
    { key: "status", label: "Status", align: "center" as const },
    { key: "actions", label: "Actions", align: "right" as const },
  ];

  return (
    <div className="p-6 relative">
      {/* <div className="flex items-center justify-between mb-6"> */}
   <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-2 sm:gap-3">
  {/* Search bar */}
  <div className="w-full sm:w-auto">
    <SearchBar query={query} onChange={setQuery} />
  </div>


  {/* Add button */}
  <div className="flex justify-center sm:justify-end w-full sm:w-auto">
{hasPrivilege("add_user") && (    
  <button
      onClick={handleOpenAdd}
      className="px-3 py-1.5 sm:px-4 sm:py-2 bg-green-600 text-white rounded-md text-xs sm:text-sm font-medium shadow hover:bg-green-700 transition-colors"
    >
      + Add New User
    </button>
)}
  </div>
</div>


      {/* </div> */}

      <div>
        <ReusableTable columns={columns} data={pageData} stickyLastColumn={true} renderRow={(row) => {
 
          
          // row is a User because pageData contains users
          const user = row as User;
          return (
            <UserRow
              key={user.id}
              user={user}
              // index={idx}
              onEdit={handleEdit}
              onToggleStatus={handleToggleStatus}
              onDelete={handleDelete}
            />
          );
        }} />
      </div>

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

      <UserModal
        open={isModalOpen}
        onClose={() => setModalOpen(false)}
        initial={editingUser ?? undefined}
        onSave={handleSave}
        isEdit={Boolean(editingUser)}
      />
      {isSuccess && (
  <div className="absolute inset-0 bg-white/90 flex items-center justify-center z-[9999] rounded-lg">
    <div className="text-center animate-fade-in">
      <div className="text-green-600 text-5xl mb-4">✅</div>
      <p className="text-lg font-semibold">
        {editingUser ? "User updated successfully!" : "User added successfully!"}
      </p>
    </div>
  </div>
)}

    </div>
  );
};
export default Users;