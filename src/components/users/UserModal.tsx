import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import type { Role } from "../../types/Role";
import authApi from "../../api/admin/Roles/roles";

interface User {
  id: string;
  firstName: string;
  lastName: string;
  username?: string;
  email: string;
  phone: string;
  role: string;
  status: "Active" | "Inactive";
  createdAt: string; // ISO
  avatarUrl?: string;
  address?: string;
}

export const fullName = (u: User) => `${u.firstName} ${u.lastName}`;

interface Props {
  open: boolean;
  onClose: () => void;
  initial?: Partial<User>;
  onSave: (payload: Partial<User>) => Promise<void>;
  isEdit?: boolean;
}

type FormValues = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: string;
  status: "Active" | "Inactive";
  address?: string;
};

const UserModal: React.FC<Props> = ({ open, onClose, initial, onSave, isEdit = false }) => {
  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const { register, handleSubmit, reset } = useForm<FormValues>({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      role: "",
      status: "Active",
      address: "",
    },
  });

  useEffect(() => {
    const fetchRoles = async () => {
      try {
        setLoading(true);
        const fetchedRoles = await authApi.getRoles();
        setRoles(fetchedRoles);
        setError(null);

        if (!initial) {
          reset({
            firstName: "",
            lastName: "",
            email: "",
            phone: "",
            role: "",
            status: "Active",
            address: "",
          });
        }
      } catch (err) {
        console.error("Error fetching roles:", err);
        setError("Failed to load roles");
        setRoles([]);
      } finally {
        setLoading(false);
      }
    };

    if (open) {
      fetchRoles();
    }
  }, [open, initial, reset]);

  useEffect(() => {
    if (initial && roles.length > 0) {
      const initialRoleId =
        roles.find(
          (r) => r.name === initial.role || String(r.id) === String(initial.role)
        )?.id.toString() || "";

      reset({
        firstName: initial.firstName || "",
        lastName: initial.lastName || "",
        email: initial.email || "",
        phone: initial.phone || "",
        role: initialRoleId || (roles.length > 0 ? roles[0].id.toString() : ""),
        status: initial.status || "Active",
        address: initial.address || "",
      });
    } else if (!initial && roles.length > 0) {
      reset({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        role: roles.length > 0 ? roles[0].id.toString() : "",
        status: "Active",
        address: "",
      });
    }
  }, [initial, reset, roles]);

  if (!open) return null;

  const onSubmit = async (data: FormValues) => {
    try {
      setSaving(true);

      const selectedRole = roles.find((r) => String(r.id) === data.role);
      if (!selectedRole) {
        alert("The selected role is not valid.");
        return;
      }

      const payload = { ...data, role: String(selectedRole.id) };
      await onSave(payload);
      onClose();
    } catch (error) {
      console.error("Error in form submission:", error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-2xl bg-white rounded-lg shadow-lg relative">
        {/* Fullscreen Loader Overlay (only inside modal) */}
        {saving && (
          <div className="absolute inset-0 bg-white/70 flex items-center justify-center z-50 rounded-lg">
            <div className="w-12 h-12 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}

        <div className="flex items-center justify-between px-6 py-4 border-b bg-green-300" >
          <h3 className="text-xl font-semibold text-gray-900">
            {isEdit ? "Update User Information" : "Add New User"}
          </h3>
          <button
            onClick={onClose}
            disabled={saving} // prevent closing while saving
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 disabled:opacity-50"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="px-6 py-4 space-y-6">
          {/* Section A */}
          <div>
            <h4 className="text-sm font-medium text-gray-500 mb-4">
              Business location address and contact
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* First Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  First Name <span className="text-red-500">*</span>
                </label>
                <input
                  {...register("firstName", { required: "First name is required" })}
                  placeholder="Enter firstname"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md border-green-500"
                />
              </div>
              {/* Last Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Last Name <span className="text-red-500">*</span>
                </label>
                <input
                  {...register("lastName", { required: "Last name is required" })}
                  placeholder="Enter lastname"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md border-green-500"
                />
              </div>
              {/* Mobile */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Mobile Phone <span className="text-red-500">*</span>
                </label>
                <div className="flex">
                  <select
                    aria-label="Country code"
                    className="px-3 py-2 border border-gray-300 rounded-l-md bg-gray-50 border-green-400"
                  >
                    <option>+251</option>
                  </select>
                  <input
                    {...register("phone", { required: "Phone required" })}
                    placeholder="Enter phone number"
                    className="flex-1 px-3 py-2 border-t border-b border-r border-gray-300 rounded-r-md border-green-500"
                  />
                </div>
              </div>
              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  {...register("email", { required: "Email required" })}
                  placeholder="Enter email address"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md border-green-500"
                />
              </div>
            </div>
          </div>

          {/* Section B */}
          <div>
            <h4 className="text-sm font-medium text-gray-500 mb-4">Role</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Role <span className="text-red-500">*</span>
                </label>
                {loading ? (
                  <div className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 ">
                    Loading roles...
                  </div>
                ) : error ? (
                  <div className="w-full px-3 py-2 border border-red-300 rounded-md bg-red-50 text-red-700">
                    {error}
                  </div>
                ) : (
                  <select
                    {...register("role", { required: true })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md border-green-500"
                    disabled={roles.length === 0}
                  >
                    <option value="">Select role</option>
                    {roles.map((role) => (
                      <option key={role.id} value={role.id}>
                        {role.name}
                      </option>
                    ))}
                  </select>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Remark
                </label>
                <input
                  {...register("address")}
                  placeholder="Type your remark..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-md border-green-500"
                />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className={`px-4 py-2 text-sm font-medium text-white rounded-md 
                ${saving ? "bg-green-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"}`}
            >
              {isEdit ? "Update" : "Add User"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserModal;
