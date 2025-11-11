"use server";

import { createServerClient } from "@/lib/supabase/client";
import type { EnrollmentRequest, EnrollmentResponse } from "@/types/enrollment";

/**
 * Supabase 데이터베이스에 강의 신청 정보를 저장하는 서버 액션
 * 
 * @param data - 신청자 정보 (이름, 이메일, 강의 ID)
 * @returns 성공 여부와 데이터 또는 에러 메시지
 */
export async function submitEnrollment(
  data: { name: string; email: string; courseId?: number }
): Promise<EnrollmentResponse> {
  // 요청 데이터 로깅 (핵심 기능)
  console.log("📝 강의 신청 요청 수신:", {
    name: data.name,
    email: data.email,
    courseId: data.courseId,
    timestamp: new Date().toISOString(),
  });

  try {
    // Supabase 클라이언트 생성
    const supabase = createServerClient();
    
    console.log("🔗 Supabase 클라이언트 생성 완료");

    // enrollments 테이블에 데이터 삽입
    const { data: enrollment, error } = await supabase
      .from("enrollments")
      .insert([
        {
          name: data.name,
          email: data.email,
          course_id: data.courseId || null,
        },
      ])
      .select()
      .single();

    // 에러 처리
    if (error) {
      console.error("❌ Supabase 에러:", {
        code: error.code,
        message: error.message,
        details: error.details,
        hint: error.hint,
      });

      return {
        success: false,
        error: `데이터 저장 실패: ${error.message}`,
      };
    }

    // 성공 로깅 (핵심 기능)
    console.log("✅ 강의 신청 완료:", {
      enrollmentId: enrollment.id,
      name: enrollment.name,
      email: enrollment.email,
      courseId: enrollment.course_id,
      createdAt: enrollment.created_at,
    });

    return {
      success: true,
      data: enrollment,
    };
  } catch (error) {
    // 예외 처리 및 로깅
    console.error("💥 강의 신청 처리 중 예외 발생:", {
      error: error,
      errorMessage: error instanceof Error ? error.message : "알 수 없는 오류",
      stack: error instanceof Error ? error.stack : undefined,
    });

    return {
      success: false,
      error:
        error instanceof Error
          ? `오류: ${error.message}`
          : "알 수 없는 오류가 발생했습니다.",
    };
  }
}

/**
 * 특정 이메일로 신청 내역 조회
 * 
 * @param email - 조회할 이메일 주소
 * @returns 신청 내역 배열
 */
export async function getEnrollmentsByEmail(email: string) {
  console.log("🔍 신청 내역 조회:", { email });

  try {
    const supabase = createServerClient();

    const { data, error } = await supabase
      .from("enrollments")
      .select("*")
      .eq("email", email)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("❌ 조회 실패:", error);
      return { success: false, error: error.message };
    }

    console.log("✅ 조회 완료:", { count: data?.length || 0 });

    return { success: true, data };
  } catch (error) {
    console.error("💥 조회 중 예외 발생:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "알 수 없는 오류",
    };
  }
}
