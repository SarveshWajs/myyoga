/**
 * Validation Schemas
 * 
 * Zod validation schemas for form validation and data validation.
 */

import { z } from 'zod';
import { APP_CONFIG } from '../config/app.config';

// ==================== Authentication ====================

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Invalid email format'),
  password: z
    .string()
    .min(1, 'Password is required')
    .min(8, 'Password must be at least 8 characters'),
});

export const registerSchema = z.object({
  firstName: z
    .string()
    .min(1, 'First name is required')
    .min(2, 'First name must be at least 2 characters'),
  lastName: z
    .string()
    .min(1, 'Last name is required')
    .min(2, 'Last name must be at least 2 characters'),
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Invalid email format'),
  phone: z
    .string()
    .regex(APP_CONFIG.REGEX.PHONE, 'Invalid phone number')
    .optional(),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(
      APP_CONFIG.REGEX.PASSWORD,
      'Password must contain at least one uppercase, one lowercase, one number and one special character'
    ),
  confirmPassword: z
    .string()
    .min(1, 'Please confirm your password'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Invalid email format'),
});

export const resetPasswordSchema = z.object({
  token: z.string().min(1, 'Token is required'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(
      APP_CONFIG.REGEX.PASSWORD,
      'Password must contain at least one uppercase, one lowercase, one number and one special character'
    ),
  confirmPassword: z
    .string()
    .min(1, 'Please confirm your password'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

// ==================== KYC ====================

export const addressSchema = z.object({
  street: z.string().min(1, 'Street address is required'),
  city: z.string().min(1, 'City is required'),
  state: z.string().min(1, 'State is required'),
  country: z.string().min(1, 'Country is required'),
  pincode: z
    .string()
    .regex(APP_CONFIG.REGEX.PINCODE, 'Invalid pincode'),
});

export const kycSchema = z.object({
  fullName: z
    .string()
    .min(1, 'Full name is required')
    .min(3, 'Full name must be at least 3 characters'),
  dateOfBirth: z
    .string()
    .min(1, 'Date of birth is required')
    .refine((date) => {
      const birthDate = new Date(date);
      const today = new Date();
      const age = today.getFullYear() - birthDate.getFullYear();
      return age >= 18;
    }, 'You must be at least 18 years old'),
  governmentIdType: z.enum(['aadhaar', 'passport', 'drivers_license', 'voter_id'], {
    message: 'Please select an ID type',
  }),
  governmentIdNumber: z
    .string()
    .min(1, 'ID number is required')
    .min(6, 'Invalid ID number'),
  governmentIdImage: z.object({
    uri: z.string().min(1, 'Government ID image is required'),
    name: z.string(),
    type: z.string(),
  }),
  address: addressSchema,
});

// ==================== Profile ====================

export const updateProfileSchema = z.object({
  firstName: z
    .string()
    .min(1, 'First name is required')
    .min(2, 'First name must be at least 2 characters'),
  lastName: z
    .string()
    .min(1, 'Last name is required')
    .min(2, 'Last name must be at least 2 characters'),
  phone: z
    .string()
    .regex(APP_CONFIG.REGEX.PHONE, 'Invalid phone number')
    .optional(),
  avatar: z.object({
    uri: z.string(),
    name: z.string(),
    type: z.string(),
  }).optional(),
});

export const changePasswordSchema = z.object({
  currentPassword: z
    .string()
    .min(1, 'Current password is required'),
  newPassword: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(
      APP_CONFIG.REGEX.PASSWORD,
      'Password must contain at least one uppercase, one lowercase, one number and one special character'
    ),
  confirmPassword: z
    .string()
    .min(1, 'Please confirm your password'),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
}).refine((data) => data.currentPassword !== data.newPassword, {
  message: "New password must be different from current password",
  path: ['newPassword'],
});

// ==================== E-Commerce ====================

export const checkoutSchema = z.object({
  shippingAddress: addressSchema,
  billingAddress: addressSchema.optional(),
  useSameAddress: z.boolean().default(true),
  paymentMethod: z.enum(['upi', 'card', 'netbanking', 'wallet'], {
    message: 'Please select a payment method',
  }),
  notes: z.string().optional(),
});

export const productReviewSchema = z.object({
  rating: z
    .number()
    .min(1, 'Please provide a rating')
    .max(5, 'Rating must be between 1 and 5'),
  comment: z
    .string()
    .min(10, 'Review must be at least 10 characters')
    .max(500, 'Review must not exceed 500 characters'),
});

// ==================== Admin ====================

export const adminProductSchema = z.object({
  name: z.string().min(1, 'Product name is required'),
  description: z.string().min(1, 'Description is required'),
  categoryId: z.string().min(1, 'Category is required'),
  price: z.number().min(0, 'Price must be positive'),
  discountPrice: z.number().min(0).optional(),
  stockQuantity: z.number().min(0, 'Stock quantity must be positive'),
  images: z.array(z.object({
    uri: z.string(),
    name: z.string(),
    type: z.string(),
  })).min(1, 'At least one image is required'),
  tags: z.array(z.string()).optional(),
  specifications: z.record(z.string(), z.string()).optional(),
});

export const adminYogaClassSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(1, 'Description is required'),
  instructorId: z.string().min(1, 'Instructor is required'),
  duration: z.number().min(1, 'Duration must be positive'),
  level: z.enum(['beginner', 'intermediate', 'advanced']),
  type: z.enum(['free', 'paid']),
  price: z.number().min(0).optional(),
  thumbnail: z.object({
    uri: z.string(),
    name: z.string(),
    type: z.string(),
  }),
  videoUrl: z.string().url().optional(),
  tags: z.array(z.string()).optional(),
});

// Type exports
export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;
export type KYCFormData = z.infer<typeof kycSchema>;
export type UpdateProfileFormData = z.infer<typeof updateProfileSchema>;
export type ChangePasswordFormData = z.infer<typeof changePasswordSchema>;
export type CheckoutFormData = z.infer<typeof checkoutSchema>;
export type ProductReviewFormData = z.infer<typeof productReviewSchema>;
export type AdminProductFormData = z.infer<typeof adminProductSchema>;
export type AdminYogaClassFormData = z.infer<typeof adminYogaClassSchema>;
