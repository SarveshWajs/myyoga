/**
 * Authentication Service
 * 
 * Handles all authentication-related API calls including login, register,
 * logout, and OAuth operations.
 */

import { API_CONFIG } from '../config/api.config';
import { APP_CONFIG } from '../config/app.config';
import {
    AuthTokens,
    LoginCredentials,
    RegisterData,
    User
} from '../types';
import { Storage, TokenStorage } from '../utils/storage';
import { apiClient } from './api.service';

export class AuthService {
  /**
   * Login with email and password
   */
  async login(credentials: LoginCredentials): Promise<{ user: User; tokens: AuthTokens }> {
    const response = await apiClient.post<{ user: User; tokens: AuthTokens }>(
      API_CONFIG.ENDPOINTS.AUTH.LOGIN,
      credentials
    );

    if (response.success && response.data) {
      // Store tokens securely
      await TokenStorage.setTokens(
        response.data.tokens.accessToken,
        response.data.tokens.refreshToken
      );

      // Store user data
      await Storage.setObject(APP_CONFIG.STORAGE_KEYS.USER_DATA, response.data.user);

      return response.data;
    }

    throw new Error(response.message || 'Login failed');
  }

  /**
   * Register new user
   */
  async register(data: RegisterData): Promise<{ user: User; tokens: AuthTokens }> {
    const response = await apiClient.post<{ user: User; tokens: AuthTokens }>(
      API_CONFIG.ENDPOINTS.AUTH.REGISTER,
      data
    );

    if (response.success && response.data) {
      // Store tokens securely
      await TokenStorage.setTokens(
        response.data.tokens.accessToken,
        response.data.tokens.refreshToken
      );

      // Store user data
      await Storage.setObject(APP_CONFIG.STORAGE_KEYS.USER_DATA, response.data.user);

      return response.data;
    }

    throw new Error(response.message || 'Registration failed');
  }

  /**
   * Logout user
   */
  async logout(): Promise<void> {
    try {
      // Call logout endpoint to invalidate token on server
      await apiClient.post(API_CONFIG.ENDPOINTS.AUTH.LOGOUT);
    } catch (error) {
      // Continue with local cleanup even if server call fails
      console.error('Logout error:', error);
    } finally {
      // Clear local storage
      await TokenStorage.clearTokens();
      await Storage.removeItem(APP_CONFIG.STORAGE_KEYS.USER_DATA);
    }
  }

  /**
   * Get current user profile
   */
  async getCurrentUser(): Promise<User | null> {
    try {
      const token = await TokenStorage.getAccessToken();
      if (!token) return null;

      const response = await apiClient.get<User>(API_CONFIG.ENDPOINTS.USER.PROFILE);

      if (response.success && response.data) {
        // Update stored user data
        await Storage.setObject(APP_CONFIG.STORAGE_KEYS.USER_DATA, response.data);
        return response.data;
      }

      return null;
    } catch (error) {
      console.error('Get current user error:', error);
      return null;
    }
  }

  /**
   * Check if user is authenticated
   */
  async isAuthenticated(): Promise<boolean> {
    const token = await TokenStorage.getAccessToken();
    return !!token;
  }

  /**
   * Get stored user data
   */
  async getStoredUser(): Promise<User | null> {
    return await Storage.getObject<User>(APP_CONFIG.STORAGE_KEYS.USER_DATA);
  }

  /**
   * Forgot password
   */
  async forgotPassword(email: string): Promise<void> {
    const response = await apiClient.post(API_CONFIG.ENDPOINTS.AUTH.FORGOT_PASSWORD, {
      email,
    });

    if (!response.success) {
      throw new Error(response.message || 'Failed to send reset email');
    }
  }

  /**
   * Reset password
   */
  async resetPassword(token: string, newPassword: string): Promise<void> {
    const response = await apiClient.post(API_CONFIG.ENDPOINTS.AUTH.RESET_PASSWORD, {
      token,
      password: newPassword,
    });

    if (!response.success) {
      throw new Error(response.message || 'Failed to reset password');
    }
  }

  /**
   * Verify email
   */
  async verifyEmail(token: string): Promise<void> {
    const response = await apiClient.post(API_CONFIG.ENDPOINTS.AUTH.VERIFY_EMAIL, {
      token,
    });

    if (!response.success) {
      throw new Error(response.message || 'Email verification failed');
    }
  }

  /**
   * Google OAuth login
   */
  async googleLogin(idToken: string): Promise<{ user: User; tokens: AuthTokens }> {
    const response = await apiClient.post<{ user: User; tokens: AuthTokens }>(
      API_CONFIG.ENDPOINTS.AUTH.GOOGLE_AUTH,
      { idToken }
    );

    if (response.success && response.data) {
      // Store tokens securely
      await TokenStorage.setTokens(
        response.data.tokens.accessToken,
        response.data.tokens.refreshToken
      );

      // Store user data
      await Storage.setObject(APP_CONFIG.STORAGE_KEYS.USER_DATA, response.data.user);

      return response.data;
    }

    throw new Error(response.message || 'Google login failed');
  }

  /**
   * Refresh access token
   */
  async refreshToken(): Promise<AuthTokens> {
    const refreshToken = await TokenStorage.getRefreshToken();
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }

    const response = await apiClient.post<AuthTokens>(
      API_CONFIG.ENDPOINTS.AUTH.REFRESH_TOKEN,
      { refreshToken }
    );

    if (response.success && response.data) {
      await TokenStorage.setTokens(
        response.data.accessToken,
        response.data.refreshToken
      );

      return response.data;
    }

    throw new Error(response.message || 'Token refresh failed');
  }

  /**
   * Update user profile
   */
  async updateProfile(data: Partial<User>): Promise<User> {
    const response = await apiClient.put<User>(
      API_CONFIG.ENDPOINTS.USER.UPDATE_PROFILE,
      data
    );

    if (response.success && response.data) {
      // Update stored user data
      await Storage.setObject(APP_CONFIG.STORAGE_KEYS.USER_DATA, response.data);
      return response.data;
    }

    throw new Error(response.message || 'Profile update failed');
  }

  /**
   * Change password
   */
  async changePassword(currentPassword: string, newPassword: string): Promise<void> {
    const response = await apiClient.post(API_CONFIG.ENDPOINTS.USER.CHANGE_PASSWORD, {
      currentPassword,
      newPassword,
    });

    if (!response.success) {
      throw new Error(response.message || 'Password change failed');
    }
  }

  /**
   * Delete account
   */
  async deleteAccount(): Promise<void> {
    const response = await apiClient.delete(API_CONFIG.ENDPOINTS.USER.DELETE_ACCOUNT);

    if (response.success) {
      // Clear local storage
      await TokenStorage.clearTokens();
      await Storage.removeItem(APP_CONFIG.STORAGE_KEYS.USER_DATA);
    } else {
      throw new Error(response.message || 'Account deletion failed');
    }
  }
}

// Export singleton instance
export const authService = new AuthService();
