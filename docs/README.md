# 프로젝트 문서

## 📚 문서 목록

### [PROJECT_EXTENSION.md](./PROJECT_EXTENSION.md)

프로젝트 확장 작업에 대한 상세 문서입니다. 다음 내용을 포함합니다:

- 설치된 패키지 목록
- 프로젝트 구조 변경 사항
- 주요 변경 사항 상세 설명
- 데이터 흐름
- 상태 관리 전략
- 향후 개선 사항
- 사용 가이드

## 🚀 빠른 시작

### 1. 패키지 설치

```bash
npm install
```

### 2. 환경 변수 설정

`.env` 파일 생성:

```env
NOTION_API_KEY=your_notion_api_key
NOTION_DATABASE_ID=your_notion_database_id
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

### 3. 개발 서버 실행

```bash
npm run dev
```

### 4. 빌드

```bash
npm run build
```

## 📁 프로젝트 구조

```
├── app/                    # Next.js App Router
│   ├── course/
│   │   └── [id]/
│   │       └── page.tsx   # 강의 상세 페이지
│   ├── actions/           # Server Actions
│   │   └── enrollment.ts  # 강의 신청 서버 액션
│   ├── layout.tsx         # 루트 레이아웃
│   └── page.tsx           # 메인 페이지
├── components/            # React 컴포넌트
│   ├── ui/               # shadcn-ui 컴포넌트
│   └── ...               # 커스텀 컴포넌트
├── hooks/                # React 훅
│   └── use-courses.ts    # 강의 관련 훅
├── lib/                  # 유틸리티 및 설정
│   ├── api/              # API 클라이언트
│   └── react-query/      # React Query 설정
├── services/             # 비즈니스 로직
│   └── course.service.ts # 강의 서비스
├── stores/               # Zustand 스토어
│   └── course.store.ts   # 강의 스토어
├── types/                # TypeScript 타입
│   └── course.ts         # 강의 타입
└── docs/                 # 문서
    ├── README.md         # 문서 목록
    └── PROJECT_EXTENSION.md # 프로젝트 확장 문서
```

## 🔧 주요 기능

### 강의 목록

- 검색 기능
- 카테고리 필터링
- 로딩 상태 표시
- 에러 처리
- 애니메이션

### 강의 상세

- 강의 정보 표시
- 강의 신청 (Notion API 연동)
- 위시리스트 기능
- 공유하기 기능
- 애니메이션

## 📖 추가 문서

더 자세한 내용은 [PROJECT_EXTENSION.md](./PROJECT_EXTENSION.md)를 참조하세요.

---

**작성일**: 2025-11-10
**버전**: 1.0.0


