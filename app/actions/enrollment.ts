"use server";

import { supabaseAdmin } from "@/lib/supabase/client";

/**
 * Supabase 데이터베이스에 강의 신청 정보를 저장하는 서버 액션
 *
 * @param data - 강의 신청 데이터 (이름, 이메일, 강의 ID)
 * @returns 성공 여부와 결과 데이터 또는 에러 메시지
 */
export async function submitEnrollment(data: {
  name: string;
  email: string;
  courseId: number;
}) {
  console.log("[강의 신청] 신청 요청 시작:", {
    name: data.name,
    email: data.email,
    courseId: data.courseId,
    timestamp: new Date().toISOString(),
  });

  try {
    // 입력 데이터 유효성 검사
    if (!data.name || !data.email || !data.courseId) {
      console.error("[강의 신청] 필수 데이터 누락:", {
        hasName: !!data.name,
        hasEmail: !!data.email,
        hasCourseId: !!data.courseId,
      });
      return {
        success: false,
        error: "필수 정보가 누락되었습니다. 이름, 이메일, 강의 ID를 확인해주세요.",
      };
    }

    // 이메일 형식 검증
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      console.error("[강의 신청] 잘못된 이메일 형식:", data.email);
      return {
        success: false,
        error: "올바른 이메일 주소를 입력해주세요.",
      };
    }

    // Supabase에 데이터 삽입
    console.log("[강의 신청] Supabase 데이터 삽입 시도...");
    const { data: enrollmentData, error } = await supabaseAdmin
      .from("enrollments")
      .insert({
        name: data.name,
        email: data.email,
        course_id: data.courseId,
        created_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (error) {
      console.error("[강의 신청] Supabase 에러:", {
        code: error.code,
        message: error.message,
        details: error.details,
        hint: error.hint,
      });

      // 중복 신청 체크 (이메일 + 강의 ID 조합)
      if (error.code === "23505") {
        return {
          success: false,
          error: "이미 신청하신 강의입니다.",
        };
      }

      return {
        success: false,
        error: error.message || "데이터 저장에 실패했습니다.",
      };
    }

    console.log("[강의 신청] 신청 성공:", {
      enrollmentId: enrollmentData?.id,
      name: data.name,
      email: data.email,
      courseId: data.courseId,
      timestamp: new Date().toISOString(),
    });

    return {
      success: true,
      data: enrollmentData,
    };
  } catch (error) {
    console.error("[강의 신청] 예상치 못한 오류:", {
      error: error instanceof Error ? error.message : String(error),
      stack: error instanceof Error ? error.stack : undefined,
      timestamp: new Date().toISOString(),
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
