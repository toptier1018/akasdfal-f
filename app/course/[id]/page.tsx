// ========================================
// 클라이언트 컴포넌트 선언
// ========================================
"use client";

// ========================================
// Imports - React 및 Next.js
// ========================================
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";

// ========================================
// Imports - 아이콘 (Lucide React)
// ========================================
import {
  ChevronLeft,
  Star,
  Users,
  Clock,
  Award,
  Heart,
  Share2,
  ShoppingCart,
} from "lucide-react";

// ========================================
// Imports - 컴포넌트
// ========================================
import Header from "@/components/header";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Skeleton } from "@/components/ui/skeleton";

// ========================================
// Imports - 폼 관리 및 유효성 검사
// ========================================
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

// ========================================
// Imports - 액션 및 훅
// ========================================
import { submitEnrollment } from "@/app/actions/enrollment";
import { useToast } from "@/hooks/use-toast";
import { useCourse } from "@/hooks/use-courses";
import { useChannelVideos } from "@/hooks/use-youtube-videos";
import { YouTubeVideo } from "@/types/youtube";

// ========================================
// 폼 스키마 정의 (Zod)
// ========================================
const enrollmentFormSchema = z.object({
  name: z.string().min(2, "이름은 최소 2자 이상이어야 합니다."),
  email: z.string().email("올바른 이메일 주소를 입력해주세요."),
});

type EnrollmentFormValues = z.infer<typeof enrollmentFormSchema>;

