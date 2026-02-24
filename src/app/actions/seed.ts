'use server'

import { createServerClient } from '@/lib/supabase/server'
import { sampleMemos } from '@/utils/seedData'

/** 목업 데이터를 Supabase에 시드 (테이블이 비어있을 때만) */
export async function seedMemosAction(): Promise<{ seeded: boolean; count: number }> {
  const supabase = createServerClient()

  const { count } = await supabase
    .from('memos')
    .select('*', { count: 'exact', head: true })

  if (count && count > 0) {
    return { seeded: false, count }
  }

  const rows = sampleMemos.map(m => ({
    id: m.id,
    title: m.title,
    content: m.content,
    category: m.category,
    tags: m.tags,
    created_at: m.createdAt,
    updated_at: m.updatedAt,
  }))

  const { error } = await supabase.from('memos').insert(rows)

  if (error) {
    console.error('seedMemos error:', error)
    throw new Error(error.message)
  }

  return { seeded: true, count: rows.length }
}
