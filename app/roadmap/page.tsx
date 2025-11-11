"use client";

import { Roadmap } from "@/types/roadmap";
import RoadmapCard from "@/components/roadmap-card";

// 임시 로드맵 데이터 (Figma 디자인 기반)
const roadmaps: Roadmap[] = [
  {
    id: "react-master",
    title: "React 완벽 마스터 가이드",
    description:
      "React의 기본 개념부터 고급 주제까지, 실전 프로젝트를 통해 완벽하게 마스터하는 로드맵",
    image: "/roadmaps/react-roadmap.png",
    category: "frontend",
  },
  {
    id: "nextjs-fullstack",
    title: "Next.js 12으로 풀스택 개발 마스터",
    description:
      "Next.js 12를 활용하여 풀스택 웹 애플리케이션을 개발하는 방법을 단계별로 학습하는 로드맵",
    image: "/roadmaps/nextjs-roadmap.png",
    category: "fullstack",
  },
  {
    id: "nodejs-backend",
    title: "Node.js 백엔드 완전정복",
    description:
      "Node.js를 이용하여 안정적이고 확장 가능한 백엔드 시스템을 구축하는 방법을 배우는 로드맵",
    image: "/roadmaps/nodejs-roadmap.png",
    category: "backend",
  },
  {
    id: "typescript-advanced",
    title: "TypeScript 고급 타입 시스템",
    description:
      "TypeScript의 고급 타입 시스템을 깊이 있게 이해하고 활용하는 방법을 익히는 로드맵",
    image: "/roadmaps/typescript-roadmap.png",
    category: "frontend",
  },
];

export default function RoadmapPage() {
  return (
    <div className="min-h-screen bg-[#F7FAFC]">
      <main className="max-w-7xl mx-auto px-4 md:px-40 py-5">
        {/* Header Section - Figma 디자인 기반 */}
        <div className="mb-3 p-4">
          <div className="flex flex-col gap-3">
            <h1 className="text-[32px] font-bold text-slate-900 leading-tight">
              로드맵
            </h1>
            <p className="text-sm text-[#4F7396] leading-relaxed">
              ClassCentral의 로드맵은 학습 목표를 달성하기 위한 단계별 학습
              경로를 제공합니다. 각 로드맵은 특정 기술 또는 분야에 대한 체계적인
              학습 계획을 제시하며, 학습자는 로드맵을 따라가며 필요한 지식과
              기술을 효과적으로 습득할 수 있습니다.
            </p>
          </div>
        </div>

        {/* Roadmap Cards - Figma 디자인 기반 */}
        <div className="flex flex-col gap-4 p-4">
          {roadmaps.map((roadmap) => (
            <RoadmapCard key={roadmap.id} roadmap={roadmap} />
          ))}
        </div>
      </main>
    </div>
  );
}
