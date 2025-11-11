/**
 * Supabase 클라이언트 (브라우저용)
 * 
 * 클라이언트 컴포넌트에서 Supabase와 통신할 때 사용합니다.
 * NEXT_PUBLIC_ 환경 변수를 사용하여 브라우저에서도 접근 가능합니다.
 */

import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  console.log("[Supabase Client] 브라우저용 클라이언트 초기화");
  
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}