// ========================================
// 강의 상세 페이지 컴포넌트
// ========================================
export default function CoursePage() {
  // ========================================
  // 라우터 및 URL 파라미터 처리
  // ========================================
  const router = useRouter();
  const params = useParams();
  const courseIdParam = params?.id as string | undefined;
  const courseId = courseIdParam ? Number.parseInt(courseIdParam, 10) : null;

  // ========================================
  // 데이터 페칭 (React Query)
  // ========================================
  const { data: course, isLoading, error } = useCourse(courseId ?? 0);
  const { data: youtubeVideos = [], isLoading: isLoadingVideos } =
    useChannelVideos(10);

  // ========================================
  // 로컬 State 관리
  // ========================================
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isEnrollmentModalOpen, setIsEnrollmentModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<YouTubeVideo | null>(null);
  const { toast } = useToast();

  // 첫 번째 영상을 기본으로 선택
  useEffect(() => {
    if (youtubeVideos.length > 0 && !selectedVideo) {
      setSelectedVideo(youtubeVideos[0]);
    }
  }, [youtubeVideos, selectedVideo]);

  // ========================================
  // React Hook Form 설정
  // ========================================
  const form = useForm<EnrollmentFormValues>({
    resolver: zodResolver(enrollmentFormSchema),
    defaultValues: {
      name: "",
      email: "",
    },
  });

  // ========================================
  // 폼 제출 핸들러
  // ========================================
  const onSubmit = async (data: EnrollmentFormValues) => {
    setIsSubmitting(true);

    try {
      console.log("[강의 신청 폼] 제출 시작:", { name: data.name, email: data.email, courseId });
      const result = await submitEnrollment({
        name: data.name,
        email: data.email,
        courseId: courseId || undefined,
      });

      if (result.success) {
        toast({
          title: "강의 신청 완료",
          description: "강의 신청이 성공적으로 완료되었습니다.",
        });
        setIsEnrollmentModalOpen(false);
        form.reset();
      } else {
        toast({
          title: "신청 실패",
          description: result.error || "강의 신청 중 오류가 발생했습니다.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "신청 실패",
        description: "알 수 없는 오류가 발생했습니다. 다시 시도해주세요.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // ========================================
  // 에러 처리 - 유효하지 않은 courseId
  // ========================================
  if (!courseId || isNaN(courseId)) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="max-w-7xl mx-auto px-4 py-8">
          <div className="text-center py-12">
            <p className="text-destructive text-lg mb-4">
              잘못된 강의 ID입니다.
            </p>
            <Button onClick={() => router.push("/")}>홈으로 돌아가기</Button>
          </div>
        </main>
      </div>
    );
  }

  // ========================================
  // 로딩 상태 UI
  // ========================================
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="max-w-7xl mx-auto px-4 py-8">
          <Skeleton className="h-10 w-32 mb-6" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Skeleton className="aspect-video w-full rounded-lg" />
            </div>
            <div className="space-y-4">
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-10 w-full" />
            </div>
          </div>
        </main>
      </div>
    );
  }

  // ========================================
  // 에러 상태 UI
  // ========================================
  if (error || !course) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="max-w-7xl mx-auto px-4 py-8">
          <div className="text-center py-12">
            <p className="text-destructive text-lg mb-4">
              강의를 불러오는 중 오류가 발생했습니다.
            </p>
            <p className="text-muted-foreground text-sm mb-4">
              {error?.message || "강의를 찾을 수 없습니다."}
            </p>
            <Button onClick={() => router.push("/")}>홈으로 돌아가기</Button>
          </div>
        </main>
      </div>
    );
  }

  // ========================================
  // 할인율 계산
  // ========================================
  const discount = Math.round(
    ((course.originalPrice - course.price) / course.originalPrice) * 100
  );

  // ========================================
  // 메인 렌더링
  // ========================================
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* ========================================
            Hero Section - 강의 이미지 및 기본 정보
            ======================================== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-primary/5 border-b border-border"
        >
          <div className="max-w-7xl mx-auto px-4 py-8">
            <Link
              href="/"
              className="flex items-center gap-2 text-primary hover:text-primary/80 mb-6"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="text-sm">돌아가기</span>
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* 강의 동영상 플레이어 */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="lg:col-span-2 space-y-4"
              >
                {/* 메인 유튜브 플레이어 */}
                <div className="relative overflow-hidden rounded-lg bg-muted aspect-video">
                  {selectedVideo ? (
                    <iframe
                      src={`https://www.youtube.com/embed/${selectedVideo.videoId}?autoplay=0&rel=0`}
                      title={selectedVideo.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                    />
                  ) : isLoadingVideos ? (
                    <Skeleton className="w-full h-full" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-muted">
                      <p className="text-muted-foreground">
                        영상을 불러올 수 없습니다.
                      </p>
                    </div>
                  )}
                </div>

                {/* 영상 목록 (있는 경우) */}
                {youtubeVideos.length > 1 && (
                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold text-foreground">
                      강의 영상 목록
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                      {youtubeVideos.map((video) => (
                        <button
                          key={video.id}
                          onClick={() => setSelectedVideo(video)}
                          className={`relative overflow-hidden rounded-lg aspect-video transition-all ${
                            selectedVideo?.id === video.id
                              ? "ring-2 ring-primary ring-offset-2"
                              : "hover:opacity-80"
                          }`}
                        >
                          <img
                            src={video.thumbnail.medium}
                            alt={video.title}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-black/0 hover:bg-black/20 transition-colors flex items-center justify-center">
                            {selectedVideo?.id === video.id && (
                              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                                <span className="text-white text-xs">✓</span>
                              </div>
                            )}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>

              {/* 강의 정보 카드 (가격, 평점, 신청 버튼) */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-card border border-border rounded-lg p-6 sticky top-20 h-fit"
              >
                <div className="mb-6">
                  {/* 강의 제목 */}
                  <h1 className="text-2xl font-bold text-foreground mb-4">
                    {course.title}
                  </h1>

                  {/* 평점 및 리뷰 수 */}
                  <div className="flex items-center gap-2 mb-4">
                    <Star className="w-4 h-4 fill-accent text-accent" />
                    <span className="font-semibold text-foreground">
                      {course.rating}
                    </span>
                    <span className="text-muted-foreground">
                      ({course.reviews.toLocaleString()}개)
                    </span>
                  </div>

                  {/* 가격 정보 */}
                  <div className="text-3xl font-bold text-foreground mb-2">
                    ₩{course.price.toLocaleString()}
                  </div>
                  {discount > 0 && (
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-sm text-accent font-semibold">
                        {discount}% 할인
                      </span>
                      <span className="text-sm text-muted-foreground line-through">
                        ₩{course.originalPrice.toLocaleString()}
                      </span>
                    </div>
                  )}
                </div>

                {/* 강의 신청 버튼 */}
                <Button
                  onClick={() => setIsEnrollmentModalOpen(true)}
                  className="w-full bg-accent text-accent-foreground font-semibold py-3 rounded-lg mb-3 hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                >
                  <ShoppingCart className="w-5 h-5" />
                  강의 신청하기
                </Button>

                {/* 위시리스트 버튼 */}
                <Button
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  variant="outline"
                  className={`w-full py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 ${
                    isWishlisted ? "bg-primary/10 text-primary" : ""
                  }`}
                >
                  <Heart
                    className={`w-5 h-5 ${isWishlisted ? "fill-current" : ""}`}
                  />
                  위시리스트
                </Button>

                {/* 공유하기 버튼 */}
                <Button
                  variant="ghost"
                  className="w-full mt-3 text-primary hover:text-primary/80 font-semibold py-2 flex items-center justify-center gap-2"
                >
                  <Share2 className="w-5 h-5" />
                  공유하기
                </Button>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* ========================================
            Course Details Section - 강의 상세 정보
            ======================================== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="max-w-7xl mx-auto px-4 py-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* 메인 콘텐츠 영역 */}
            <div className="lg:col-span-2">
              {/* 강사 소개 섹션 */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="mb-12"
              >
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  강사 소개
                </h2>
                <div className="flex items-center gap-4 bg-card border border-border p-6 rounded-lg">
                  <img
                    src={course.instructorImage || "/placeholder.svg"}
                    alt={course.instructor}
                    className="w-16 h-16 rounded-full"
                  />
                  <div>
                    <h3 className="font-semibold text-foreground text-lg">
                      {course.instructor}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {course.category === "frontend" && "프론트엔드 전문가"}
                      {course.category === "backend" && "백엔드 전문가"}
                      {course.category === "fullstack" && "풀스택 개발자"}
                      {course.category === "mobile" && "모바일 개발자"}
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* 강의 소개 섹션 */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="mb-12"
              >
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  강의 소개
                </h2>
                <p className="text-foreground leading-relaxed mb-6">
                  {course.description}
                </p>
              </motion.div>

              {/* 강의 특징 섹션 */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="mb-12"
              >
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  강의 특징
                </h2>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {course.highlights.map((highlight: string, idx: number) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: 0.7 + idx * 0.1 }}
                      className="flex items-start gap-3 bg-card border border-border p-4 rounded-lg"
                    >
                      <Award className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-foreground">{highlight}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              {/* 선수 요건 섹션 */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
              >
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  선수 요건
                </h2>
                <ul className="space-y-2">
                  {course.requirements.map((req: string, idx: number) => (
                    <li
                      key={idx}
                      className="text-foreground flex items-center gap-2"
                    >
                      <span className="w-2 h-2 bg-primary rounded-full"></span>
                      {req}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>

            {/* 사이드바 영역 */}
            <div className="space-y-6">
              {/* 강의 정보 카드 (시간, 수강생, 수준) */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-semibold text-foreground mb-4">
                  강의 정보
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">강의 시간</p>
                      <p className="font-semibold text-foreground">
                        {course.duration}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">수강생</p>
                      <p className="font-semibold text-foreground">
                        {course.students.toLocaleString()}명
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Award className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">수준</p>
                      <p className="font-semibold text-foreground">
                        {course.level}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* 커리큘럼 정보 카드 */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-semibold text-foreground mb-4">커리큘럼</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-foreground">섹션</span>
                    <span className="font-semibold text-foreground">
                      {course.sections}개
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-foreground">강의</span>
                    <span className="font-semibold text-foreground">
                      {course.lessons}개
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </main>

      {/* ========================================
          강의 신청 모달 (Dialog)
          ======================================== */}
      <Dialog
        open={isEnrollmentModalOpen}
        onOpenChange={setIsEnrollmentModalOpen}
      >
        <DialogContent>
          {/* 모달 헤더 */}
          <DialogHeader>
            <DialogTitle>강의 신청</DialogTitle>
            <DialogDescription>
              강의 신청을 위해 이름과 이메일을 입력해주세요.
            </DialogDescription>
          </DialogHeader>

          {/* 신청 폼 */}
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              {/* 이름 입력 필드 */}
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>이름</FormLabel>
                    <FormControl>
                      <Input placeholder="이름을 입력하세요" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* 이메일 입력 필드 */}
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>이메일</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="이메일을 입력하세요"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* 폼 액션 버튼 */}
              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setIsEnrollmentModalOpen(false);
                    form.reset();
                  }}
                  disabled={isSubmitting}
                >
                  취소
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "처리 중..." : "신청하기"}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
