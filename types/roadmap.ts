/**
 * 로드맵 관련 타입 정의
 */

export interface Roadmap {
  id: string;
  title: string;
  description: string;
  image: string;
  category: "frontend" | "backend" | "fullstack" | "mobile" | "all";
}
