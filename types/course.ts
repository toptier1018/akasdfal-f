/**
 * 강의 관련 타입 정의
 */

export interface Course {
  id: number;
  title: string;
  instructor: string;
  instructorImage: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  students: number;
  image: string;
  category: "frontend" | "backend" | "fullstack" | "mobile" | "all";
  level: "초급" | "중급" | "고급";
  duration: string;
  sections: number;
  lessons: number;
  description: string;
  highlights: string[];
  requirements: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface CourseFilters {
  searchQuery?: string;
  category?: Course["category"] | "all";
  level?: Course["level"];
  minPrice?: number;
  maxPrice?: number;
}

export interface CourseEnrollment {
  courseId: number;
  name: string;
  email: string;
  enrolledAt?: string;
}


