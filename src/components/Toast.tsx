import type { ToastMessage } from '../types';

interface ToastContainerProps {
    toasts: ToastMessage[];
    onRemove: (id: string) => void;
}

const icons: Record<ToastMessage['type'], string> = {
    success: '✓',
    error: '✕',
    info: 'ℹ',
    warning: '⚠',
};

const colorClasses: Record<ToastMessage['type'], string> = {
    success: 'border-emerald-500/50 bg-emerald-500/10 text-emerald-400',
    error: 'border-red-500/50 bg-red-500/10 text-red-400',
    info: 'border-blue-500/50 bg-blue-500/10 text-blue-400',
    warning: 'border-amber-500/50 bg-amber-500/10 text-amber-400',
};

const iconBgClasses: Record<ToastMessage['type'], string> = {
    success: 'bg-emerald-500/20 text-emerald-400',
    error: 'bg-red-500/20 text-red-400',
    info: 'bg-blue-500/20 text-blue-400',
    warning: 'bg-amber-500/20 text-amber-400',
};

export default function ToastContainer({ toasts, onRemove }: ToastContainerProps) {
    if (toasts.length === 0) return null;

    return (
        <div className="fixed top-4 right-4 z-[100] flex flex-col gap-3 max-w-sm w-full pointer-events-none">
            {toasts.map((toast) => (
                <div
                    key={toast.id}
                    className={`pointer-events-auto border rounded-xl p-4 backdrop-blur-xl shadow-2xl
            animate-slide-in transition-all duration-300 ${colorClasses[toast.type]}`}
                >
                    <div className="flex items-start gap-3">
                        <div
                            className={`flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-sm font-bold ${iconBgClasses[toast.type]}`}
                        >
                            {icons[toast.type]}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="font-semibold text-sm text-white">{toast.title}</p>
                            {toast.message && (
                                <p className="text-xs mt-0.5 opacity-70">{toast.message}</p>
                            )}
                        </div>
                        <button
                            onClick={() => onRemove(toast.id)}
                            className="flex-shrink-0 text-white/40 hover:text-white/80 transition-colors text-lg leading-none cursor-pointer"
                        >
                            ×
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}
