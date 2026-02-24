'use server'

import { createServerClient } from '@/lib/supabase/server'
import { Memo, MemoFormData } from '@/types/memo'
import { revalidatePath } from 'next/cache'

/** DB Row → Memo 인터페이스 변환 */
function rowToMemo(row: {
  id: string
  title: string
  content: string
  category: string
  tags: string[]
  created_at: string
  updated_at: string
}): Memo {
  return {
    id: row.id,
    title: row.title,
    content: row.content,
    category: row.category,
    tags: row.tags ?? [],
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }
}

export async function getMemosAction(): Promise<Memo[]> {
  const supabase = createServerClient()
  const { data, error } = await supabase
    .from('memos')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('getMemos error:', error)
    throw new Error(error.message)
  }

  return (data ?? []).map(rowToMemo)
}

export async function createMemoAction(formData: MemoFormData): Promise<Memo> {
  const supabase = createServerClient()
  const now = new Date().toISOString()

  const { data, error } = await supabase
    .from('memos')
    .insert({
      title: formData.title,
      content: formData.content,
      category: formData.category,
      tags: formData.tags ?? [],
      created_at: now,
      updated_at: now,
    })
    .select()
    .single()

  if (error) {
    console.error('createMemo error:', error)
    throw new Error(error.message)
  }

  revalidatePath('/')
  return rowToMemo(data)
}

export async function updateMemoAction(
  id: string,
  formData: MemoFormData
): Promise<Memo> {
  const supabase = createServerClient()

  const { data, error } = await supabase
    .from('memos')
    .update({
      title: formData.title,
      content: formData.content,
      category: formData.category,
      tags: formData.tags ?? [],
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select()
    .single()

  if (error) {
    console.error('updateMemo error:', error)
    throw new Error(error.message)
  }

  revalidatePath('/')
  return rowToMemo(data)
}

export async function deleteMemoAction(id: string): Promise<void> {
  const supabase = createServerClient()
  const { error } = await supabase.from('memos').delete().eq('id', id)

  if (error) {
    console.error('deleteMemo error:', error)
    throw new Error(error.message)
  }

  revalidatePath('/')
}

export async function getMemoByIdAction(id: string): Promise<Memo | null> {
  const supabase = createServerClient()
  const { data, error } = await supabase
    .from('memos')
    .select('*')
    .eq('id', id)
    .single()

  if (error || !data) return null
  return rowToMemo(data)
}

export async function clearAllMemosAction(): Promise<void> {
  const supabase = createServerClient()
  const { data: rows } = await supabase.from('memos').select('id')
  const ids = rows?.map(r => r.id) ?? []
  if (ids.length === 0) return

  const { error } = await supabase.from('memos').delete().in('id', ids)

  if (error) {
    console.error('clearAllMemos error:', error)
    throw new Error(error.message)
  }

  revalidatePath('/')
}
