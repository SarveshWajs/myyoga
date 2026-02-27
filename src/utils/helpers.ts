/**
 * Utility Functions
 * 
 * Common utility functions used throughout the application.
 */

import { format, formatDistanceToNow, parseISO } from 'date-fns';
import { APP_CONFIG } from '../config/app.config';

// ==================== String Utilities ====================

/**
 * Capitalize first letter of a string
 */
export function capitalizeFirstLetter(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Truncate string to specified length
 */
export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length) + '...';
}

/**
 * Format name from firstName and lastName
 */
export function formatName(firstName: string, lastName: string): string {
  return `${firstName} ${lastName}`.trim();
}

// ==================== Number Utilities ====================

/**
 * Format currency
 */
export function formatCurrency(amount: number, currency: string = APP_CONFIG.PAYMENT.CURRENCY): string {
  if (currency === 'INR') {
    return `${APP_CONFIG.PAYMENT.CURRENCY_SYMBOL}${amount.toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount);
}

/**
 * Calculate discount percentage
 */
export function calculateDiscountPercentage(originalPrice: number, discountPrice: number): number {
  return Math.round(((originalPrice - discountPrice) / originalPrice) * 100);
}

// ==================== Date Utilities ====================

/**
 * Format date to readable string
 */
export function formatDate(date: string | Date, formatStr: string = 'MMM dd, yyyy'): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, formatStr);
}

/**
 * Format date to relative time (e.g., "2 hours ago")
 */
export function formatRelativeTime(date: string | Date): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return formatDistanceToNow(dateObj, { addSuffix: true });
}

/**
 * Check if date is in the past
 */
export function isPastDate(date: string | Date): boolean {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return dateObj < new Date();
}

// ==================== Validation Utilities ====================

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
  return APP_CONFIG.REGEX.EMAIL.test(email);
}

/**
 * Validate phone number (Indian format)
 */
export function isValidPhone(phone: string): boolean {
  return APP_CONFIG.REGEX.PHONE.test(phone);
}

/**
 * Validate password strength
 */
export function isValidPassword(password: string): boolean {
  return APP_CONFIG.REGEX.PASSWORD.test(password);
}

// ==================== File Utilities ====================

/**
 * Convert bytes to human readable format
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

/**
 * Check if file size is within limit
 */
export function isFileSizeValid(sizeInBytes: number, maxSizeInMB: number = APP_CONFIG.FILE_UPLOAD.MAX_SIZE_MB): boolean {
  const maxSizeInBytes = maxSizeInMB * 1024 * 1024;
  return sizeInBytes <= maxSizeInBytes;
}

/**
 * Check if file type is allowed
 */
export function isFileTypeAllowed(fileType: string, allowedTypes: string[]): boolean {
  return allowedTypes.includes(fileType);
}

// ==================== URL Utilities ====================

/**
 * Build URL with query parameters
 */
export function buildUrl(baseUrl: string, params: Record<string, any>): string {
  const url = new URL(baseUrl);
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      url.searchParams.append(key, String(value));
    }
  });
  return url.toString();
}

// ==================== Array Utilities ====================

/**
 * Remove duplicates from array
 */
export function removeDuplicates<T>(array: T[]): T[] {
  return Array.from(new Set(array));
}

/**
 * Group array by key
 */
export function groupBy<T>(array: T[], key: keyof T): Record<string, T[]> {
  return array.reduce((result, item) => {
    const groupKey = String(item[key]);
    if (!result[groupKey]) {
      result[groupKey] = [];
    }
    result[groupKey].push(item);
    return result;
  }, {} as Record<string, T[]>);
}

// ==================== Error Handling ====================

/**
 * Extract error message from error object
 */
export function getErrorMessage(error: any): string {
  if (typeof error === 'string') return error;
  if (error?.message) return error.message;
  if (error?.response?.data?.message) return error.response.data.message;
  if (error?.response?.data?.error?.message) return error.response.data.error.message;
  return APP_CONFIG.ERRORS.SERVER_ERROR;
}

// ==================== Rating Utilities ====================

/**
 * Calculate average rating
 */
export function calculateAverageRating(ratings: number[]): number {
  if (ratings.length === 0) return 0;
  const sum = ratings.reduce((acc, rating) => acc + rating, 0);
  return Math.round((sum / ratings.length) * 10) / 10;
}

/**
 * Format rating display
 */
export function formatRating(rating: number): string {
  return rating.toFixed(1);
}

// ==================== Debounce ====================

/**
 * Debounce function
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
}

// ==================== Color Utilities ====================

/**
 * Get status color
 */
export function getStatusColor(status: string): string {
  const statusColors: Record<string, string> = {
    // Order status
    pending: '#FFA500',
    confirmed: '#2196F3',
    processing: '#9C27B0',
    shipped: '#FF9800',
    delivered: '#4CAF50',
    cancelled: '#F44336',
    refunded: '#607D8B',
    // Payment status
    completed: '#4CAF50',
    failed: '#F44336',
    // KYC status
    approved: '#4CAF50',
    rejected: '#F44336',
    under_review: '#FFA500',
  };
  return statusColors[status.toLowerCase()] || '#9E9E9E';
}

// ==================== Platform Utilities ====================

/**
 * Check if running on web platform
 */
export function isWeb(): boolean {
  return typeof window !== 'undefined' && window.document !== undefined;
}

/**
 * Check if running on mobile platform
 */
export function isMobile(): boolean {
  return !isWeb();
}
