# Supabase 설정 가이드

## 📋 개요

이 문서는 강의 신청 기능을 Notion에서 Supabase로 마이그레이션하는 방법을 설명합니다.

## 🚀 설정 단계

### 1단계: Supabase 데이터베이스 테이블 생성

Supabase 대시보드에서 다음 작업을 수행하세요:

1. [Supabase Dashboard](https://supabase.com/dashboard)에 로그인
2. 프로젝트 선택: `dasdvcqoqtrifhxrbjct`
3. 왼쪽 메뉴에서 **SQL Editor** 클릭
4. **New Query** 버튼 클릭
5. `lib/supabase/schema.sql` 파일의 내용을 복사하여 붙여넣기
6. **Run** 버튼 클릭하여 실행

### 2단계: 테이블 생성 확인

테이블이 정상적으로 생성되었는지 확인:

1. 왼쪽 메뉴에서 **Table Editor** 클릭
2. `enrollments` 테이블이 보이는지 확인
3. 테이블 구조 확인:
   - `id` (UUID, Primary Key)
   - `name` (TEXT)
   - `email` (TEXT)
   - `course_id` (INTEGER, nullable)
   - `created_at` (TIMESTAMP)
   - `updated_at` (TIMESTAMP)

### 3단계: Row Level Security (RLS) 정책 확인

1. **Table Editor**에서 `enrollments` 테이블 선택
2. 상단의 **🔒 RLS** 탭 클릭
3. 다음 정책이 활성화되어 있는지 확인:
   - ✅ "누구나 신청 가능" (INSERT)
   - ✅ "인증된 사용자만 조회 가능" (SELECT)

## 📊 테이블 구조

### enrollments 테이블

| 컬럼명 | 타입 | 제약조건 | 설명 |
|--------|------|----------|------|
| id | UUID | PRIMARY KEY, DEFAULT gen_random_uuid() | 고유 식별자 |
| name | TEXT | NOT NULL | 신청자 이름 |
| email | TEXT | NOT NULL | 신청자 이메일 |
| course_id | INTEGER | NULL | 강의 ID (선택사항) |
| created_at | TIMESTAMP | DEFAULT NOW() | 생성 시각 |
| updated_at | TIMESTAMP | DEFAULT NOW() | 수정 시각 |

### 인덱스

- `idx_enrollments_email`: 이메일로 빠른 검색
- `idx_enrollments_course_id`: 강의 ID로 빠른 검색
- `idx_enrollments_created_at`: 생성일자로 정렬

## 🔐 환경 변수 설정

`.env.local` 파일에 다음 환경 변수가 설정되어 있는지 확인:

```env
NEXT_PUBLIC_SUPABASE_URL=https://dasdvcqoqtrifhxrbjct.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

⚠️ **주의**: `SUPABASE_SERVICE_ROLE_KEY`는 절대 클라이언트에 노출되지 않도록 주의하세요!

## 🧪 테스트

### 수동 테스트

1. 개발 서버 실행:
```bash
npm run dev
```

2. 강의 상세 페이지로 이동 (예: http://localhost:3000/course/1)

3. "지금 신청하기" 버튼 클릭

4. 신청 폼에 정보 입력:
   - 이름: 홍길동
   - 이메일: test@example.com

5. "신청하기" 버튼 클릭

6. Supabase Dashboard의 Table Editor에서 데이터 확인

### 콘솔 로그 확인

신청 과정에서 다음 로그가 나타나야 합니다:

```
📝 강의 신청 요청 수신: { name: '홍길동', email: 'test@example.com', courseId: 1, timestamp: '...' }
🔗 Supabase 클라이언트 생성 완료
✅ 강의 신청 완료: { enrollmentId: '...', name: '홍길동', email: 'test@example.com', ... }
```

## 📝 코드 변경 사항

### 변경된 파일

1. **lib/supabase/client.ts** (신규)
   - Supabase 클라이언트 설정
   - 서버용 클라이언트 생성 함수

2. **lib/supabase/schema.sql** (신규)
   - 데이터베이스 스키마 정의
   - 테이블, 인덱스, RLS 정책 생성 SQL

3. **types/enrollment.ts** (신규)
   - 강의 신청 관련 TypeScript 타입 정의

4. **app/actions/enrollment.ts** (수정)
   - Notion API → Supabase로 변경
   - 로깅 추가
   - 추가 함수: `getEnrollmentsByEmail`

## 🔄 마이그레이션 완료 확인

- [x] Supabase 클라이언트 설정
- [x] 데이터베이스 테이블 생성 SQL 작성
- [x] 타입 정의 파일 생성
- [x] enrollment 액션 Supabase로 변경
- [x] 로깅 추가
- [ ] **Supabase에서 SQL 실행** ← 👈 이 단계를 수행해주세요!
- [ ] 실제 데이터 삽입 테스트

## 🆘 문제 해결

### 문제 1: "relation 'enrollments' does not exist" 에러

**원인**: 테이블이 생성되지 않음

**해결**: Supabase Dashboard에서 `schema.sql` 파일 실행

### 문제 2: "row-level security policy violation" 에러

**원인**: RLS 정책이 올바르게 설정되지 않음

**해결**: 
1. Table Editor에서 enrollments 테이블 선택
2. RLS 탭에서 "누구나 신청 가능" 정책 확인
3. 필요시 정책 재생성

### 문제 3: 환경 변수 오류

**원인**: .env.local 파일이 올바르지 않음

**해결**:
1. `.env.local` 파일이 프로젝트 루트에 있는지 확인
2. 환경 변수 이름과 값이 정확한지 확인
3. 개발 서버 재시작

## 📚 추가 정보

- [Supabase 공식 문서](https://supabase.com/docs)
- [Supabase JavaScript 클라이언트](https://supabase.com/docs/reference/javascript/introduction)
- [Row Level Security 가이드](https://supabase.com/docs/guides/auth/row-level-security)

