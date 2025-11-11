# 프로젝트 확장 작업 문서

## 📋 작업 개요

선호 기술 스택에 맞게 프로젝트를 확장하고, 메인 페이지의 강의 카드를 클릭했을 때 상세 페이지로 이동하는 기능을 개선했습니다.

## 🚀 설치된 패키지

### 새로운 의존성

```json
{
  "framer-motion": "^11.x.x",
  "@tanstack/react-query": "^5.x.x",
  "zustand": "^4.x.x",
  "axios": "^1.x.x",
  "es-toolkit": "^1.x.x",
  "ts-pattern": "^5.x.x",
  "react-use": "^17.x.x"
}
```

### 설치 명령어

```bash
npm install framer-motion @tanstack/react-query zustand axios es-toolkit ts-pattern react-use --legacy-peer-deps
```

## 📁 프로젝트 구조 변경

### 새로 생성된 파일들

```
types/
  └── course.ts                    # 강의 관련 타입 정의

lib/
  ├── api/
  │   └── client.ts                # Axios API 클라이언트 설정
  └── react-query/
      └── provider.tsx             # React Query Provider

services/
  └── course.service.ts            # 강의 데이터 서비스

stores/
  └── course.store.ts              # Zustand 상태 관리 스토어

hooks/
  └── use-courses.ts               # React Query 훅 (강의 관련)
```

## 🔧 주요 변경 사항

### 1. 타입 정의 (`types/course.ts`)

강의 관련 타입을 중앙에서 관리하도록 변경:

- `Course`: 강의 정보 타입
- `CourseFilters`: 강의 필터링 옵션
- `CourseEnrollment`: 강의 신청 정보

### 2. API 클라이언트 (`lib/api/client.ts`)

Axios를 사용한 통합 API 클라이언트 설정:

- 기본 URL 설정
- 요청/응답 인터셉터
- 에러 처리

### 3. 서비스 레이어 (`services/course.service.ts`)

강의 데이터 조회 로직을 서비스로 분리:

- `getAllCourses()`: 모든 강의 조회 (필터링 지원)
- `getCourseById()`: 강의 상세 조회
- `getPopularCourses()`: 인기 강의 조회

**참고**: 현재는 모킹 데이터를 사용하며, 실제 API 연동 시 `apiClient`를 사용하도록 변경 필요

### 4. 상태 관리

#### Zustand 스토어 (`stores/course.store.ts`)

클라이언트 상태 관리:

- 강의 목록
- 선택된 강의
- 필터 옵션
- 로딩 상태
- 에러 상태

#### React Query (`hooks/use-courses.ts`)

서버 상태 관리:

- `useCourses()`: 강의 목록 조회
- `useCourse()`: 강의 상세 조회
- `usePopularCourses()`: 인기 강의 조회

### 5. React Query Provider 설정

`app/layout.tsx`에 React Query Provider 추가:

```tsx
import { ReactQueryProvider } from "@/lib/react-query/provider";

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <ReactQueryProvider>{children}</ReactQueryProvider>
      </body>
    </html>
  );
}
```

### 6. 메인 페이지 개선 (`app/page.tsx`)

#### 변경 사항

- React Query를 사용한 데이터 페칭
- Framer Motion 애니메이션 추가
- 로딩 상태 표시 (Skeleton UI)
- 에러 처리

#### 주요 기능

- 검색 및 필터링
- 로딩 상태 표시
- 에러 처리
- 부드러운 페이지 전환 애니메이션

### 7. 강의 상세 페이지 개선 (`app/course/[id]/page.tsx`)

#### 변경 사항

- React Query를 사용한 데이터 페칭
- Framer Motion 애니메이션 추가
- 로딩 상태 표시
- 에러 처리 및 404 페이지
- 서비스 레이어를 통한 데이터 조회

#### 주요 기능

- 강의 상세 정보 표시
- 강의 신청 모달 (Notion API 연동)
- 위시리스트 기능
- 공유하기 기능
- 부드러운 스크롤 애니메이션

## 🎨 애니메이션 추가

### Framer Motion 사용

메인 페이지와 상세 페이지에 부드러운 애니메이션 추가:

