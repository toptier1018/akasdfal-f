/**
 * Supabase 서버 사이드 클라이언트 설정
 * 서버 액션에서 사용하기 위한 클라이언트
 */

import { createClient } from "@supabase/supabase-js";

// 환경 변수 확인
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceRoleKey) {
  throw new Error(
    "Supabase 환경 변수가 설정되지 않았습니다. NEXT_PUBLIC_SUPABASE_URL과 SUPABASE_SERVICE_ROLE_KEY를 확인해주세요."
  );
}

/**
 * 서버 사이드에서 사용하는 Supabase 클라이언트
 * Service Role Key를 사용하여 RLS(Row Level Security)를 우회합니다.
 * 주의: 이 클라이언트는 서버 사이드에서만 사용해야 합니다.
 */
export const createServerClient = () => {
  return createClient(supabaseUrl, supabaseServiceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
};

