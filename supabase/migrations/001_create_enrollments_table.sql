-- enrollments 테이블 생성
-- 강의 신청 정보를 저장하는 테이블입니다.

CREATE TABLE IF NOT EXISTS public.enrollments (
  -- 고유 ID (UUID 자동 생성)
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- 신청자 이름
  name TEXT NOT NULL,
  
  -- 신청자 이메일
  email TEXT NOT NULL,
  
  -- 신청 일시 (자동 생성)
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  
  -- 수정 일시 (자동 업데이트)
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 이메일 검색 최적화를 위한 인덱스
CREATE INDEX IF NOT EXISTS idx_enrollments_email ON public.enrollments(email);

-- 생성일시 정렬을 위한 인덱스
CREATE INDEX IF NOT EXISTS idx_enrollments_created_at ON public.enrollments(created_at DESC);

-- updated_at 자동 업데이트를 위한 트리거 함수
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- updated_at 트리거 설정
DROP TRIGGER IF EXISTS update_enrollments_updated_at ON public.enrollments;
CREATE TRIGGER update_enrollments_updated_at
  BEFORE UPDATE ON public.enrollments
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- RLS (Row Level Security) 활성화
ALTER TABLE public.enrollments ENABLE ROW LEVEL SECURITY;

-- 모든 사용자가 조회 가능 (public read)
CREATE POLICY "Anyone can view enrollments" ON public.enrollments
  FOR SELECT
  USING (true);

-- 인증된 사용자만 생성 가능 (authenticated insert)
-- 참고: 현재는 anon key로도 삽입 가능하도록 설정 (true)
CREATE POLICY "Anyone can insert enrollments" ON public.enrollments
  FOR INSERT
  WITH CHECK (true);

-- 코멘트 추가
COMMENT ON TABLE public.enrollments IS '강의 신청 정보 테이블';
COMMENT ON COLUMN public.enrollments.id IS '고유 식별자 (UUID)';
COMMENT ON COLUMN public.enrollments.name IS '신청자 이름';
COMMENT ON COLUMN public.enrollments.email IS '신청자 이메일';
COMMENT ON COLUMN public.enrollments.created_at IS '신청 일시';
COMMENT ON COLUMN public.enrollments.updated_at IS '수정 일시';

