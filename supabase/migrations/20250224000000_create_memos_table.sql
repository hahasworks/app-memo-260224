-- Memo 인터페이스에 맞는 memos 테이블 생성
-- Memo: id, title, content, category, tags, createdAt, updatedAt

CREATE TABLE IF NOT EXISTS public.memos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL DEFAULT '',
  content text NOT NULL DEFAULT '',
  category text NOT NULL DEFAULT 'other',
  tags text[] NOT NULL DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- updated_at 자동 갱신 트리거
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS memos_updated_at ON public.memos;
CREATE TRIGGER memos_updated_at
  BEFORE UPDATE ON public.memos
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- RLS 활성화
ALTER TABLE public.memos ENABLE ROW LEVEL SECURITY;

-- 익명 사용자용 정책 (anon key로 접근 시)
-- 개발/테스트용: 모든 사용자가 CRUD 가능 (인증 없이)
DROP POLICY IF EXISTS "Allow public read access for memos" ON public.memos;
DROP POLICY IF EXISTS "Allow public insert for memos" ON public.memos;
DROP POLICY IF EXISTS "Allow public update for memos" ON public.memos;
DROP POLICY IF EXISTS "Allow public delete for memos" ON public.memos;

CREATE POLICY "Allow public read access for memos"
  ON public.memos FOR SELECT
  USING (true);

CREATE POLICY "Allow public insert for memos"
  ON public.memos FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Allow public update for memos"
  ON public.memos FOR UPDATE
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow public delete for memos"
  ON public.memos FOR DELETE
  USING (true);

-- 인덱스 (검색/필터 최적화)
CREATE INDEX IF NOT EXISTS idx_memos_category ON public.memos(category);
CREATE INDEX IF NOT EXISTS idx_memos_created_at ON public.memos(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_memos_tags ON public.memos USING GIN(tags);
