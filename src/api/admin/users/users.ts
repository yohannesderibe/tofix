// // src/api/admin/users/users.ts
// import type User from "../../../types/user";
// import api from '../../axios';

// // Base API endpoint for user management
// // const USERS_API_BASE = "/Appusers";

// // Map a backend user object into the UI User shape
// const normalizeStatus = (v: any): "Active" | "Inactive" => {
//   if (typeof v === 'boolean') return v ? 'Active' : 'Inactive';
//   if (typeof v === 'number') return v === 1 ? 'Active' : 'Inactive';
//   if (typeof v === 'string') {
//     const lower = v.toLowerCase();
//     if (['active', 'enabled', 'true', '1', 'yes'].includes(lower)) return 'Active';
//     if (['inactive', 'disabled', 'false', '0', 'no'].includes(lower)) return 'Inactive';
//   }
//   // default to Active if not provided
//   return 'Active';
// };

// const mapToUser = (raw: any): User => {
//   const idRaw = raw?.id ?? raw?.userId ?? raw?.Id ?? raw?._id ?? raw?.guid ?? '';
//   const firstName = raw?.firstName ?? raw?.FirstName ?? raw?.givenName ?? '';
//   const lastName = raw?.lastName ?? raw?.LastName ?? raw?.surname ?? '';
//   const userName = raw?.username ?? raw?.userName ?? raw?.user_name ?? `${String(firstName).toLowerCase()}.${String(lastName).toLowerCase()}`;
//   const email = raw?.email ?? raw?.userEmail ?? '';
//   const phone = raw?.phone ?? raw?.phoneNumber ?? raw?.mobile ?? raw?.mobilePhone ?? '';

//   const roleName = raw?.roleName ?? raw?.role ?? raw?.Role ?? raw?.roleText;
//   const roleId = raw?.roleId ?? raw?.RoleId ?? raw?.roleID;
//   const role = roleName ? String(roleName) : (roleId ? String(roleId) : '');

//   const statusRaw = raw?.status ?? raw?.Status ?? raw?.isActive ?? raw?.IsActive ?? raw?.active ?? raw?.enabled;
//   const status = normalizeStatus(statusRaw);

//   const createdAt = raw?.createdAt ?? raw?.CreatedAt ?? raw?.createdOn ?? raw?.creationDate ?? new Date().toISOString();
//   const avatarUrl = raw?.avatarUrl ?? raw?.avatar ?? '/images/avatar-placeholder-1.png';
//   const address = raw?.address ?? raw?.remark ?? raw?.notes ?? '';

//   return {
//     id: String(idRaw),
//     firstName: String(firstName || ''),
//     lastName: String(lastName || ''),
//     username: String(userName || ''),
//     email: String(email || ''),
//     phone: String(phone || ''),
//     role: String(role || ''),
//     status,
//     createdAt: String(createdAt),
//     avatarUrl: String(avatarUrl || ''),
//     address: String(address || ''),
//   } as User;
// };

// /**
//  * Fetch all users from the database
//  * GET /Appusers/viewall
//  */
// export const fetchUsers = async (): Promise<User[]> => {
//   try {
//     const response = await api.get(`/Appusers/viewall`);
//     const data = response.data;

//     let list: any[] = [];
//     if (Array.isArray(data)) list = data;
//     else if (data && Array.isArray(data.data)) list = data.data;
//     else if (data && Array.isArray(data.users)) list = data.users;
//     else if (data && Array.isArray(data.items)) list = data.items;
//     else if (data && Array.isArray(data.results)) list = data.results;
//     else {
//       console.warn('Unexpected response structure from fetchUsers:', data);
//       list = [];
//     }

//     return list.map(mapToUser);
//   } catch (error) {
//     console.error('Error fetching users:', error);
//     throw new Error('Failed to fetch users');
//   }
// };

// /**
//  * Create a new user
//  * POST /Appusers/create
//  */
// export const addUser = async (payload: Omit<User, 'id'>): Promise<User> => {
//   try {
//     // Map UI payload to backend expected shape
//     const roleId = Number((payload as any).role);
//     if (!Number.isFinite(roleId) || roleId <= 0) {
//       throw new Error('Please select a valid role');
//     }

//     const createPayload: any = {
//       firstName: payload.firstName,
//       lastName: payload.lastName,
//       userName: payload.username ?? `${(payload.firstName || '').toLowerCase()}.${(payload.lastName || '').toLowerCase()}`,
//       email: payload.email,
//       phone: payload.phone,
//       roleId,
//       address: payload.address,
//     };

