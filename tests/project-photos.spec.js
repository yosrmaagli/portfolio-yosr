import { test, expect } from '@playwright/test'

test('each photo opens the matching case study with a credit and a link to its source', async ({
  page,
}) => {
  await page.goto('/?lang=fr#projects')
  const cards = page.locator('.project-card')
  await expect(cards).toHaveCount(5)
  const sources = new Set()
  for (const card of await cards.all()) {
    const image = card.getByRole('img')
    await image.evaluate((el) => el.scrollIntoView({ block: 'center' }))
    await expect.poll(() => image.evaluate((el) => el.naturalWidth)).toBeGreaterThanOrEqual(1200)
    await expect(image).toHaveAttribute('alt', /.{15,}/)
    const src = await image.getAttribute('src')
    const box = await image.boundingBox()
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2)
    const dialog = page.getByRole('dialog')
    await expect(dialog.getByRole('img')).toHaveAttribute('src', src)
    const credit = dialog.getByRole('link', { name: /Unsplash/ })
    await expect(credit).toHaveAttribute('href', /^https:\/\/unsplash.com\/photos\//)
    sources.add(await credit.getAttribute('href'))
    await page.keyboard.press('Escape')
    await expect(dialog).not.toBeVisible()
    await expect(card.getByRole('link')).toBeFocused()
  }
  expect(sources.size).toBe(5)
})

test('the current SIAME position and downloadable CV are available in both languages', async ({
  page,
}) => {
  for (const [lang, label, job] of [
    ['fr', 'Télécharger mon CV', 'Ingénieure en développement logiciel'],
    ['en', 'Download my CV', 'Software Development Engineer'],
  ]) {
    await page.goto('/?lang=' + lang)
    const current = page.locator('.experience-card').first()
    await expect(current.getByRole('heading')).toHaveText(job)
    await expect(current).toContainText('SIAME')
    for (const term of ['G3-Hybrid', 'G3-PLC', 'RF', 'DLMS/COSEM', 'UART']) {
      await expect(current).toContainText(term)
      await expect(page.locator('#skills')).toContainText(term)
    }
    await expect(current).toContainText(lang === 'fr' ? 'CPL' : 'power line')
    const pending = page.waitForEvent('download')
    await page.getByRole('link', { name: label, exact: true }).click()
    const download = await pending
    expect(download.suggestedFilename()).toBe('Yosr-Maagli-CV.pdf')
    expect(await download.failure()).toBeNull()
  }
})
