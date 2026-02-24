#!/usr/bin/env node
/**
 * 마이그레이션 SQL 출력
 * Supabase 대시보드 SQL Editor에 복사하여 실행
 */

import { readFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const PROJECT_REF = 'ybaevzpfbnvrzeszyvhb'

const sqlPath = join(__dirname, '..', 'supabase', 'migrations', '20250224000000_create_memos_table.sql')
const sql = readFileSync(sqlPath, 'utf-8')

console.log('=== Supabase SQL Editor에 아래 SQL을 복사하여 실행하세요 ===\n')
console.log('URL:', `https://supabase.com/dashboard/project/${PROJECT_REF}/sql\n`)
console.log('--- SQL 시작 ---\n')
console.log(sql)
console.log('\n--- SQL 끝 ---')
