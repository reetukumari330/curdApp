export interface User {
    id: number;
    name: string;
    email: string;
    phone: string;
    [key: string]: unknown;
}

export type FieldType = 'text' | 'email' | 'tel' | 'date' | 'number' | 'textarea' | 'select';

export interface FieldConfig {
    name: string;
    label: string;
    type: FieldType;
    required: boolean;
    placeholder?: string;
    validate?: (value: string) => string | null;
    options?: { label: string; value: string }[]; // for select fields
    gridSpan?: 1 | 2; // for layout control
    maxLength?: number; // max characters
}

export interface ToastMessage {
    id: string;
    type: 'success' | 'error' | 'info' | 'warning';
    title: string;
    message?: string;
    duration?: number;
}

export type UserFormData = Record<string, string>;
