import type { User, UserFormData } from '../types';

const API_BASE = 'https://jsonplaceholder.typicode.com';

/**
 * Generic API service for CRUD operations.
 * Wraps fetch with proper error handling and typing.
 */

async function handleResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
        const errorText = await response.text().catch(() => 'Unknown error');
        throw new Error(`API Error ${response.status}: ${errorText}`);
    }
    return response.json();
}

export const api = {
    /**
     * Fetch all users
     */
    async getUsers(): Promise<User[]> {
        const response = await fetch(`${API_BASE}/users`);
        return handleResponse<User[]>(response);
    },

    /**
     * Create a new user
     * Note: JSONPlaceholder simulates creation and returns id: 11
     */
    async createUser(data: UserFormData): Promise<User> {
        const response = await fetch(`${API_BASE}/users`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
        return handleResponse<User>(response);
    },

    /**
     * Update an existing user
     * Note: JSONPlaceholder simulates the update
     */
    async updateUser(id: number, data: UserFormData): Promise<User> {
        const response = await fetch(`${API_BASE}/users/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
        return handleResponse<User>(response);
    },

    /**
     * Delete a user
     * Note: JSONPlaceholder simulates the deletion
     */
    async deleteUser(id: number): Promise<void> {
        const response = await fetch(`${API_BASE}/users/${id}`, {
            method: 'DELETE',
        });
        if (!response.ok) {
            throw new Error(`Failed to delete user: ${response.status}`);
        }
    },
};
