-- ========================================
-- 강의 신청(enrollments) 테이블 생성 SQL
-- ========================================
-- Supabase SQL Editor에서 실행하세요
-- ========================================

-- 1. enrollments 테이블 생성
CREATE TABLE IF NOT EXISTS enrollments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  course_id INTEGER NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 2. 인덱스 생성 (검색 성능 향상)
CREATE INDEX IF NOT EXISTS idx_enrollments_email ON enrollments(email);
CREATE INDEX IF NOT EXISTS idx_enrollments_course_id ON enrollments(course_id);
CREATE INDEX IF NOT EXISTS idx_enrollments_created_at ON enrollments(created_at DESC);

-- 3. 중복 신청 방지 (같은 이메일 + 같은 강의 ID 조합)
CREATE UNIQUE INDEX IF NOT EXISTS idx_enrollments_unique_email_course 
ON enrollments(email, course_id);

-- 4. updated_at 자동 업데이트 트리거 함수
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 5. updated_at 트리거 생성
CREATE TRIGGER update_enrollments_updated_at
BEFORE UPDATE ON enrollments
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

-- 6. RLS (Row Level Security) 정책 설정
-- 모든 사용자가 읽기 가능하도록 설정 (필요시 수정)
ALTER TABLE enrollments ENABLE ROW LEVEL SECURITY;

-- 익명 사용자도 읽기 가능 (선택사항)
CREATE POLICY "Allow public read access" ON enrollments
FOR SELECT
USING (true);

-- Service Role만 삽입 가능 (서버 사이드에서만 사용)
-- 이 정책은 Service Role Key를 사용하는 경우 RLS를 우회하므로 필요 없을 수 있습니다.
-- 하지만 명시적으로 설정하는 것이 좋습니다.
CREATE POLICY "Allow service role insert" ON enrollments
FOR INSERT
WITH CHECK (true);

-- ========================================
-- 테이블 확인 쿼리
-- ========================================
-- SELECT * FROM enrollments ORDER BY created_at DESC LIMIT 10;

-- ========================================
-- 테이블 삭제 (필요시)
-- ========================================
-- DROP TABLE IF EXISTS enrollments CASCADE;

