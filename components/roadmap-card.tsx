"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Roadmap } from "@/types/roadmap";

interface RoadmapCardProps {
  roadmap: Roadmap;
}

export default function RoadmapCard({ roadmap }: RoadmapCardProps) {
  return (
    <div className="flex flex-col md:flex-row justify-between gap-4 p-4 bg-white rounded-lg">
      {/* Content Section - Figma 디자인: width 608px */}
      <div className="flex flex-col gap-4 flex-1 min-w-0 max-w-[608px]">
        <div className="flex flex-col gap-1">
          <h3 className="text-base font-bold text-slate-900 leading-tight">
            {roadmap.title}
          </h3>
          <p className="text-sm text-[#4F7396] leading-relaxed">
            {roadmap.description}
          </p>
        </div>
        <Button
          asChild
          className="w-fit bg-[#E8EDF2] hover:bg-[#E8EDF2]/80 text-slate-900 h-8 px-4 text-sm font-medium rounded-lg"
        >
          <Link href={`/roadmap/${roadmap.id}`}>수강하기</Link>
        </Button>
      </div>

      {/* Image Section - Figma 디자인: 171x171px */}
      <div className="relative w-full md:w-[171px] h-[171px] rounded-lg overflow-hidden flex-shrink-0 bg-slate-200">
        <Image
          src={roadmap.image}
          alt={roadmap.title}
          fill
          className="object-cover"
          onError={(e) => {
            // 이미지 로드 실패 시 placeholder 사용
            const target = e.target as HTMLImageElement;
            target.src = "/placeholder.svg";
          }}
        />
      </div>
    </div>
  );
}
