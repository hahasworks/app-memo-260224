import { test, expect } from '@playwright/test'

test.describe('메모 앱 E2E', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('networkidle')
  })

  test('새 메모 작성 및 목록 표시', async ({ page }) => {
    // 새 메모 버튼 클릭
    await page.getByTestId('new-memo-btn').click()

    // 폼 모달 표시 확인
    await expect(page.getByTestId('memo-form-modal')).toBeVisible()

    // 제목 입력
    await page.getByTestId('memo-form-title').fill('테스트 메모')

    // 내용 입력 (마크다운 에디터 textarea)
    const contentInput = page
      .locator('[data-testid="memo-form-content"]')
      .locator('textarea')
    await contentInput.waitFor({ state: 'visible', timeout: 5000 })
    await contentInput.fill('**굵은 글씨** 테스트 내용')

    // 저장 버튼 클릭
    await page.getByTestId('memo-form-submit').click()

    // 폼 닫힘 확인
    await expect(page.getByTestId('memo-form-modal')).not.toBeVisible()

    // 메모 카드에 제목 표시 확인
    await expect(page.getByText('테스트 메모')).toBeVisible()
  })

  test('메모 카드 클릭 시 상세 뷰어 열림', async ({ page }) => {
    // 메모가 없으면 먼저 생성
    let memoCards = page.locator('[data-testid^="memo-card-"]')
    if ((await memoCards.count()) === 0) {
      await page.getByTestId('new-memo-btn').click()
      await page.getByTestId('memo-form-title').fill('뷰어 테스트 메모')
      const contentInput = page
        .locator('[data-testid="memo-form-content"]')
        .locator('textarea')
      await contentInput.waitFor({ state: 'visible', timeout: 5000 })
      await contentInput.fill('상세 보기 테스트')
      await page.getByTestId('memo-form-submit').click()
      await expect(page.getByTestId('memo-form-modal')).not.toBeVisible()
      memoCards = page.locator('[data-testid^="memo-card-"]')
    }

    // 첫 번째 메모 카드 클릭
    await page.locator('[data-testid^="memo-card-"]').first().click()

    // 상세 뷰어 모달 표시 확인
    await expect(page.getByTestId('memo-viewer')).toBeVisible()

    // 편집/삭제 버튼 존재 확인
    await expect(page.getByTestId('memo-viewer-edit')).toBeVisible()
    await expect(page.getByTestId('memo-viewer-delete')).toBeVisible()
  })

  test('ESC 키로 상세 뷰어 모달 닫기', async ({ page }) => {
    // 메모가 없으면 먼저 생성
    let memoCards = page.locator('[data-testid^="memo-card-"]')
    if ((await memoCards.count()) === 0) {
      await page.getByTestId('new-memo-btn').click()
      await page.getByTestId('memo-form-title').fill('ESC 테스트 메모')
      const contentInput = page
        .locator('[data-testid="memo-form-content"]')
        .locator('textarea')
      await contentInput.waitFor({ state: 'visible', timeout: 5000 })
      await contentInput.fill('ESC 닫기 테스트')
      await page.getByTestId('memo-form-submit').click()
      await expect(page.getByTestId('memo-form-modal')).not.toBeVisible()
      memoCards = page.locator('[data-testid^="memo-card-"]')
    }

    await memoCards.first().click()
    await expect(page.getByTestId('memo-viewer')).toBeVisible()

    // ESC 키 입력
    await page.keyboard.press('Escape')

    // 모달 닫힘 확인
    await expect(page.getByTestId('memo-viewer')).not.toBeVisible()
  })

  test('배경 클릭으로 상세 뷰어 모달 닫기', async ({ page }) => {
    let memoCards = page.locator('[data-testid^="memo-card-"]')
    if ((await memoCards.count()) === 0) {
      await page.getByTestId('new-memo-btn').click()
      await page.getByTestId('memo-form-title').fill('배경클릭 테스트 메모')
      const contentInput = page
        .locator('[data-testid="memo-form-content"]')
        .locator('textarea')
      await contentInput.waitFor({ state: 'visible', timeout: 5000 })
      await contentInput.fill('배경 클릭 닫기 테스트')
      await page.getByTestId('memo-form-submit').click()
      await expect(page.getByTestId('memo-form-modal')).not.toBeVisible()
      memoCards = page.locator('[data-testid^="memo-card-"]')
    }

    await memoCards.first().click()
    await expect(page.getByTestId('memo-viewer')).toBeVisible()

    // 배경(오버레이) 클릭 - 뷰어 상단 좌측 영역 (모달 밖)
    await page.getByTestId('memo-viewer').click({ position: { x: 10, y: 10 } })

    // 모달 닫힘 확인
    await expect(page.getByTestId('memo-viewer')).not.toBeVisible()
  })

  test('상세 뷰어에서 편집 버튼 클릭 시 편집 폼 열림', async ({ page }) => {
    let memoCards = page.locator('[data-testid^="memo-card-"]')
    if ((await memoCards.count()) === 0) {
      await page.getByTestId('new-memo-btn').click()
      await page.getByTestId('memo-form-title').fill('편집 테스트 메모')
      const contentInput = page
        .locator('[data-testid="memo-form-content"]')
        .locator('textarea')
      await contentInput.waitFor({ state: 'visible', timeout: 5000 })
      await contentInput.fill('편집 버튼 테스트')
      await page.getByTestId('memo-form-submit').click()
      await expect(page.getByTestId('memo-form-modal')).not.toBeVisible()
      memoCards = page.locator('[data-testid^="memo-card-"]')
    }

    await memoCards.first().click()
    await expect(page.getByTestId('memo-viewer')).toBeVisible()

    // 편집 버튼 클릭
    await page.getByTestId('memo-viewer-edit').click()

    // 뷰어 닫히고 편집 폼 열림 확인
    await expect(page.getByTestId('memo-viewer')).not.toBeVisible()
    await expect(page.getByTestId('memo-form-modal')).toBeVisible()
  })
})
