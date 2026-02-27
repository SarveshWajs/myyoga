/**
 * Application Configuration
 * 
 * Contains global application settings and constants.
 */

export const APP_CONFIG = {
  // App Info
  APP_NAME: 'MyYoga',
  APP_VERSION: '1.0.0',
  
  // Storage Keys
  STORAGE_KEYS: {
    ACCESS_TOKEN: '@myYoga:accessToken',
    REFRESH_TOKEN: '@myYoga:refreshToken',
    USER_DATA: '@myYoga:userData',
    THEME: '@myYoga:theme',
    LANGUAGE: '@myYoga:language',
    CART: '@myYoga:cart',
    ONBOARDING_COMPLETED: '@myYoga:onboardingCompleted',
  },
  
  // Pagination
  PAGINATION: {
    DEFAULT_PAGE_SIZE: 10,
    MAX_PAGE_SIZE: 50,
  },
  
  // File Upload
  FILE_UPLOAD: {
    MAX_SIZE_MB: 10,
    ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/jpg'],
    ALLOWED_DOCUMENT_TYPES: ['application/pdf', 'image/jpeg', 'image/png'],
  },
  
  // Video Settings
  VIDEO: {
    QUALITY: ['360p', '480p', '720p', '1080p'],
    DEFAULT_QUALITY: '720p',
  },
  
  // Payment
  PAYMENT: {
    CURRENCY: 'INR',
    CURRENCY_SYMBOL: '₹',
    MIN_AMOUNT: 1,
  },
  
  // KYC
  KYC: {
    STATUS: {
      PENDING: 'pending',
      APPROVED: 'approved',
      REJECTED: 'rejected',
      UNDER_REVIEW: 'under_review',
    },
    REQUIRED_DOCUMENTS: ['government_id', 'address_proof'],
  },
  
  // User Roles
  ROLES: {
    USER: 'user',
    ADMIN: 'admin',
    INSTRUCTOR: 'instructor',
  },
  
  // Regex Patterns
  REGEX: {
    EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    PHONE: /^[6-9]\d{9}$/,
    PASSWORD: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
    PINCODE: /^[1-9][0-9]{5}$/,
  },
  
  // Error Messages
  ERRORS: {
    NETWORK: 'Network error. Please check your connection.',
    UNAUTHORIZED: 'Session expired. Please login again.',
    FORBIDDEN: 'You do not have permission to perform this action.',
    NOT_FOUND: 'Requested resource not found.',
    SERVER_ERROR: 'Server error. Please try again later.',
    VALIDATION: 'Please check your input and try again.',
  },
} as const;
