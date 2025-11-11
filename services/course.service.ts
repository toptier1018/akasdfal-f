/**
 * 강의 관련 서비스
 * 실제 API 호출 로직 (현재는 모킹 데이터)
 */

import { Course, CourseFilters } from "@/types/course";

// 모킹 데이터 (실제로는 API에서 가져옴)
const mockCourses: Course[] = [
  {
    id: 1,
    title: "React 완벽 마스터 가이드",
    instructor: "김개발",
    instructorImage: "/instructor-avatar.png",
    price: 49000,
    originalPrice: 100000,
    rating: 4.8,
    reviews: 2543,
    students: 18500,
    image: "/react-course-banner.jpg",
    category: "frontend",
    level: "중급",
    duration: "35.5시간",
    sections: 12,
    lessons: 156,
    description:
      "React의 기초부터 고급까지 모든 것을 배워보세요. 실제 프로젝트를 통해 React의 핵심 개념을 이해하고 마스터할 수 있습니다.",
    highlights: [
      "React Hooks 완벽 이해",
      "Context API와 Redux 패턴",
      "성능 최적화 기법",
      "TypeScript와 함께 작성하기",
      "실전 프로젝트 4개",
    ],
    requirements: [
      "JavaScript 기본 이해",
      "HTML, CSS 기본 지식",
      "Node.js 설치",
    ],
  },
  {
    id: 2,
    title: "Next.js 13으로 풀스택 개발 마스터",
    instructor: "이풀스택",
    instructorImage: "/instructor-avatar.png",
    price: 59000,
    originalPrice: 120000,
    rating: 4.9,
    reviews: 1852,
    students: 14200,
    image: "/next-js-fullstack-course.jpg",
    category: "fullstack",
    level: "고급",
    duration: "42.5시간",
    sections: 15,
    lessons: 189,
    description:
      "Next.js 13의 최신 기능을 활용하여 풀스택 웹 애플리케이션을 만들어보세요. SSR, SSG, ISR 등 고급 기법을 학습합니다.",
    highlights: [
      "App Router 완벽 이해",
      "Server Components와 Client Components",
      "API Routes 개발",
      "데이터베이스 연동",
      "배포 및 성능 최적화",
    ],
    requirements: ["React 기본 이해", "JavaScript ES6+", "REST API 개념"],
  },
  {
    id: 3,
    title: "Node.js 백엔드 완전정복",
    instructor: "박서버",
    instructorImage: "/instructor-avatar.png",
    price: 54000,
    originalPrice: 110000,
    rating: 4.7,
    reviews: 1923,
    students: 15600,
    image: "/node-js-backend-course.jpg",
    category: "backend",
    level: "중급",
    duration: "38.5시간",
    sections: 13,
    lessons: 167,
    description:
      "Node.js를 이용한 백엔드 개발의 모든 것을 배워보세요. Express, MongoDB와 함께 실전 프로젝트를 진행합니다.",
    highlights: [
      "Express.js 프레임워크",
      "MongoDB 데이터베이스",
      "REST API 설계",
      "인증 및 보안",
      "성능 최적화",
    ],
    requirements: ["JavaScript 기본 이해", "HTTP 개념", "데이터베이스 기초"],
  },
  {
    id: 4,
    title: "TypeScript 고급 타입 시스템",
    instructor: "최타입",
    instructorImage: "/instructor-avatar.png",
    price: 39000,
    originalPrice: 80000,
    rating: 4.6,
    reviews: 892,
    students: 8400,
    image: "/typescript-advanced-types.jpg",
    category: "frontend",
    level: "고급",
    duration: "28.5시간",
    sections: 10,
    lessons: 142,
    description:
      "TypeScript의 고급 타입 시스템을 완벽하게 마스터하세요. 제네릭, 유니언, 인터섹션 등 복잡한 타입 관계를 이해합니다.",
    highlights: [
      "제네릭 심화",
      "유니언과 인터섹션",
      "조건부 타입",
      "맵드 타입",
      "유틸리티 타입",
    ],
    requirements: [
      "JavaScript 기본 이해",
      "TypeScript 기초",
      "함수형 프로그래밍 개념",
    ],
  },
  {
    id: 5,
    title: "데이터베이스 설계 및 최적화",
    instructor: "문디비",
    instructorImage: "/instructor-avatar.png",
    price: 64000,
    originalPrice: 130000,
    rating: 4.8,
    reviews: 1567,
    students: 11200,
    image: "/database-design-optimization.jpg",
    category: "backend",
    level: "고급",
    duration: "44.5시간",
    sections: 14,
    lessons: 175,
    description:
      "데이터베이스 설계부터 최적화까지 전체 프로세스를 배워보세요. SQL과 NoSQL 데이터베이스를 효율적으로 다룹니다.",
    highlights: [
      "정규화와 역정규화",
      "인덱스 최적화",
      "쿼리 성능 튜닝",
      "트랜잭션 관리",
      "대용량 데이터 처리",
    ],
    requirements: [
      "SQL 기본 문법",
      "데이터베이스 개념",
      "서버 프로그래밍 기초",
    ],
  },
  {
    id: 6,
    title: "Vue.js 3 실전 프로젝트",
    instructor: "손뷰",
    instructorImage: "/instructor-avatar.png",
    price: 44000,
    originalPrice: 90000,
    rating: 4.5,
    reviews: 673,
    students: 6800,
    image: "/vue-js-3-project-course.jpg",
    category: "frontend",
    level: "중급",
    duration: "32.5시간",
    sections: 11,
    lessons: 153,
    description:
      "Vue.js 3의 최신 기능을 활용하여 실제 프로젝트를 만들어보세요. Composition API를 중심으로 현대적인 개발 방식을 학습합니다.",
    highlights: [
      "Composition API",
      "반응성 시스템",
      "컴포넌트 고급 기법",
      "상태 관리",
      "라우팅",
    ],
    requirements: ["JavaScript 기본 이해", "HTML, CSS 기본 지식", "SPA 개념"],
  },
  {
    id: 7,
    title: "GraphQL 실무 적용 가이드",
    instructor: "정쿼리",
    instructorImage: "/instructor-avatar.png",
    price: 49000,
    originalPrice: 100000,
    rating: 4.7,
    reviews: 1204,
    students: 9700,
    image: "/graphql-practical-guide.jpg",
    category: "backend",
    level: "중급",
    duration: "36.5시간",
    sections: 12,
    lessons: 161,
    description:
      "GraphQL의 기초부터 실무 적용까지 배워보세요. Apollo Server를 이용한 실제 프로젝트 개발 경험을 얻습니다.",
    highlights: [
      "GraphQL 기초",
      "스키마 설계",
      "쿼리와 뮤테이션",
      "구독",
      "성능 최적화",
    ],
    requirements: ["REST API 이해", "Node.js 기본", "데이터베이스 기초"],
  },
  {
    id: 8,
    title: "React Native로 모바일앱 개발",
    instructor: "이모바일",
    instructorImage: "/instructor-avatar.png",
    price: 59000,
    originalPrice: 120000,
    rating: 4.6,
    reviews: 1456,
    students: 10300,
    image: "/react-native-mobile-app.jpg",
    category: "mobile",
    level: "중급",
    duration: "40.5시간",
    sections: 13,
    lessons: 172,
    description:
      "React Native를 이용하여 iOS와 Android 앱을 동시에 개발해보세요. 실제 앱 배포까지 경험합니다.",
    highlights: [
      "React Native 기초",
      "네이티브 모듈",
      "네비게이션",
      "성능 최적화",
      "앱 배포",
    ],
    requirements: ["React 이해", "JavaScript ES6+", "모바일 개발 개념"],
  },
];

