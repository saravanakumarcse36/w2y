import { z } from 'zod';

/**
 * Single source of truth for login-form validation. Used both client-side
 * (via @hookform/resolvers/zod) for instant feedback and — critically — the
 * exact same schema is re-imported server-side before touching the database,
 * since client-side validation alone is never sufficient (Security Requirements).
 */
export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'Email is required')
    .email('Enter a valid email address')
    .max(254),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(128, 'Password is too long'),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
