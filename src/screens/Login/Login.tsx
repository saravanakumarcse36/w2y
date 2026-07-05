'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

import { apiClient } from '@api/apiClient';
import { Button } from '@components/Buttons/Button';
import { useAuthStore } from '@store/authStore';
import { loginSchema, type LoginFormValues } from '@validators/loginSchema';

/**
 * Login form. Client-side validation (zodResolver) gives instant feedback;
 * the server re-validates the exact same schema before touching the database
 * (client-side validation is never trusted alone — Security Requirements).
 */
export function Login() {
  const [serverError, setServerError] = useState<string | null>(null);
  const setAccessToken = useAuthStore((state) => state.setAccessToken);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({ resolver: zodResolver(loginSchema) });

  async function onSubmit(values: LoginFormValues) {
    setServerError(null);
    try {
      const response = await apiClient.post<{ accessToken: string }>('/auth/login', values);
      setAccessToken(response.data.accessToken);
    } catch {
      // Deliberately generic — do not reveal whether the email exists (prevents
      // user-enumeration attacks) or expose any backend error detail.
      setServerError('Incorrect email or password.');
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-describedby={serverError ? 'login-error' : undefined}
    >
      <h1>Log in</h1>

      <label htmlFor="email">Email</label>
      <input
        id="email"
        type="email"
        autoComplete="email"
        aria-invalid={!!errors.email}
        aria-describedby={errors.email ? 'email-error' : undefined}
        {...register('email')}
      />
      {errors.email && (
        <p id="email-error" role="alert">
          {errors.email.message}
        </p>
      )}

      <label htmlFor="password">Password</label>
      <input
        id="password"
        type="password"
        autoComplete="current-password"
        aria-invalid={!!errors.password}
        aria-describedby={errors.password ? 'password-error' : undefined}
        {...register('password')}
      />
      {errors.password && (
        <p id="password-error" role="alert">
          {errors.password.message}
        </p>
      )}

      {serverError && (
        <p id="login-error" role="alert">
          {serverError}
        </p>
      )}

      <Button type="submit" variant="primary" fullWidth isLoading={isSubmitting}>
        Log in
      </Button>
    </form>
  );
}