/**
 * 모든 강의 조회
 */
export async function getAllCourses(
  filters?: CourseFilters
): Promise<Course[]> {
  // 실제로는 API 호출
  // const response = await apiClient.get('/courses', { params: filters });
  // return response.data;

  // 현재는 모킹 데이터 반환
  let courses = [...mockCourses];

  if (filters) {
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      courses = courses.filter(
        (course) =>
          course.title.toLowerCase().includes(query) ||
          course.instructor.toLowerCase().includes(query)
      );
    }

    if (filters.category && filters.category !== "all") {
      courses = courses.filter(
        (course) => course.category === filters.category
      );
    }

    if (filters.level) {
      courses = courses.filter((course) => course.level === filters.level);
    }

    if (filters.minPrice !== undefined) {
      courses = courses.filter((course) => course.price >= filters.minPrice!);
    }

    if (filters.maxPrice !== undefined) {
      courses = courses.filter((course) => course.price <= filters.maxPrice!);
    }
  }

  return Promise.resolve(courses);
}

/**
 * 강의 ID로 조회
 */
export async function getCourseById(id: number): Promise<Course | null> {
  // 실제로는 API 호출
  // const response = await apiClient.get(`/courses/${id}`);
  // return response.data;

  // 현재는 모킹 데이터 반환
  const course = mockCourses.find((c) => c.id === id);
  return Promise.resolve(course || null);
}

/**
 * 인기 강의 조회
 */
export async function getPopularCourses(limit: number = 4): Promise<Course[]> {
  // 실제로는 API 호출
  // const response = await apiClient.get('/courses/popular', { params: { limit } });
  // return response.data;

  // 현재는 모킹 데이터 반환 (평점과 수강생 수 기준)
  const courses = [...mockCourses]
    .sort((a, b) => {
      const scoreA = a.rating * a.students;
      const scoreB = b.rating * b.students;
      return scoreB - scoreA;
    })
    .slice(0, limit);

  return Promise.resolve(courses);
}


