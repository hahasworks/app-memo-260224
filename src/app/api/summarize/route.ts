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
    const { content } = body as { content?: string }

    if (!content || typeof content !== 'string') {
      return NextResponse.json(
        { error: '요약할 내용(content)이 필요합니다.' },
        { status: 400 }
      )
    }

    const ai = new GoogleGenAI({ apiKey })

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: `다음 메모 내용을 2~3문장으로 간결하게 요약해주세요. 한국어로 답변해주세요.

---
메모 내용:
${content}
---
요약:`,
    })

    const summary = response.text?.trim()
    if (!summary) {
      return NextResponse.json(
        { error: '요약 생성에 실패했습니다.' },
        { status: 500 }
      )
    }

    return NextResponse.json({ summary })
  } catch (error) {
    const message =
      error instanceof Error ? error.message : '요약 처리 중 오류가 발생했습니다.'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