- 페이드 인/아웃
- 슬라이드 애니메이션
- 스케일 애니메이션
- 순차적 등장 애니메이션

### 예시

```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  {/* 컨텐츠 */}
</motion.div>
```

## 📊 데이터 흐름

### 메인 페이지

```
사용자 입력 (검색/필터)
    ↓
useCourses 훅 (React Query)
    ↓
course.service.ts
    ↓
모킹 데이터 (향후 API 호출)
    ↓
UI 렌더링
```

### 상세 페이지

```
URL 파라미터 (courseId)
    ↓
useCourse 훅 (React Query)
    ↓
course.service.ts
    ↓
모킹 데이터 (향후 API 호출)
    ↓
UI 렌더링
```

## 🔄 상태 관리 전략

### 서버 상태 (React Query)

- 강의 목록
- 강의 상세 정보
- 캐싱 및 자동 리페칭
- 로딩 및 에러 상태

### 클라이언트 상태 (Zustand)

- UI 상태 (모달 열림/닫힘)
- 필터 상태
- 위시리스트
- 사용자 설정

## 🛠️ 향후 개선 사항

### 1. API 연동

현재 모킹 데이터를 사용 중이므로, 실제 API 연동 시:

```typescript
// services/course.service.ts
export async function getAllCourses(
  filters?: CourseFilters
): Promise<Course[]> {
  const response = await apiClient.get("/courses", { params: filters });
  return response.data;
}
```

### 2. 에러 처리 개선

- 전역 에러 핸들러
- 에러 바운더리 추가
- 사용자 친화적인 에러 메시지

### 3. 성능 최적화

- 이미지 최적화 (Next.js Image 컴포넌트)
- 코드 스플리팅
- 가상 스크롤 (대량 데이터)

### 4. 테스트

- 단위 테스트
- 통합 테스트
- E2E 테스트

### 5. 접근성 개선

- ARIA 레이블 추가
- 키보드 내비게이션
- 스크린 리더 지원

## 📝 사용 가이드

### 새로운 강의 추가

`services/course.service.ts`의 `mockCourses` 배열에 추가:

```typescript
{
  id: 9,
  title: "새 강의 제목",
  // ... 기타 필드
}
```

### 필터 추가

`types/course.ts`의 `CourseFilters` 인터페이스에 필드 추가:

```typescript
export interface CourseFilters {
  // 기존 필드
  newFilter?: string;
}
```

### API 엔드포인트 변경

`.env` 파일에 환경 변수 추가:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

## 🎯 기술 스택 요약

### ✅ 구현 완료

- **Next.js 15.1.0** - App Router 사용
- **TypeScript 5.6.2** - 타입 안정성
- **React 19.0.0** - UI 라이브러리
- **Tailwind CSS 3.4.1** - 스타일링
- **shadcn-ui** - UI 컴포넌트
- **Framer Motion** - 애니메이션
- **React Query** - 서버 상태 관리
- **Zustand** - 클라이언트 상태 관리
- **Axios** - HTTP 클라이언트
- **React Hook Form** - 폼 관리
- **Zod** - 스키마 유효성 검사

### ⏳ 향후 구현

- **Supabase** - 백엔드 서비스 (설정 완료, 미사용)
- **테스트 라이브러리** - Jest, React Testing Library
- **스토리북** - 컴포넌트 문서화

## 📚 참고 자료

- [Next.js 공식 문서](https://nextjs.org/docs)
- [React Query 공식 문서](https://tanstack.com/query/latest)
- [Zustand 공식 문서](https://zustand-demo.pmnd.rs/)
- [Framer Motion 공식 문서](https://www.framer.com/motion/)
- [Axios 공식 문서](https://axios-http.com/)

## 🔗 관련 파일

- `app/page.tsx` - 메인 페이지
- `app/course/[id]/page.tsx` - 강의 상세 페이지
- `services/course.service.ts` - 강의 데이터 서비스
- `hooks/use-courses.ts` - React Query 훅
- `stores/course.store.ts` - Zustand 스토어
- `types/course.ts` - 타입 정의

---

**작성일**: 2025-11-10
**작성자**: AI Assistant
**버전**: 1.0.0


