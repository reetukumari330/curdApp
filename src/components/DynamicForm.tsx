import { useState, useEffect } from 'react';
import type { FieldConfig, UserFormData } from '../types';
import { validateForm } from '../config/formConfig';
import Spinner from './Spinner';

interface DynamicFormProps {
    fields: FieldConfig[];
    initialData?: UserFormData;
    onSubmit: (data: UserFormData) => Promise<void>;
    onCancel: () => void;
    submitLabel?: string;
    loading?: boolean;
}

export default function DynamicForm({
    fields,
    initialData,
    onSubmit,
    onCancel,
    submitLabel = 'Save',
    loading = false,
}: DynamicFormProps) {
    const [formData, setFormData] = useState<UserFormData>(() => {
        const data: UserFormData = {};
        fields.forEach((field) => {
            data[field.name] = initialData?.[field.name]?.toString() ?? '';
        });
        return data;
    });

    const [errors, setErrors] = useState<Record<string, string>>({});
    const [touched, setTouched] = useState<Record<string, boolean>>({});

    // Reset form when initialData changes
    useEffect(() => {
        const data: UserFormData = {};
        fields.forEach((field) => {
            data[field.name] = initialData?.[field.name]?.toString() ?? '';
        });
        setFormData(data);
        setErrors({});
        setTouched({});
    }, [initialData, fields]);

    const handleChange = (name: string, value: string) => {
        const field = fields.find((f) => f.name === name);

        // Enforce numeric only for tel fields
        if (field?.type === 'tel') {
            const numericValue = value.replace(/\D/g, '');
            if (value !== numericValue) return; // Ignore non-numeric input
        }

        // Enforce maxLength
        if (field?.maxLength && value.length > field.maxLength) {
            return;
        }

        setFormData((prev) => ({ ...prev, [name]: value }));

        // Clear error on change if field was touched
        if (touched[name] && errors[name]) {
            setErrors((prev) => {
                const next = { ...prev };
                delete next[name];
                return next;
            });
        }
    };

    const handleBlur = (name: string) => {
        setTouched((prev) => ({ ...prev, [name]: true }));

        // Validate single field on blur
        const field = fields.find((f) => f.name === name);
        if (!field) return;

        const value = formData[name] || '';
        if (field.required && !value.trim()) {
            setErrors((prev) => ({ ...prev, [name]: `${field.label} is required` }));
        } else if (value.trim() && field.validate) {
            const error = field.validate(value);
            if (error) {
                setErrors((prev) => ({ ...prev, [name]: error }));
            } else {
                setErrors((prev) => {
                    const next = { ...prev };
                    delete next[name];
                    return next;
                });
            }
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Mark all fields as touched
        const allTouched: Record<string, boolean> = {};
        fields.forEach((f) => (allTouched[f.name] = true));
        setTouched(allTouched);

        const validationErrors = validateForm(formData);
        if (validationErrors) {
            setErrors(validationErrors);
            return;
        }

        await onSubmit(formData);
    };

    const renderField = (field: FieldConfig) => {
        const hasError = touched[field.name] && errors[field.name];
        const value = formData[field.name] || '';

        const baseInputClasses = `w-full px-4 py-3 rounded-xl bg-white/5 border text-white text-sm
      placeholder-white/30 outline-none transition-all duration-200
      focus:ring-2 focus:ring-violet-500/40`;

        const inputClasses = hasError
            ? `${baseInputClasses} border-red-500/50 focus:border-red-500`
            : `${baseInputClasses} border-white/10 hover:border-white/20 focus:border-violet-500/50`;

        return (
            <div key={field.name} className={field.gridSpan === 2 ? 'col-span-2' : ''}>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                    {field.label}
                    {field.required && <span className="text-red-400 ml-1">*</span>}
                </label>

                {field.type === 'textarea' ? (
                    <textarea
                        value={value}
                        onChange={(e) => handleChange(field.name, e.target.value)}
                        onBlur={() => handleBlur(field.name)}
                        placeholder={field.placeholder}
                        rows={3}
                        className={`${inputClasses} resize-none`}
                        disabled={loading}
                    />
                ) : field.type === 'select' ? (
                    <select
                        value={value}
                        onChange={(e) => handleChange(field.name, e.target.value)}
                        onBlur={() => handleBlur(field.name)}
                        className={inputClasses}
                        disabled={loading}
                    >
                        <option value="">Select {field.label}</option>
                        {field.options?.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                                {opt.label}
                            </option>
                        ))}
                    </select>
                ) : (
                    <input
                        type={field.type}
                        value={value}
                        onChange={(e) => handleChange(field.name, e.target.value)}
                        onBlur={() => handleBlur(field.name)}
                        placeholder={field.placeholder}
                        className={inputClasses}
                        disabled={loading}
                    />
                )}

                {/* Error Message */}
                <div className="h-5 mt-1">
                    {hasError && (
                        <p className="text-xs text-red-400 animate-slide-in flex items-center gap-1">
                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                            </svg>
                            {errors[field.name]}
                        </p>
                    )}
                </div>
            </div>
        );
    };

    return (
        <form onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1">
                {fields.map(renderField)}
            </div>

            <div className="flex items-center justify-end gap-3 mt-4 pt-4 border-t border-white/10">
                <button
                    type="button"
                    onClick={onCancel}
                    disabled={loading}
                    className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white
            font-medium text-sm transition-all border border-white/10 cursor-pointer disabled:opacity-50"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    disabled={loading}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600
            hover:from-violet-500 hover:to-indigo-500 text-white font-medium text-sm
            transition-all shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40
            cursor-pointer disabled:opacity-50 flex items-center gap-2"
                >
                    {loading && <Spinner size="sm" />}
                    {submitLabel}
                </button>
            </div>
        </form>
    );
}
