-- ========================================
-- 강의 신청 테이블 (enrollments)
-- ========================================

-- 테이블이 이미 존재하면 삭제 (개발 중에만 사용)
-- DROP TABLE IF EXISTS enrollments;

-- enrollments 테이블 생성
CREATE TABLE IF NOT EXISTS enrollments (
  -- 기본 키 (UUID 자동 생성)
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  
  -- 신청자 정보
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  
  -- 강의 ID (추후 courses 테이블과 연결 가능)
  course_id INTEGER,
  
  -- 타임스탬프
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ========================================
-- 인덱스 생성 (검색 성능 향상)
-- ========================================

-- 이메일로 검색할 때 성능 향상
CREATE INDEX IF NOT EXISTS idx_enrollments_email ON enrollments(email);

-- 강의 ID로 검색할 때 성능 향상
CREATE INDEX IF NOT EXISTS idx_enrollments_course_id ON enrollments(course_id);

-- 생성일자로 정렬할 때 성능 향상
CREATE INDEX IF NOT EXISTS idx_enrollments_created_at ON enrollments(created_at DESC);

-- ========================================
-- Row Level Security (RLS) 설정
-- ========================================

-- RLS 활성화
ALTER TABLE enrollments ENABLE ROW LEVEL SECURITY;

-- 정책: 모든 사용자가 신청 데이터를 삽입할 수 있음
CREATE POLICY "누구나 신청 가능"
  ON enrollments
  FOR INSERT
  TO public
  WITH CHECK (true);

-- 정책: 인증된 사용자만 조회 가능 (필요시 수정)
CREATE POLICY "인증된 사용자만 조회 가능"
  ON enrollments
  FOR SELECT
  TO authenticated
  USING (true);

-- ========================================
-- 트리거: updated_at 자동 업데이트
-- ========================================

-- updated_at을 자동으로 업데이트하는 함수
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- enrollments 테이블에 트리거 연결
DROP TRIGGER IF EXISTS update_enrollments_updated_at ON enrollments;
CREATE TRIGGER update_enrollments_updated_at
  BEFORE UPDATE ON enrollments
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ========================================
-- 초기 데이터 확인을 위한 뷰 (선택사항)
-- ========================================

-- 최근 신청 내역 조회 뷰
CREATE OR REPLACE VIEW recent_enrollments AS
SELECT 
  id,
  name,
  email,
  course_id,
  created_at
FROM enrollments
ORDER BY created_at DESC
LIMIT 100;

