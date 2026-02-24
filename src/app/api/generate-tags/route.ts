import { NextRequest, NextResponse } from 'next/server'
import { GoogleGenAI } from '@google/genai'

const GEMINI_MODEL = 'gemini-2.5-flash-lite'

export async function POST(request: NextRequest) {
  try {
    const apiKey = process.env.GEMINI_API_KEY
    if (!apiKey) {
      return NextResponse.json(
        { error: 'GEMINI_API_KEY가 설정되지 않았습니다.' },
        { status: 500 }
      )
    }

    const body = await request.json()
    const { title, content } = body as { title?: string; content?: string }

    const text = [title, content].filter(Boolean).join('\n\n')
    if (!text.trim()) {
      return NextResponse.json(
        { error: '제목 또는 내용이 필요합니다.' },
        { status: 400 }
      )
    }

    const ai = new GoogleGenAI({ apiKey })

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: `다음 메모를 분석하여 검색·분류에 유용한 태그를 3~5개 추천해주세요.
- 태그는 한 단어 또는 짧은 구문(2~3단어)으로 작성
- 쉼표(,)로만 구분하여 나열
- 한국어로 작성
- # 기호 없이 태그만 출력

---
메모:
${text}
---
태그:`,
    })

    const rawTags = response.text?.trim()
    if (!rawTags) {
      return NextResponse.json(
        { error: '태그 생성에 실패했습니다.' },
        { status: 500 }
      )
    }

    const tags = rawTags
      .split(/[,，]/)
      .map(t => t.trim().replace(/^#\s*/, ''))
      .filter(t => t.length > 0 && t.length <= 30)

    return NextResponse.json({ tags })
  } catch (error) {
    const message =
      error instanceof Error ? error.message : '태그 생성 중 오류가 발생했습니다.'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
