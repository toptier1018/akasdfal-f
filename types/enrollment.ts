/**
 * 강의 신청 관련 타입 정의
 */

// 데이터베이스 enrollments 테이블 구조
export interface Enrollment {
  id: string; // UUID
  name: string;
  email: string;
  created_at: string; // ISO timestamp
}

// 강의 신청 폼 데이터
export interface EnrollmentFormData {
  name: string;
  email: string;
}

// 강의 신청 API 응답
export interface EnrollmentResponse {
  success: boolean;
  data?: Enrollment;
  error?: string;
}

