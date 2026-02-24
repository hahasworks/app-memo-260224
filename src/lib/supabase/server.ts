import { createClient } from '@supabase/supabase-js'

/**
 * 서버 전용 Supabase 클라이언트 (Server Actions, Route Handlers)
 * 인증 없이 anon key로 접근 (RLS 정책에 따라 제어)
 */
export function createServerClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error('Supabase URL 또는 Anon Key가 설정되지 않았습니다.')
  }

  return createClient(supabaseUrl, supabaseAnonKey)
}
