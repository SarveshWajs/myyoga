/**
 * Yoga Service
 * 
 * Handles yoga classes, instructors, and user progress API calls.
 */

import { API_CONFIG, replaceParams } from '../config/api.config';
import { ClassSchedule, Instructor, PaginatedResponse, UserProgress, YogaClass } from '../types';
import { apiClient } from './api.service';

export class YogaService {
  /**
   * Get all yoga classes
   */
  async getClasses(params?: {
    page?: number;
    pageSize?: number;
    level?: string;
    type?: string;
    search?: string;
  }): Promise<PaginatedResponse<YogaClass>> {
    const response = await apiClient.get<PaginatedResponse<YogaClass>>(
      API_CONFIG.ENDPOINTS.YOGA.CLASSES,
      { params }
    );

    if (response.success && response.data) {
      return response.data;
    }

    throw new Error(response.message || 'Failed to fetch classes');
  }

  /**
   * Get class details
   */
  async getClassDetails(classId: string): Promise<YogaClass> {
    const url = replaceParams(API_CONFIG.ENDPOINTS.YOGA.CLASS_DETAIL, { id: classId });
    const response = await apiClient.get<YogaClass>(url);

    if (response.success && response.data) {
      return response.data;
    }

    throw new Error(response.message || 'Failed to fetch class details');
  }

  /**
   * Get all instructors
   */
  async getInstructors(): Promise<Instructor[]> {
    const response = await apiClient.get<Instructor[]>(
      API_CONFIG.ENDPOINTS.YOGA.INSTRUCTORS
    );

    if (response.success && response.data) {
      return response.data;
    }

    throw new Error(response.message || 'Failed to fetch instructors');
  }

  /**
   * Get instructor details
   */
  async getInstructorDetails(instructorId: string): Promise<Instructor> {
    const url = replaceParams(API_CONFIG.ENDPOINTS.YOGA.INSTRUCTOR_DETAIL, {
      id: instructorId,
    });
    const response = await apiClient.get<Instructor>(url);

    if (response.success && response.data) {
      return response.data;
    }

    throw new Error(response.message || 'Failed to fetch instructor details');
  }

  /**
   * Enroll in a class
   */
  async enrollClass(classId: string, scheduleId?: string): Promise<void> {
    const response = await apiClient.post(API_CONFIG.ENDPOINTS.YOGA.ENROLL, {
      classId,
      scheduleId,
    });

    if (!response.success) {
      throw new Error(response.message || 'Enrollment failed');
    }
  }

  /**
   * Get user's enrolled classes
   */
  async getMyClasses(): Promise<YogaClass[]> {
    const response = await apiClient.get<YogaClass[]>(
      API_CONFIG.ENDPOINTS.YOGA.MY_CLASSES
    );

    if (response.success && response.data) {
      return response.data;
    }

    throw new Error(response.message || 'Failed to fetch enrolled classes');
  }

  /**
   * Get user progress for a class
   */
  async getProgress(classId: string): Promise<UserProgress> {
    const response = await apiClient.get<UserProgress>(
      API_CONFIG.ENDPOINTS.YOGA.PROGRESS,
      { params: { classId } }
    );

    if (response.success && response.data) {
      return response.data;
    }

    throw new Error(response.message || 'Failed to fetch progress');
  }

  /**
   * Update user progress
   */
  async updateProgress(classId: string, progress: {
    completionPercentage: number;
    lastWatchedPosition: number;
  }): Promise<UserProgress> {
    const response = await apiClient.post<UserProgress>(
      API_CONFIG.ENDPOINTS.YOGA.PROGRESS,
      { classId, ...progress }
    );

    if (response.success && response.data) {
      return response.data;
    }

    throw new Error(response.message || 'Failed to update progress');
  }

  /**
   * Get class schedule
   */
  async getSchedule(classId?: string): Promise<ClassSchedule[]> {
    const response = await apiClient.get<ClassSchedule[]>(
      API_CONFIG.ENDPOINTS.YOGA.SCHEDULE,
      { params: { classId } }
    );

    if (response.success && response.data) {
      return response.data;
    }

    throw new Error(response.message || 'Failed to fetch schedule');
  }
}

export const yogaService = new YogaService();
