/**
 * Authentication Store
 * 
 * Global state management for authentication using Zustand.
 * Handles user state, authentication status, and auth-related actions.
 */

import { create } from 'zustand';
import { authService } from '../services/auth.service';
import { LoginCredentials, RegisterData, User } from '../types';

interface AuthState {
  // State
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;

  // Actions
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => Promise<void>;
  googleLogin: (idToken: string) => Promise<void>;
  loadUser: () => Promise<void>;
  updateUser: (data: Partial<User>) => Promise<void>;
  clearError: () => void;
  setLoading: (loading: boolean) => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  // Initial state
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,

  // Login action
  login: async (credentials: LoginCredentials) => {
    try {
      set({ isLoading: true, error: null });
      
      const { user, tokens } = await authService.login(credentials);
      
      set({
        user,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      });
    } catch (error: any) {
      set({
        isLoading: false,
        error: error.message || 'Login failed',
      });
      throw error;
    }
  },

  // Register action
  register: async (data: RegisterData) => {
    try {
      set({ isLoading: true, error: null });
      
      const { user, tokens } = await authService.register(data);
      
      set({
        user,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      });
    } catch (error: any) {
      set({
        isLoading: false,
        error: error.message || 'Registration failed',
      });
      throw error;
    }
  },

  // Logout action
  logout: async () => {
    try {
      set({ isLoading: true });
      
      await authService.logout();
      
      set({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
      });
    } catch (error: any) {
      set({
        isLoading: false,
        error: error.message || 'Logout failed',
      });
    }
  },

  // Google login action
  googleLogin: async (idToken: string) => {
    try {
      set({ isLoading: true, error: null });
      
      const { user, tokens } = await authService.googleLogin(idToken);
      
      set({
        user,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      });
    } catch (error: any) {
      set({
        isLoading: false,
        error: error.message || 'Google login failed',
      });
      throw error;
    }
  },

  // Load user from storage
  loadUser: async () => {
    try {
      set({ isLoading: true });
      
      const isAuthenticated = await authService.isAuthenticated();
      
      if (isAuthenticated) {
        // Try to get fresh user data from API
        const user = await authService.getCurrentUser();
        
        if (user) {
          set({
            user,
            isAuthenticated: true,
            isLoading: false,
          });
        } else {
          // Fallback to stored data
          const storedUser = await authService.getStoredUser();
          set({
            user: storedUser,
            isAuthenticated: !!storedUser,
            isLoading: false,
          });
        }
      } else {
        set({
          user: null,
          isAuthenticated: false,
          isLoading: false,
        });
      }
    } catch (error: any) {
      console.error('Load user error:', error);
      set({
        user: null,
        isAuthenticated: false,
        isLoading: false,
      });
    }
  },

  // Update user profile
  updateUser: async (data: Partial<User>) => {
    try {
      set({ isLoading: true, error: null });
      
      const updatedUser = await authService.updateProfile(data);
      
      set({
        user: updatedUser,
        isLoading: false,
        error: null,
      });
    } catch (error: any) {
      set({
        isLoading: false,
        error: error.message || 'Profile update failed',
      });
      throw error;
    }
  },

  // Clear error
  clearError: () => set({ error: null }),

  // Set loading state
  setLoading: (loading: boolean) => set({ isLoading: loading }),
}));

// Selectors for easy access
export const selectUser = (state: AuthState) => state.user;
export const selectIsAuthenticated = (state: AuthState) => state.isAuthenticated;
export const selectIsLoading = (state: AuthState) => state.isLoading;
export const selectError = (state: AuthState) => state.error;
export const selectUserRole = (state: AuthState) => state.user?.role;
export const selectKycStatus = (state: AuthState) => state.user?.kycStatus;
