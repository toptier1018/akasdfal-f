-- 간단한 enrollments 테이블 생성
-- Supabase Dashboard > SQL Editor에서 실행하세요

CREATE TABLE public.enrollments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 이메일 인덱스
CREATE INDEX idx_enrollments_email ON public.enrollments(email);

-- RLS 활성화 (보안)
ALTER TABLE public.enrollments ENABLE ROW LEVEL SECURITY;

-- 누구나 조회 및 삽입 가능
CREATE POLICY "Public read" ON public.enrollments FOR SELECT USING (true);
CREATE POLICY "Public insert" ON public.enrollments FOR INSERT WITH CHECK (true);

