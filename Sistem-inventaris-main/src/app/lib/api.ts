// lib/api.ts
const API_BASE_URL = 'http://localhost:4000/api';

// Helper untuk fetch dengan auth header
async function fetchWithAuth(url: string, options: RequestInit = {}) {
    const token = localStorage.getItem('authToken');

    if (!token) {
        throw new Error('No authentication token found');
    }

    const headers = {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
        ...options.headers,
    };

    const response = await fetch(`${API_BASE_URL}${url}`, {
        ...options,
        headers,
    });

    if (!response.ok) {
        throw new Error(`API error: ${response.status} ${response.statusText}`);
    }

    return response.json();
}

// API functions untuk rambu
export const rambuApi = {
    // ✅ GET ALL RAMBU - TAMBAHKAN INI
    getAllRambu: () => fetchWithAuth('/rambu'),

    // Get opsi untuk dropdown
    getRambuOptions: (params: { signType?: string; direction?: string }) => {
        const queryParams = new URLSearchParams();
        if (params.signType) queryParams.append('signType', params.signType);
        if (params.direction) queryParams.append('direction', params.direction);

        return fetchWithAuth(`/rambu/options?${queryParams}`);
    },

    // Get detail rambu
    getRambuDetail: (params: { signType: string; direction: string; name: string }) => {
        const queryParams = new URLSearchParams(params);
        return fetchWithAuth(`/rambu/detail?${queryParams}`);
    },

    // Get rambu by ID
    getRambuById: (id: string) => fetchWithAuth(`/rambu/${id}`),

    // Create rambu
    createRambu: (data: any) =>
        fetchWithAuth('/rambu', {
            method: 'POST',
            body: JSON.stringify(data),
        }),

    // Update rambu by ID
    updateRambu: (id: string, data: any) =>
        fetchWithAuth(`/rambu/${id}`, {
            method: 'PATCH',
            body: JSON.stringify(data),
        }),

    // Delete rambu by ID
    deleteRambu: (id: string) =>
        fetchWithAuth(`/rambu/${id}`, {
            method: 'DELETE',
        }),
};

// API functions untuk user
export const userApi = {

    getProfile: () => fetchWithAuth('/auth/profile'),
    // Get semua data user
    getAllUsers: () => fetchWithAuth('/auth/teknisi'),
    
    // Get user by ID
    getUserById: (id: string) => fetchWithAuth(`/auth/user/${id}`),
    
    // Create user baru
    createUser: (data: any) =>
        fetchWithAuth('/auth/register', {
            method: 'POST',
            body: JSON.stringify(data),
        }),

    // Update user
    updateUser: (id: string, data: any) =>
        fetchWithAuth(`/auth/user/${id}`, {
            method: 'PATCH', 
            body: JSON.stringify(data),
        }),

    // Delete user
    deleteUser: (id: string) =>
        fetchWithAuth(`/auth/user/${id}`, {
            method: 'DELETE',
        }),
};