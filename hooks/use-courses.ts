/**
 * 강의 관련 React Query 훅
 */

import { useQuery } from "@tanstack/react-query";
import {
  getAllCourses,
  getCourseById,
  getPopularCourses,
} from "@/services/course.service";
import { Course, CourseFilters } from "@/types/course";

/**
 * 모든 강의 조회 훅
 */
export function useCourses(filters?: CourseFilters) {
  return useQuery({
    queryKey: ["courses", filters],
    queryFn: () => getAllCourses(filters),
  });
}

/**
 * 강의 상세 조회 훅
 */
export function useCourse(id: number) {
  return useQuery({
    queryKey: ["course", id],
    queryFn: () => getCourseById(id),
    enabled: !!id && !isNaN(id) && id > 0,
  });
}

/**
 * 인기 강의 조회 훅
 */
export function usePopularCourses(limit: number = 4) {
  return useQuery({
    queryKey: ["courses", "popular", limit],
    queryFn: () => getPopularCourses(limit),
  });
}
