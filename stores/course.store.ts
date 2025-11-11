/**
 * 강의 관련 Zustand 스토어
 */

import { create } from "zustand";
import { Course, CourseFilters } from "@/types/course";

interface CourseState {
  courses: Course[];
  selectedCourse: Course | null;
  filters: CourseFilters;
  isLoading: boolean;
  error: string | null;

  // Actions
  setCourses: (courses: Course[]) => void;
  setSelectedCourse: (course: Course | null) => void;
  setFilters: (filters: CourseFilters) => void;
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;

  // Computed
  filteredCourses: () => Course[];
}

export const useCourseStore = create<CourseState>((set, get) => ({
  courses: [],
  selectedCourse: null,
  filters: {},
  isLoading: false,
  error: null,

  setCourses: (courses) => set({ courses }),

  setSelectedCourse: (course) => set({ selectedCourse: course }),

  setFilters: (filters) => set({ filters }),

  setLoading: (isLoading) => set({ isLoading }),

  setError: (error) => set({ error }),

  filteredCourses: () => {
    const { courses, filters } = get();
    let filtered = [...courses];

    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      filtered = filtered.filter(
        (course) =>
          course.title.toLowerCase().includes(query) ||
          course.instructor.toLowerCase().includes(query)
      );
    }

    if (filters.category && filters.category !== "all") {
      filtered = filtered.filter(
        (course) => course.category === filters.category
      );
    }

    if (filters.level) {
      filtered = filtered.filter((course) => course.level === filters.level);
    }

    if (filters.minPrice !== undefined) {
      filtered = filtered.filter((course) => course.price >= filters.minPrice!);
    }

    if (filters.maxPrice !== undefined) {
      filtered = filtered.filter((course) => course.price <= filters.maxPrice!);
    }

    return filtered;
  },
}));


