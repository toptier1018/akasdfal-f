# Supabase 설정 가이드

## 1. Supabase 데이터베이스 테이블 생성

Supabase 대시보드에서 다음 SQL을 실행하세요:

1. Supabase 대시보드 접속: https://supabase.com/dashboard
2. 프로젝트 선택
3. 왼쪽 메뉴에서 "SQL Editor" 클릭
4. 아래 SQL 코드를 복사하여 실행:

```sql
-- 강의 신청(enrollments) 테이블 생성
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
ALTER TABLE enrollments DISABLE ROW LEVEL SECURITY;
```

## 2. 환경 변수 설정

`.env.local` 파일에 다음 환경 변수를 추가하세요:

```env
NEXT_PUBLIC_SUPABASE_URL=https://dasdvcqoqtrifhxrbjct.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRhc2R2Y3FvcXRyaWZoeHJiamN0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI4NDk4MDIsImV4cCI6MjA3ODQyNTgwMn0.AfUf-F10-2gQ14mDJdmBBddnolbLAYLNyDHZ_ODb4vc
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRhc2R2Y3FvcXRyaWZoeHJiamN0Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2Mjg0OTgwMiwiZXhwIjoyMDc4NDI1ODAyfQ.zYEbVWJoFP4x8x_TBb5fp_QCrYxZMu00u6qoSGw0Dc8
```

**중요**: 
- `SUPABASE_SERVICE_ROLE_KEY`는 서버 사이드에서만 사용되므로 `.env.local`에 저장하세요 (절대 클라이언트에 노출되지 않습니다)
- `.env.local` 파일은 `.gitignore`에 포함되어 있어 Git에 커밋되지 않습니다

## 3. 개발 서버 재시작

환경 변수를 변경한 후에는 개발 서버를 재시작해야 합니다:

```bash
# 개발 서버 중지 (Ctrl+C)
# 그 다음 다시 시작
pnpm run dev
```

## 4. 테스트

1. 강의 상세 페이지로 이동
2. "강의 신청하기" 버튼 클릭
3. 이름과 이메일 입력
4. "신청하기" 버튼 클릭
5. 성공 메시지 확인

## 5. 오류 해결

### 오류: "relation 'enrollments' does not exist"
- Supabase SQL Editor에서 테이블 생성 SQL을 실행했는지 확인하세요

### 오류: "new row violates row-level security policy"
- RLS를 비활성화했는지 확인하세요 (위 SQL의 마지막 줄)

### 오류: "Supabase 환경 변수가 설정되지 않았습니다"
- `.env.local` 파일이 프로젝트 루트에 있는지 확인하세요
- 환경 변수 이름이 정확한지 확인하세요
- 개발 서버를 재시작했는지 확인하세요

### 오류: "Invalid API key"
- Supabase 대시보드에서 API 키를 다시 확인하세요
- Settings > API 메뉴에서 키를 복사하세요