//     console.log('Creating user with payload (mapped):', createPayload);
//     const response = await api.post(`/Appusers/create`, createPayload);
//     console.log('User created successfully:', response.data);
//     return mapToUser(response.data);
//   } catch (error: any) {
//     console.error('Error creating user:', error);
//     console.error('Error response:', error.response?.data);
//     console.error('Error status:', error.response?.status);
    
//     // Extract specific error message from backend
//     const backendMessage = error.response?.data?.message || error.response?.data?.error;
//     if (backendMessage) {
//       throw new Error(backendMessage);
//     }
    
//     throw new Error('Failed to create user');
//   }
// };

// /**
//  * Update an existing user
//  * PUT /Appusers/update/{id}
//  */
// export const updateUser = async (id: string, payload: Partial<User>): Promise<User> => {
//   try {
//     // Map UI payload (User shape) to backend expected shape
//     const roleIdRaw = (payload as any).role ?? (payload as any).roleId;
//     const roleIdParsed = roleIdRaw !== undefined ? Number(roleIdRaw) : undefined;

//     const updatePayload: any = {
//       firstName: payload.firstName,
//       lastName: payload.lastName,
//       email: payload.email,
//       phone: payload.phone,
//       ...(Number.isFinite(roleIdParsed as number) ? { roleId: roleIdParsed } : {}),
//       // Backend expects remark, we map UI "address" to it if provided
//       remark: payload.address ?? (payload as any).remark,
//     };

//     // Remove undefined keys to avoid sending them
//     Object.keys(updatePayload).forEach((k) => updatePayload[k] === undefined && delete updatePayload[k]);

//     const response = await api.put(`/Appusers/update/${id}`, updatePayload);

//     // Backend may return a wrapper { status, data } or the raw user object
//     const raw = (response.data && (response.data.data ?? response.data)) as any;
//     return mapToUser(raw);
//   } catch (error: any) {
//     console.error('Error updating user:', error);
//     console.error('Error response:', error.response?.data);
//     console.error('Error status:', error.response?.status);

//     const backendMessage =
//       error.response?.data?.message ||
//       error.response?.data?.error ||
//       error.response?.data?.title;
//     if (backendMessage) {
//       throw new Error(backendMessage);
//     }

//     throw new Error('Failed to update user');
//   }
// };

// /**
//  * Delete a user
//  * DELETE /Appusers/Delete/{id}
//  */
// export const deleteUser = async (id: string): Promise<void> => {
//   try {
//     await api.delete(`/Appusers/Delete/${id}`);
//   } catch (error) {
//     console.error('Error deleting user:', error);
//     throw new Error('Failed to delete user');
//   }
// };

// /**
//  * Set user status (enable/disable)
//  * PATCH /Appusers/setStatus/{id}?isActive={bool}
//  */
// export const setUserStatus = async (id: string, isActive: boolean): Promise<void> => {
//   try {
//     // Backend expects the isActive flag as a query parameter with PATCH and no body
//     await api.patch(`/Appusers/setStatus/${id}`, null, { params: { isActive } });
//   } catch (error) {
//     console.error('Error setting user status:', error);
//     throw new Error('Failed to set user status');
//   }
// };
// src/api/admin/users/users.ts
import type User from "../../../types/user";
import api from '../../axios';

// Base API endpoint for user management
// const USERS_API_BASE = "/Appusers";

// Small helper to try multiple possible endpoints (useful when backend route names differ)
// Tries each endpoint until one succeeds, only continuing on 404/405.
// Returns the successful AxiosResponse.
const requestWithFallback = async (
  method: 'get' | 'post' | 'put' | 'patch' | 'delete',
  endpoints: string[],
  options?: { data?: any; config?: any }
) => {
  let lastError: any;
  for (const ep of endpoints) {
    try {
      switch (method) {
        case 'get':
          return await api.get(ep, options?.config);
        case 'post':
          return await api.post(ep, options?.data, options?.config);
        case 'put':
          return await api.put(ep, options?.data, options?.config);
        case 'patch':
          return await api.patch(ep, options?.data, options?.config);
        case 'delete':
          return await api.delete(ep, options?.config);
      }
    } catch (err: any) {
      lastError = err;
      const status = err?.response?.status;
      // If the route doesn't exist or method not allowed, try the next candidate
      if (status === 404 || status === 405) {
        continue;
      }
      // Otherwise rethrow immediately
      throw err;
    }
  }
  // If none matched, throw a consistent error, preserving backend message if any
  const backendMessage = lastError?.response?.data?.message || lastError?.response?.data?.error;
  const final = new Error(backendMessage || 'Resource not found.');
  (final as any).status = lastError?.response?.status || 404;
  throw final;
};

