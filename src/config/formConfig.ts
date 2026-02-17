import type { FieldConfig } from '../types';

/**
 * Schema-driven form configuration.
 *
 * To add a new field, simply add a new entry to this array.
 * The UI will automatically render the field with validation.
 *
 * Example — adding "Date of Birth":
 *   { name: 'dob', label: 'Date of Birth', type: 'date', required: false, placeholder: 'Select date' }
 *
 * Example — adding "Address":
 *   { name: 'address', label: 'Address', type: 'textarea', required: false, placeholder: 'Enter address', gridSpan: 2 }
 */
export const userFields: FieldConfig[] = [
    {
        name: 'name',
        label: 'First Name',
        type: 'text',
        required: true,
        placeholder: 'Enter first name',
        validate: (value: string) => {
            if (value.trim().length < 2) return 'First name must be at least 2 characters';
            if (!/^[a-zA-Z\s'-]+$/.test(value)) return 'First name can only contain letters, spaces, hyphens, and apostrophes';
            return null;
        },
    },
    {
        name: 'username',
        label: 'Last Name',
        type: 'text',
        required: true,
        placeholder: 'Enter last name',
        validate: (value: string) => {
            if (value.trim().length < 2) return 'Last name must be at least 2 characters';
            if (!/^[a-zA-Z\s'-]+$/.test(value)) return 'Last name can only contain letters, spaces, hyphens, and apostrophes';
            return null;
        },
    },
    {
        name: 'phone',
        label: 'Phone Number',
        type: 'tel',
        required: true,
        placeholder: '1234567890',
        maxLength: 10,
        validate: (value: string) => {
            if (!/^\d{10}$/.test(value)) return 'Please enter a valid 10-digit phone number';
            return null;
        },
    },
    {
        name: 'email',
        label: 'Email Address',
        type: 'email',
        required: true,
        placeholder: 'user@example.com',
        validate: (value: string) => {
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Please enter a valid email address';
            return null;
        },
    },
];

/**
 * Returns an empty form data object based on the current field configuration.
 */
export const getEmptyUserFormData = (): Record<string, string> => {
    const data: Record<string, string> = {};
    userFields.forEach((field) => {
        data[field.name] = '';
    });
    return data;
};

/**
 * Validates the full form against the schema.
 * Returns an errors object keyed by field name, or null if valid.
 */
export const validateForm = (
    data: Record<string, string>
): Record<string, string> | null => {
    const errors: Record<string, string> = {};
    let hasErrors = false;

    userFields.forEach((field) => {
        const value = data[field.name] || '';

        if (field.required && !value.trim()) {
            errors[field.name] = `${field.label} is required`;
            hasErrors = true;
            return;
        }

        if (value.trim() && field.validate) {
            const error = field.validate(value);
            if (error) {
                errors[field.name] = error;
                hasErrors = true;
            }
        }
    });

    return hasErrors ? errors : null;
};
