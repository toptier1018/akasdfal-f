"use server";

import { createServerClient } from "@/lib/supabase/server";
import type { EnrollmentFormData, EnrollmentResponse } from "@/types/enrollment";

/**
 * Supabase 데이터베이스에 강의 신청 정보를 저장하는 서버 액션
 *
 * 이 함수는 강의 신청 폼에서 받은 이름과 이메일을 Supabase의 enrollments 테이블에 저장합니다.
 * 
 * @param data - 신청자 이름과 이메일
 * @returns 성공 여부와 데이터 또는 에러 메시지
 */
export async function submitEnrollment(data: EnrollmentFormData): Promise<EnrollmentResponse> {
  console.log("[신청 시작] 강의 신청 데이터:", { name: data.name, email: data.email });

  try {
    // 입력 데이터 유효성 검사
    if (!data.name || !data.email) {
      console.error("[신청 실패] 필수 데이터 누락:", data);
      return {
        success: false,
        error: "이름과 이메일을 모두 입력해주세요.",
      };
    }

    // 이메일 형식 간단 검증
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      console.error("[신청 실패] 잘못된 이메일 형식:", data.email);
      return {
        success: false,
        error: "올바른 이메일 형식을 입력해주세요.",
      };
    }

    // Supabase 클라이언트 생성
    console.log("[Supabase] 서버 클라이언트 초기화 중...");
    const supabase = createServerClient();

    // enrollments 테이블에 데이터 삽입
    console.log("[Supabase] enrollments 테이블에 데이터 삽입 중...");
    const { data: enrollment, error } = await supabase
      .from("enrollments")
      .insert({
        name: data.name,
        email: data.email,
      })
      .select()
      .single();

    // 에러 처리
    if (error) {
      console.error("[Supabase 에러] 데이터 삽입 실패:", {
        message: error.message,
        details: error.details,
        hint: error.hint,
        code: error.code,
      });

      return {
        success: false,
        error: `데이터 저장에 실패했습니다: ${error.message}`,
      };
    }

    // 성공
    console.log("[신청 성공] 강의 신청 완료:", {
      id: enrollment.id,
      name: enrollment.name,
      email: enrollment.email,
      created_at: enrollment.created_at,
    });

    return {
      success: true,
      data: enrollment,
    };
  } catch (error) {
    console.error("[예외 발생] 강의 신청 처리 중 예상치 못한 오류:", error);
    return {
      success: false,
      error:
        error instanceof Error
          ? `오류: ${error.message}`
          : "알 수 없는 오류가 발생했습니다.",
    };
  }
}