// Map a backend user object into the UI User shape
const normalizeStatus = (v: any): "Active" | "Inactive" => {
  if (typeof v === 'boolean') return v ? 'Active' : 'Inactive';
  if (typeof v === 'number') return v === 1 ? 'Active' : 'Inactive';
  if (typeof v === 'string') {
    const lower = v.toLowerCase();
    if (['active', 'enabled', 'true', '1', 'yes'].includes(lower)) return 'Active';
    if (['inactive', 'disabled', 'false', '0', 'no'].includes(lower)) return 'Inactive';
  }
  // default to Active if not provided
  return 'Active';
};

const mapToUser = (raw: any): User => {
  const idRaw = raw?.id ?? raw?.userId ?? raw?.Id ?? raw?._id ?? raw?.guid ?? '';
  const firstName = raw?.firstName ?? raw?.FirstName ?? raw?.givenName ?? '';
  const lastName = raw?.lastName ?? raw?.LastName ?? raw?.surname ?? '';
  const userName = raw?.username ?? raw?.userName ?? raw?.user_name ?? `${String(firstName).toLowerCase()}.${String(lastName).toLowerCase()}`;
  const email = raw?.email ?? raw?.userEmail ?? '';
  const phone = raw?.phone ?? raw?.phoneNumber ?? raw?.mobile ?? raw?.mobilePhone ?? '';

  const roleName = raw?.roleName ?? raw?.role ?? raw?.Role ?? raw?.roleText;
  const roleId = raw?.roleId ?? raw?.RoleId ?? raw?.roleID;
  const role = roleName ? String(roleName) : (roleId ? String(roleId) : '');

  const statusRaw = raw?.status ?? raw?.Status ?? raw?.isActive ?? raw?.IsActive ?? raw?.active ?? raw?.enabled;
  const status = normalizeStatus(statusRaw);

  const createdAt = raw?.createdAt ?? raw?.CreatedAt ?? raw?.createdOn ?? raw?.creationDate ?? new Date().toISOString();
  const avatarUrl = raw?.avatarUrl ?? raw?.avatar ?? '/images/avatar-placeholder-1.png';
  const address = raw?.address ?? raw?.remark ?? raw?.notes ?? '';

  return {
    id: String(idRaw),
    firstName: String(firstName || ''),
    lastName: String(lastName || ''),
    username: String(userName || ''),
    email: String(email || ''),
    phone: String(phone || ''),
    role: String(role || ''),
    status,
    createdAt: String(createdAt),
    avatarUrl: String(avatarUrl || ''),
    address: String(address || ''),
  } as User;
};

/**
 * Fetch all users from the database
 * Tries multiple possible endpoints to avoid hard failures on route naming differences.
 */
export const fetchUsers = async (): Promise<User[]> => {
  try {
    const response = await requestWithFallback('get', [
     '/AppUser/viewall'
    ]);
    const data = response.data as any;

    let list: any[] = [];
    if (Array.isArray(data)) list = data;
    else if (data && Array.isArray(data.data)) list = data.data;
    else if (data && Array.isArray(data.users)) list = data.users;
    else if (data && Array.isArray(data.items)) list = data.items;
    else if (data && Array.isArray(data.results)) list = data.results;
    else {
      console.warn('Unexpected response structure from fetchUsers:', data);
      list = [];
    }

    return list.map(mapToUser);
  } catch (error) {
    console.error('Error fetching users:', error);
    const backendMessage = (error as any)?.response?.data?.message || (error as any)?.response?.data?.error;
    throw new Error(backendMessage || 'Failed to fetch users');
  }
};

/**
 * Create a new user
 * Tries multiple possible endpoints.
 */
