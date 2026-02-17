import { useState } from 'react';
import type { User, UserFormData } from '../types';
import { userFields, getEmptyUserFormData } from '../config/formConfig';
import { useUsers } from '../hooks/useUsers';
import { usePagination } from '../hooks/usePagination';
import UserTable from '../components/UserTable';
import DynamicForm from '../components/DynamicForm';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';
import Pagination from '../components/Pagination';
import Spinner from '../components/Spinner';

interface UsersPageProps {
    onToast: {
        success: (title: string, message?: string) => void;
        error: (title: string, message?: string) => void;
        info: (title: string, message?: string) => void;
    };
}

export default function UsersPage({ onToast }: UsersPageProps) {
    const { users, loading, error, fetchUsers, createUser, updateUser, deleteUser, operationLoading } =
        useUsers();

    const [currentPage, setCurrentPage] = useState(1);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingUser, setEditingUser] = useState<User | null>(null);
    const [deletingUser, setDeletingUser] = useState<User | null>(null);
    const [searchQuery, setSearchQuery] = useState('');

    // Filter users by search
    const filteredUsers = users.filter((user) => {
        if (!searchQuery.trim()) return true;
        const query = searchQuery.toLowerCase();
        return userFields.some((field) => {
            const val = user[field.name];
            return val && String(val).toLowerCase().includes(query);
        });
    });

    const pagination = usePagination(filteredUsers, currentPage, 5);

    // Handlers
    const handleCreate = () => {
        setEditingUser(null);
        setIsFormOpen(true);
    };

    const handleEdit = (user: User) => {
        setEditingUser(user);
        setIsFormOpen(true);
    };

    const handleDelete = (user: User) => {
        setDeletingUser(user);
    };

    const handleFormSubmit = async (data: UserFormData) => {
        try {
            if (editingUser) {
                await updateUser(editingUser.id, data);
                onToast.success('User Updated', `${data.name}'s information has been updated successfully.`);
            } else {
                await createUser(data);
                onToast.success('User Created', `${data.name} has been added successfully.`);
                setCurrentPage(1);
            }
            setIsFormOpen(false);
            setEditingUser(null);
        } catch (err) {
            onToast.error('Operation Failed', err instanceof Error ? err.message : 'Something went wrong');
        }
    };

    const handleConfirmDelete = async () => {
        if (!deletingUser) return;
        try {
            await deleteUser(deletingUser.id);
            onToast.success('User Deleted', `${deletingUser.name} has been removed.`);
            setDeletingUser(null);
            // Adjust page if needed
            if (pagination.paginatedItems.length === 1 && pagination.hasPrevPage) {
                setCurrentPage((p) => p - 1);
            }
        } catch (err) {
            onToast.error('Delete Failed', err instanceof Error ? err.message : 'Could not delete user');
        }
    };

    const handleCloseForm = () => {
        setIsFormOpen(false);
        setEditingUser(null);
    };

    return (
        <>
            <div className="min-h-screen bg-slate-950">
                {/* Background Effects */}
                <div className="fixed inset-0 pointer-events-none">
                    <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-600/8 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-600/8 rounded-full blur-3xl" />
                </div>

                <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-8">
                    {/* Header */}
                    <header className="mb-8">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/25">
                                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                                </svg>
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold text-white tracking-tight">CRUD APP</h1>
                                <p className="text-sm text-slate-400">Manage Users</p>
                            </div>
                        </div>
                    </header>

                    {/* Toolbar */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-6">
                        {/* Search */}
                        <div className="relative flex-1">
                            <svg
                                className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                            </svg>
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => {
                                    setSearchQuery(e.target.value);
                                    setCurrentPage(1);
                                }}
                                placeholder="Search users..."
                                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10
                    text-white text-sm placeholder-white/30 outline-none
                    focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/20 transition-all"
                            />
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-2">
                            <button
                                onClick={fetchUsers}
                                disabled={loading}
                                className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white
                    text-sm font-medium transition-all border border-white/10 cursor-pointer disabled:opacity-50
                    flex items-center gap-2"
                                title="Refresh"
                            >
                                <svg className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182M21.015 4.356v4.992" />
                                </svg>
                                <span className="hidden sm:inline">Refresh</span>
                            </button>
                            <button
                                onClick={handleCreate}
                                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600
                    hover:from-violet-500 hover:to-indigo-500 text-white text-sm font-medium
                    transition-all shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40
                    cursor-pointer flex items-center gap-2"
                            >
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                                </svg>
                                Add User
                            </button>
                        </div>
                    </div>

                    {/* Content Card */}
                    <div className="bg-slate-900/50 backdrop-blur-xl border border-white/[0.06] rounded-2xl overflow-hidden shadow-2xl shadow-black/20">
                        {loading ? (
                            <div className="flex flex-col items-center justify-center py-20">
                                <Spinner size="lg" />
                                <p className="text-sm text-slate-400 mt-4">Loading users...</p>
                            </div>
                        ) : error ? (
                            <div className="flex flex-col items-center justify-center py-20">
                                <div className="w-12 h-12 rounded-full bg-red-500/15 flex items-center justify-center mb-3">
                                    <svg className="w-6 h-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                                    </svg>
                                </div>
                                <p className="text-sm text-red-400 font-medium">{error}</p>
                                <button
                                    onClick={fetchUsers}
                                    className="mt-3 text-sm text-violet-400 hover:text-violet-300 underline underline-offset-2 cursor-pointer"
                                >
                                    Try again
                                </button>
                            </div>
                        ) : (
                            <>
                                <UserTable
                                    users={pagination.paginatedItems}
                                    onEdit={handleEdit}
                                    onDelete={handleDelete}
                                />
                                <div className="px-4 pb-4">
                                    <Pagination
                                        currentPage={pagination.currentPage}
                                        totalPages={pagination.totalPages}
                                        totalItems={pagination.totalItems}
                                        startIndex={pagination.startIndex}
                                        endIndex={pagination.endIndex}
                                        onPageChange={setCurrentPage}
                                        hasNextPage={pagination.hasNextPage}
                                        hasPrevPage={pagination.hasPrevPage}
                                    />
                                </div>
                            </>
                        )}
                    </div>

                    {/* Info Badge */}
                    <div className="mt-4 flex items-center justify-center">
                        <span className="text-xs text-slate-500 flex items-center gap-1.5 bg-white/[0.03] px-3 py-1.5 rounded-full border border-white/[0.05]">
                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
                            </svg>
                            Using JSONPlaceholder mock API — changes are simulated
                        </span>
                    </div>
                </div>

                {/* Create/Edit Modal */}
                <Modal
                    isOpen={isFormOpen}
                    onClose={handleCloseForm}
                    title={editingUser ? 'Edit User' : 'Create New User'}
                >
                    <DynamicForm
                        fields={userFields}
                        initialData={
                            editingUser
                                ? userFields.reduce((acc, f) => {
                                    acc[f.name] = String(editingUser[f.name] ?? '');
                                    return acc;
                                }, {} as UserFormData)
                                : getEmptyUserFormData()
                        }
                        onSubmit={handleFormSubmit}
                        onCancel={handleCloseForm}
                        submitLabel={editingUser ? 'Update User' : 'Create User'}
                        loading={operationLoading}
                    />
                </Modal>

                {/* Delete Confirmation */}
                <ConfirmDialog
                    isOpen={!!deletingUser}
                    onClose={() => setDeletingUser(null)}
                    onConfirm={handleConfirmDelete}
                    title="Delete User"
                    message={`Are you sure you want to delete ${deletingUser?.name ?? 'this user'}? This action cannot be undone.`}
                    loading={operationLoading}
                />
            </div>
        </>
    );
}
