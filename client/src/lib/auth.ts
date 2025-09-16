import { User } from "@shared/schema";

export interface AuthUser extends Omit<User, 'password'> {}

export const AUTH_STORAGE_KEY = 'shiva_sadhana_user';

export function saveAuthUser(user: AuthUser): void {
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
}

export function getAuthUser(): AuthUser | null {
  try {
    const stored = localStorage.getItem(AUTH_STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

export function clearAuthUser(): void {
  localStorage.removeItem(AUTH_STORAGE_KEY);
}

export function isAuthenticated(): boolean {
  return getAuthUser() !== null;
}

export function isAdmin(): boolean {
  const user = getAuthUser();
  return user?.isAdmin || false;
}
