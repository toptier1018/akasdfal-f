-- 강의 신청(enrollments) 테이블 생성
-- Supabase SQL Editor에서 실행하세요

CREATE TABLE IF NOT EXISTS enrollments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  course_id INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 인덱스 생성 (이메일 검색 최적화)
CREATE INDEX IF NOT EXISTS idx_enrollments_email ON enrollments(email);

-- 인덱스 생성 (강의 ID 검색 최적화)
CREATE INDEX IF NOT EXISTS idx_enrollments_course_id ON enrollments(course_id);

-- RLS(Row Level Security) 비활성화 (서버 액션에서 Service Role Key 사용)
-- Service Role Key를 사용하면 RLS를 우회할 수 있으므로 비활성화해도 됩니다.
ALTER TABLE enrollments DISABLE ROW LEVEL SECURITY;

-- 또는 RLS를 활성화하고 Service Role이 모든 작업을 할 수 있도록 설정
-- ALTER TABLE enrollments ENABLE ROW LEVEL SECURITY;
-- CREATE POLICY "Service role can do everything" ON enrollments
--   FOR ALL USING (true) WITH CHECK (true);
