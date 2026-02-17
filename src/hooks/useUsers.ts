import { useState, useEffect, useCallback } from 'react';
import type { User, UserFormData } from '../types';
import { api } from '../services/api';

interface UseUsersReturn {
    users: User[];
    loading: boolean;
    error: string | null;
    fetchUsers: () => Promise<void>;
    createUser: (data: UserFormData) => Promise<void>;
    updateUser: (id: number, data: UserFormData) => Promise<void>;
    deleteUser: (id: number) => Promise<void>;
    operationLoading: boolean;
}

export function useUsers(): UseUsersReturn {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [operationLoading, setOperationLoading] = useState(false);

    const fetchUsers = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await api.getUsers();
            setUsers(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to fetch users');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);

    const createUser = useCallback(async (data: UserFormData) => {
        setOperationLoading(true);
        try {
            const newUser = await api.createUser(data);
            // JSONPlaceholder always returns id: 11, so generate a unique one
            const uniqueId = Date.now();
            setUsers((prev) => [{ ...newUser, id: uniqueId }, ...prev]);
        } finally {
            setOperationLoading(false);
        }
    }, []);

    const updateUser = useCallback(async (id: number, data: UserFormData) => {
        setOperationLoading(true);
        try {
            const updated = await api.updateUser(id, data);
            setUsers((prev) =>
                prev.map((user) => (user.id === id ? { ...user, ...updated, id } : user))
            );
        } finally {
            setOperationLoading(false);
        }
    }, []);

    const deleteUser = useCallback(async (id: number) => {
        setOperationLoading(true);
        try {
            await api.deleteUser(id);
            setUsers((prev) => prev.filter((user) => user.id !== id));
        } finally {
            setOperationLoading(false);
        }
    }, []);

    return {
        users,
        loading,
        error,
        fetchUsers,
        createUser,
        updateUser,
        deleteUser,
        operationLoading,
    };
}
