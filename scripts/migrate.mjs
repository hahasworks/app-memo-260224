#!/usr/bin/env node
/**
 * Supabase 마이그레이션 실행 스크립트
 * 
 * 방법 1: supabase login 후 db push
 *   npx supabase login
 *   npx supabase link --project-ref ybaevzpfbnvrzeszyvhb
 *   npx supabase db push
 * 
 * 방법 2: Supabase 대시보드 SQL Editor에서 수동 실행
 *   https://supabase.com/dashboard/project/ybaevzpfbnvrzeszyvhb/sql
 *   npm run db:migrate:sql 로 SQL 출력 후 복사하여 실행
 */

import { execSync, spawnSync } from 'child_process'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const PROJECT_REF = 'ybaevzpfbnvrzeszyvhb'

console.log('🔄 Supabase 마이그레이션 실행 중...\n')

try {
  const result = spawnSync(
    'npx',
    ['supabase', 'db', 'push', '--linked'],
    { stdio: 'inherit', cwd: join(__dirname, '..') }
  )

  if (result.status !== 0) {
    console.log('\n⚠️  Supabase CLI 마이그레이션 실패. 수동 실행 방법:\n')
    console.log('1. Supabase 로그인: npx supabase login')
    console.log('2. 프로젝트 연결: npx supabase link --project-ref', PROJECT_REF)
    console.log('3. 마이그레이션: npx supabase db push\n')
    console.log('또는 Supabase 대시보드 SQL Editor에서:')
    console.log(`https://supabase.com/dashboard/project/${PROJECT_REF}/sql\n`)
    console.log('SQL 내용 확인: npm run db:migrate:sql')
    process.exit(1)
  }

  console.log('\n✅ 마이그레이션 완료!')
} catch (err) {
  console.error('마이그레이션 실행 오류:', err.message)
  process.exit(1)
}