export const addUser = async (payload: Omit<User, 'id'>): Promise<User> => {
  try {
    // Map UI payload to backend expected shape
    const roleId = Number((payload as any).role);
    if (!Number.isFinite(roleId) || roleId <= 0) {
      throw new Error('Please select a valid role');
    }

    const createPayload: any = {
      firstName: payload.firstName,
      lastName: payload.lastName,
      userName: payload.username ?? `${(payload.firstName || '').toLowerCase()}.${(payload.lastName || '').toLowerCase()}`,
      email: payload.email,
      phone: payload.phone,
      roleId,
      address: payload.address,
    };

    console.log('Creating user with payload (mapped):', createPayload);
    const response = await requestWithFallback('post', [
      '/AppUser/create'
      
    ], { data: createPayload });
    console.log('User created successfully:', response.data);
    return mapToUser(response.data);
  } catch (error: any) {
    console.error('Error creating user:', error);
    console.error('Error response:', error.response?.data);
    console.error('Error status:', error.response?.status);

    // Extract specific error message from backend
    const backendMessage = error.response?.data?.message || error.response?.data?.error;
    if (backendMessage) {
      throw new Error(backendMessage);
    }

    throw new Error('Failed to create user');
  }
};

/**
 * Update an existing user
 * Tries multiple possible endpoints.
 */
export const updateUser = async (id: string, payload: Partial<User>): Promise<User> => {
  try {
    // Map UI payload (User shape) to backend expected shape
    const roleIdRaw = (payload as any).role ?? (payload as any).roleId;
    const roleIdParsed = roleIdRaw !== undefined ? Number(roleIdRaw) : undefined;

    const updatePayload: any = {
      firstName: payload.firstName,
      lastName: payload.lastName,
      email: payload.email,
      phone: payload.phone,
      ...(Number.isFinite(roleIdParsed as number) ? { roleId: roleIdParsed } : {}),
      // Backend expects remark, we map UI "address" to it if provided
      remark: payload.address ?? (payload as any).remark,
    };

    // Remove undefined keys to avoid sending them
    Object.keys(updatePayload).forEach((k) => updatePayload[k] === undefined && delete updatePayload[k]);

    const response = await requestWithFallback('put', [
      `/Appusers/update/${id}`,
      `/AppUser/update/${id}`,
      `/User/update/${id}`,
      `/Users/update/${id}`,
      `/User/${id}`,
      `/Users/${id}`,
    ], { data: updatePayload });

    // Backend may return a wrapper { status, data } or the raw user object
    const raw = (response.data && (response.data.data ?? response.data)) as any;
    return mapToUser(raw);
  } catch (error: any) {
    console.error('Error updating user:', error);
    console.error('Error response:', error.response?.data);
    console.error('Error status:', error.response?.status);

    const backendMessage =
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.response?.data?.title;
    if (backendMessage) {
      throw new Error(backendMessage);
    }

    throw new Error('Failed to update user');
  }
};

/**
 * Delete a user
 * Tries multiple possible endpoints.
 */
export const deleteUser = async (id: string): Promise<void> => {
  try {
    await requestWithFallback('delete', [
      `/Appusers/Delete/${id}`,
      `/Appusers/delete/${id}`,
      `/AppUser/delete/${id}`,
      `/User/delete/${id}`,
      `/Users/delete/${id}`,
      `/User/${id}`,
      `/Users/${id}`,
    ]);
  } catch (error: any) {
    console.error('Error deleting user:', error);
    const backendMessage = error.response?.data?.message || error.response?.data?.error;
    throw new Error(backendMessage || 'Failed to delete user');
  }
};

/**
 * Set user status (enable/disable)
 * Tries multiple possible endpoints.
 */
export const setUserStatus = async (id: string, isActive: boolean): Promise<void> => {
  try {
    // First attempt: PATCH with query param
    await requestWithFallback('patch', [
      `/Appusers/setStatus/${id}`,
      `/AppUser/setStatus/${id}`,
      `/User/setStatus/${id}`,
      `/Users/setStatus/${id}`,
    ], { data: null, config: { params: { isActive } } });
  } catch (err1: any) {
    // Fallback attempt: PUT to set-active with query string (similar to Category API pattern)
    try {
      const qs = `?isActive=${isActive ? 'true' : 'false'}`;
      await requestWithFallback('put', [
        `/Appusers/set-active/${id}${qs}`,
        `/AppUser/set-active/${id}${qs}`,
        `/User/set-active/${id}${qs}`,
        `/Users/set-active/${id}${qs}`,
      ], { data: {} });
    } catch (err2: any) {
      const backendMessage = err2?.response?.data?.message || err2?.response?.data?.error;
      throw new Error(backendMessage || 'Failed to set user status');
    }
  }
};
