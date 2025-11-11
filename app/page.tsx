"use client";

// ============================================
// Imports
// ============================================
import { useState } from "react";
import { motion } from "framer-motion";
import Header from "@/components/header";
import SearchBar from "@/components/search-bar";
import CategoryFilter from "@/components/category-filter";
import CourseGrid from "@/components/course-grid";
import { useCourses } from "@/hooks/use-courses";
import { CourseFilters } from "@/types/course";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  // ============================================
  // State 관리
  // ============================================
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<CourseFilters["category"]>("all");

  // ============================================
  // 필터 설정
  // ============================================
  const filters: CourseFilters = {
    searchQuery: searchQuery || undefined,
    category: selectedCategory === "all" ? undefined : selectedCategory,
  };

  // ============================================
  // 데이터 페칭
  // ============================================
  const { data: courses = [], isLoading, error } = useCourses(filters);

  return (
    <div className="min-h-screen bg-background">
      {/* ============================================
          레이아웃 및 헤더
          ============================================ */}
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* ============================================
            메인 타이틀 섹션
            ============================================ */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-foreground mb-2">
            당신의 맞춤 강의를 찾아보세요
          </h1>
          <p className="text-muted-foreground">
            전문가들이 만든 다양한 프로그래밍 강의
          </p>
        </motion.div>

        {/* ============================================
            검색바 섹션
            ============================================ */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-6"
        >
          <SearchBar
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
        </motion.div>

        {/* ============================================
            카테고리 필터 섹션
            ============================================ */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-8"
        >
          <CategoryFilter
            selectedCategory={selectedCategory || "all"}
            setSelectedCategory={setSelectedCategory}
          />
        </motion.div>

        {/* ============================================
            강의 목록 표시 섹션
            (로딩 / 에러 / 결과)
            ============================================ */}
        {isLoading ? (
          // 로딩 상태: 스켈레톤 UI 표시
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="bg-card rounded-lg overflow-hidden border border-border"
              >
                <Skeleton className="h-40 w-full" />
                <div className="p-4 space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          // 에러 상태: 에러 메시지 표시
          <div className="text-center py-12">
            <p className="text-destructive text-lg">
              강의를 불러오는 중 오류가 발생했습니다.
            </p>
          </div>
        ) : courses.length > 0 ? (
          // 성공 상태: 강의 목록 표시
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <CourseGrid courses={courses} />
          </motion.div>
        ) : (
          // 빈 결과 상태: 검색 결과 없음 메시지 표시
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              검색 결과가 없습니다.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
