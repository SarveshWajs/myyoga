/**
 * Yoga Store
 * 
 * Global state management for yoga classes and user progress.
 */

import { create } from 'zustand';
import { yogaService } from '../services/yoga.service';
import { ClassSchedule, Instructor, UserProgress, YogaClass } from '../types';

interface YogaState {
  // State
  classes: YogaClass[];
  myClasses: YogaClass[];
  instructors: Instructor[];
  schedules: ClassSchedule[];
  currentClass: YogaClass | null;
  progress: Record<string, UserProgress>; // classId -> progress
  isLoading: boolean;
  error: string | null;

  // Actions
  fetchClasses: (params?: any) => Promise<void>;
  fetchClassDetails: (classId: string) => Promise<void>;
  fetchInstructors: () => Promise<void>;
  fetchMyClasses: () => Promise<void>;
  enrollClass: (classId: string, scheduleId?: string) => Promise<void>;
  fetchProgress: (classId: string) => Promise<void>;
  updateProgress: (classId: string, progress: any) => Promise<void>;
  fetchSchedule: (classId?: string) => Promise<void>;
  clearError: () => void;
}

export const useYogaStore = create<YogaState>((set, get) => ({
  // Initial state
  classes: [],
  myClasses: [],
  instructors: [],
  schedules: [],
  currentClass: null,
  progress: {},
  isLoading: false,
  error: null,

  // Fetch classes
  fetchClasses: async (params?: any) => {
    try {
      set({ isLoading: true, error: null });
      const response = await yogaService.getClasses(params);
      set({ classes: response.data, isLoading: false });
    } catch (error: any) {
      set({ isLoading: false, error: error.message });
      throw error;
    }
  },

  // Fetch class details
  fetchClassDetails: async (classId: string) => {
    try {
      set({ isLoading: true, error: null });
      const yogaClass = await yogaService.getClassDetails(classId);
      set({ currentClass: yogaClass, isLoading: false });
    } catch (error: any) {
      set({ isLoading: false, error: error.message });
      throw error;
    }
  },

  // Fetch instructors
  fetchInstructors: async () => {
    try {
      const instructors = await yogaService.getInstructors();
      set({ instructors });
    } catch (error: any) {
      console.error('Failed to fetch instructors:', error);
    }
  },

  // Fetch user's enrolled classes
  fetchMyClasses: async () => {
    try {
      set({ isLoading: true, error: null });
      const classes = await yogaService.getMyClasses();
      set({ myClasses: classes, isLoading: false });
    } catch (error: any) {
      set({ isLoading: false, error: error.message });
      throw error;
    }
  },

  // Enroll in class
  enrollClass: async (classId: string, scheduleId?: string) => {
    try {
      set({ isLoading: true, error: null });
      await yogaService.enrollClass(classId, scheduleId);
      // Refresh my classes
      const classes = await yogaService.getMyClasses();
      set({ myClasses: classes, isLoading: false });
    } catch (error: any) {
      set({ isLoading: false, error: error.message });
      throw error;
    }
  },

  // Fetch progress
  fetchProgress: async (classId: string) => {
    try {
      const progress = await yogaService.getProgress(classId);
      set((state) => ({
        progress: { ...state.progress, [classId]: progress },
      }));
    } catch (error: any) {
      console.error('Failed to fetch progress:', error);
    }
  },

  // Update progress
  updateProgress: async (classId: string, progressData: any) => {
    try {
      const progress = await yogaService.updateProgress(classId, progressData);
      set((state) => ({
        progress: { ...state.progress, [classId]: progress },
      }));
    } catch (error: any) {
      console.error('Failed to update progress:', error);
    }
  },

  // Fetch schedule
  fetchSchedule: async (classId?: string) => {
    try {
      const schedules = await yogaService.getSchedule(classId);
      set({ schedules });
    } catch (error: any) {
      console.error('Failed to fetch schedule:', error);
    }
  },

  // Clear error
  clearError: () => set({ error: null }),
}));
