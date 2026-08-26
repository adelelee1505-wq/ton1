import { createClient } from "@supabase/supabase-js";

// 환경변수는 .env.local(로컬) 또는 Vercel 환경변수(배포)에서 읽습니다.
// NEXT_PUBLIC_ 접두사가 붙은 값은 브라우저에도 노출되는 "공개용" 키입니다.
export function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    throw new Error(
      "환경변수 NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY 가 설정되지 않았습니다."
    );
  }
  return createClient(url, key);
}
