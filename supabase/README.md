# Supabase 설정 가이드

메모 앱의 CRUD 및 요약 기능은 Supabase를 백엔드로 사용합니다.

## 수동 설정 방법

### 1. Supabase 프로젝트 생성

1. [Supabase](https://supabase.com) 로그인
2. **New Project**로 프로젝트 생성
3. 프로젝트가 준비될 때까지 대기

### 2. Project URL 및 Anon Key 확인

1. Supabase 대시보드 → **Project Settings** (⚙️) → **API**
2. **Project URL**: `https://<project-ref>.supabase.co`
3. **anon public** 키 복사

### 3. 마이그레이션 실행

**옵션 A: Supabase 대시보드 SQL Editor**

1. **SQL Editor** → **New query**
2. `supabase/migrations/20250224000000_create_memos_table.sql` 내용 복사 후 실행

**옵션 B: Supabase CLI**

```bash
# Supabase CLI 설치 (미설치 시)
npm install -g supabase

# 로그인
supabase login

# 프로젝트 연결
supabase link --project-ref <your-project-ref>

# 마이그레이션 적용
supabase db push
```

### 4. .env.local 설정

`.env.example`을 참고해 `.env.local`에 추가:

```env
NEXT_PUBLIC_SUPABASE_URL=https://<your-project-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-anon-key>
```

## Supabase MCP 연결 (선택)

Cursor에서 Supabase MCP를 사용하려면:

1. **Settings** → **Cursor Settings** → **Tools & MCP**
2. Supabase MCP가 `.cursor/mcp.json`에 이미 설정되어 있는지 확인
3. MCP 연결 시 브라우저에서 Supabase 로그인 및 권한 승인
4. 연결 후 "Supabase 프로젝트 목록 보여줘" 등으로 테스트

MCP 연결 후 AI가 `list_projects`, `get_project_url`, `get_publishable_keys`, `apply_migration` 등을 사용할 수 있습니다.
