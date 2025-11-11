/**
 * Supabase 데이터베이스 타입 정의
 */

export interface Enrollment {
  id?: string;
  name: string;
  email: string;
  course_id?: number;
  created_at?: string;
}

