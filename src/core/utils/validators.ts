/**
 * Input validation helpers for forms.
 * Every function returns `null` when the value is valid, or an error message.
 */

export type ValidationResult = string | null;

export const Validators = {
  /** Not empty, 3-30 characters, only letters, numbers, underscore and hyphen. */
  validateUsername(value?: string | null): ValidationResult {
    if (!value) return 'Username is required';
    if (value.length < 3) return 'Username must be at least 3 characters';
    if (value.length > 30) return 'Username must be less than 30 characters';
    if (!/^[a-zA-Z0-9_-]+$/.test(value)) {
      return 'Username can only contain letters, numbers, underscore, and hyphen';
    }
    return null;
  },

  /** Not empty, at least 8 characters, one uppercase, one lowercase and one number. */
  validatePassword(value?: string | null): ValidationResult {
    if (!value) return 'Password is required';
    if (value.length < 8) return 'Password must be at least 8 characters';
    if (!/[A-Z]/.test(value)) return 'Password must contain at least one uppercase letter';
    if (!/[a-z]/.test(value)) return 'Password must contain at least one lowercase letter';
    if (!/[0-9]/.test(value)) return 'Password must contain at least one number';
    return null;
  },

  validateEmail(value?: string | null): ValidationResult {
    if (!value) return 'Email is required';
    if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value)) {
      return 'Please enter a valid email address';
    }
    return null;
  },

  validateRequired(value?: string | null, fieldName = 'This field'): ValidationResult {
    return value ? null : `${fieldName} is required`;
  },

  validateMinLength(
    value: string | null | undefined,
    minLength: number,
    fieldName = 'This field',
  ): ValidationResult {
    if (!value) return `${fieldName} is required`;
    if (value.length < minLength) return `${fieldName} must be at least ${minLength} characters`;
    return null;
  },

  validateMaxLength(
    value: string | null | undefined,
    maxLength: number,
    fieldName = 'This field',
  ): ValidationResult {
    if (value && value.length > maxLength)
      return `${fieldName} must be less than ${maxLength} characters`;
    return null;
  },

  /** Basic phone number validation (10 digits). */
  validatePhoneNumber(value?: string | null): ValidationResult {
    if (!value) return 'Phone number is required';
    if (!/^\d{10}$/.test(value.replace(/[^\d]/g, ''))) return 'Please enter a valid phone number';
    return null;
  },

  validateUrl(value?: string | null): ValidationResult {
    if (!value) return 'URL is required';
    try {
      const url = new URL(value);
      if (!url.protocol || !url.hostname) return 'Please enter a valid URL';
      return null;
    } catch {
      return 'Please enter a valid URL';
    }
  },

  /** For confirmation fields, for example password confirmation. */
  validateConfirmation(
    value: string | null | undefined,
    originalValue: string | null | undefined,
    fieldName = 'Field',
  ): ValidationResult {
    if (!value) return `${fieldName} confirmation is required`;
    if (value !== originalValue) return `${fieldName}s do not match`;
    return null;
  },
};
