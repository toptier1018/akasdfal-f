/**
 * Supabase 클라이언트 설정
 * 
 * 브라우저와 서버 환경 모두에서 사용 가능한 Supabase 클라이언트를 제공합니다.
 */

import { createClient } from '@supabase/supabase-js';

// 환경 변수에서 Supabase URL과 Anon Key 가져오기
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// Supabase 클라이언트 생성
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * 서버 사이드에서 사용할 Supabase 클라이언트 (Service Role 사용)
 * 주의: 이 클라이언트는 모든 권한을 가지므로 서버 액션에서만 사용해야 합니다.
 */
export function createServerClient() {
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
  
  if (!serviceRoleKey) {
    throw new Error('SUPABASE_SERVICE_ROLE_KEY가 설정되지 않았습니다.');
  }
  
  return createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  });
}

