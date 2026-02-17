import { useState, useCallback } from 'react';
import type { ToastMessage } from '../types';

let toastId = 0;

export function useToast() {
    const [toasts, setToasts] = useState<ToastMessage[]>([]);

    const addToast = useCallback(
        (toast: Omit<ToastMessage, 'id'>) => {
            const id = String(++toastId);
            const duration = toast.duration ?? 4000;

            setToasts((prev) => [...prev, { ...toast, id }]);

            if (duration > 0) {
                setTimeout(() => {
                    setToasts((prev) => prev.filter((t) => t.id !== id));
                }, duration);
            }
        },
        []
    );

    const removeToast = useCallback((id: string) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    }, []);

    const success = useCallback(
        (title: string, message?: string) => addToast({ type: 'success', title, message }),
        [addToast]
    );

    const error = useCallback(
        (title: string, message?: string) => addToast({ type: 'error', title, message, duration: 6000 }),
        [addToast]
    );

    const info = useCallback(
        (title: string, message?: string) => addToast({ type: 'info', title, message }),
        [addToast]
    );

    const warning = useCallback(
        (title: string, message?: string) => addToast({ type: 'warning', title, message }),
        [addToast]
    );

    return { toasts, addToast, removeToast, success, error, info, warning };
}
