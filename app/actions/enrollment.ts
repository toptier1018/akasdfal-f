"use server";

/**
 * Supabase 데이터베이스에 강의 신청 정보를 저장하는 서버 액션
 */
import { createServerClient } from "@/lib/supabase/server";
import type { Enrollment } from "@/lib/supabase/types";

export async function submitEnrollment(
  data: { name: string; email: string; courseId?: number }
) {
  try {
    console.log("[강의 신청] 신청 데이터 수신:", { name: data.name, email: data.email, courseId: data.courseId });

    // 입력 데이터 유효성 검사
    if (!data.name || data.name.trim().length < 2) {
      console.error("[강의 신청] 이름 유효성 검사 실패:", data.name);
      return {
        success: false,
        error: "이름은 최소 2자 이상이어야 합니다.",
      };
    }

    if (!data.email || !data.email.includes("@")) {
      console.error("[강의 신청] 이메일 유효성 검사 실패:", data.email);
      return {
        success: false,
        error: "올바른 이메일 주소를 입력해주세요.",
      };
    }

    // Supabase 클라이언트 생성
    const supabase = createServerClient();

    // 데이터베이스에 삽입할 데이터 준비
    const enrollmentData: Enrollment = {
      name: data.name.trim(),
      email: data.email.trim().toLowerCase(),
      course_id: data.courseId || null,
    };

    console.log("[강의 신청] Supabase에 데이터 삽입 시도:", enrollmentData);

    // Supabase에 데이터 삽입
    const { data: result, error } = await supabase
      .from("enrollments")
      .insert([enrollmentData])
      .select()
      .single();

    if (error) {
      console.error("[강의 신청] Supabase 삽입 오류:", {
        code: error.code,
        message: error.message,
        details: error.details,
        hint: error.hint,
      });

      // 중복 이메일 오류 처리
      if (error.code === "23505") {
        return {
          success: false,
          error: "이미 신청된 이메일입니다.",
        };
      }

      return {
        success: false,
        error: error.message || "데이터 저장에 실패했습니다.",
      };
    }

    console.log("[강의 신청] 신청 성공:", result);

    return {
      success: true,
      data: result,
    };
  } catch (error) {
    console.error("[강의 신청] 예외 발생:", error);
    return {
      success: false,
      error:
        error instanceof Error
          ? `오류: ${error.message}`
          : "알 수 없는 오류가 발생했습니다.",
    };
  }
}
