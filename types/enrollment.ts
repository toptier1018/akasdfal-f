/**
 * 강의 신청(Enrollment) 관련 타입 정의
 */

/**
 * 강의 신청 데이터 타입 (데이터베이스 스키마)
 */
export interface Enrollment {
  id: string;
  name: string;
  email: string;
  course_id: number | null;
  created_at: string;
  updated_at: string;
}

/**
 * 강의 신청 요청 타입 (클라이언트에서 서버로 전송)
 */
export interface EnrollmentRequest {
  name: string;
  email: string;
  courseId?: number;
}

/**
 * 강의 신청 응답 타입 (서버에서 클라이언트로 응답)
 */
export interface EnrollmentResponse {
  success: boolean;
  data?: Enrollment;
  error?: string;
}

/**
 * 강의 신청 폼 데이터 타입 (클라이언트 폼 입력)
 */
export interface EnrollmentFormData {
  name: string;
  email: string;
}

