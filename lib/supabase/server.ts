/**
 * Supabase 서버 클라이언트
 * 
 * 서버 액션이나 API 라우트에서 Supabase와 통신할 때 사용합니다.
 * 서버 전용 환경 변수를 사용합니다.
 */

import { createClient } from "@supabase/supabase-js";

export function createServerClient() {
  console.log("[Supabase Server] 서버용 클라이언트 초기화");
  
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !supabaseServiceRoleKey) {
    console.error("[Supabase Server] 환경 변수 누락:", {
      hasUrl: !!supabaseUrl,
      hasServiceKey: !!supabaseServiceRoleKey,
    });
    throw new Error("Supabase 환경 변수가 설정되지 않았습니다.");
  }

  return createClient(supabaseUrl, supabaseServiceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

