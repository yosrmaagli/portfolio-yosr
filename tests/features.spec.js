import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

async function mockClipboard(page) {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: async (text) => {
          window.__copiedText = text
        },
      },
    })
  })
}

test('project search combines filters, persists in URLs, and recovers from empty results', async ({
  page,
}) => {
  await page.goto('/#projects')
  const cards = page.locator('.project-card:visible')
  const search = page.getByRole('searchbox', { name: 'Search projects' })
  await search.fill('  pYtHoN  ')
  await expect(cards).toHaveCount(2)
  await expect(page).toHaveURL(/q=/)
  await page.reload()
  await expect(search).toHaveValue('  pYtHoN  ')
  await expect(cards).toHaveCount(2)
  await page.getByRole('button', { name: 'Control', exact: true }).click()
  await expect(cards).toHaveCount(0)
  await expect(page.getByText('No matching projects.', { exact: true })).toBeVisible()
  await page.getByRole('button', { name: 'Reset filters' }).click()
  await expect(search).toBeFocused()
  await expect(cards).toHaveCount(5)
  await search.fill('MQTT')
  await expect(cards).toHaveCount(1)
  await cards.getByRole('link').click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).not.toBeVisible()
  await expect(cards.getByRole('link')).toBeFocused()
  await expect(search).toHaveValue('MQTT')
  await page.getByRole('button', { name: 'Clear search' }).click()
  await expect(search).toBeFocused()
  await expect(cards).toHaveCount(5)
  await page.goto('/?lang=fr&q=telemetrie#projects')
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr')
  await expect(cards).toHaveCount(1)
  await expect(cards.getByRole('heading')).toContainText('drone')
  await page.goto('/?skill=unknown&category=unknown#projects')
  await expect(cards).toHaveCount(5)
})

test('all skills expose details with keyboard focus and links to relevant work', async ({
  page,
}) => {
  test.setTimeout(90000)
  await page.goto('/#skills')
  const buttons = page.locator('.skill-button')
  await expect(buttons).toHaveCount(34)
  for (const button of await buttons.all()) {
    const title = (await button.textContent()).replace(/\+$/, '')
    await button.click()
    const dialog = page.getByRole('dialog')
    await expect(dialog.getByRole('heading', { level: 2 })).toHaveText(title)
    expect((await dialog.locator('.rich-text').textContent()).trim().length).toBeGreaterThan(30)
    await page.keyboard.press('Escape')
    await expect(dialog).not.toBeVisible()
    await expect(button).toBeFocused()
  }
  await page.getByRole('button', { name: 'Raspberry Pi', exact: true }).click()
  await expect(page.locator('.related-project-link')).toHaveCount(1)
  await page.getByRole('link', { name: 'Show matching projects' }).click()
  await expect(page).toHaveURL(/skill=raspberry-pi#projects/)
  await expect(page.locator('.project-card:visible')).toHaveCount(1)
  await page.reload()
  await expect(page.locator('.project-card:visible')).toHaveCount(1)
  await page.getByRole('button', { name: 'Remove skill filter' }).click()
  await expect(page.locator('.project-card:visible')).toHaveCount(5)
  await page.getByRole('button', { name: 'STM32', exact: true }).click()
  await page.locator('.related-project-link').click()
  await expect(page.getByRole('dialog').getByRole('heading', { level: 2 })).toContainText('Drone')
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).not.toBeVisible()
  await page.getByRole('button', { name: 'PIC', exact: true }).click()
  await page.getByRole('link', { name: 'View experience' }).click()
  await expect(page.locator('#experience')).toBeFocused()
})

test('native sharing preserves language, falls back to copy, and ignores cancellation', async ({
  page,
}) => {
  await mockClipboard(page)
  await page.addInitScript(() => {
    localStorage.setItem('lang', 'en')
    Object.defineProperty(navigator, 'share', {
      configurable: true,
      value: async (data) => {
        if (window.__shareMode === 'cancel') throw new DOMException('Cancelled', 'AbortError')
        if (window.__shareMode === 'fail') throw new Error('Sharing unavailable')
        window.__shareData = data
      },
    })
  })
  await page.goto('/?project=drone-dashboard&lang=fr#projects')
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr')
  await page.getByRole('button', { name: 'Partager', exact: true }).click()
  const shared = await page.evaluate(() => window.__shareData)
  expect(new URL(shared.url).searchParams.get('lang')).toBe('fr')
  expect(new URL(shared.url).searchParams.get('project')).toBe('drone-dashboard')
  expect(shared.title).toContain('drone')
  await page.evaluate(() => {
    window.__shareMode = 'cancel'
  })
  await page.getByRole('button', { name: 'Partager', exact: true }).click()
  expect(await page.evaluate(() => window.__copiedText)).toBeUndefined()
  await page.evaluate(() => {
    window.__shareMode = 'fail'
  })
  await page.getByRole('button', { name: 'Partager', exact: true }).click()
  await expect.poll(() => page.evaluate(() => window.__copiedText)).toBe(shared.url)
  await page.evaluate(() => {
    Object.defineProperty(navigator, 'share', { configurable: true, value: undefined })
    window.__copiedText = null
  })
  await page.getByRole('button', { name: 'Partager', exact: true }).click()
  await expect.poll(() => page.evaluate(() => window.__copiedText)).toBe(shared.url)
})

test('email drafts validate input, encode mail links safely, copy, and stay private to the visit', async ({
  page,
}) => {
  await mockClipboard(page)
  await page.goto('/#contact')
  await page.getByRole('button', { name: 'Prepare an email', exact: true }).click()
  const message = page.getByRole('textbox', { name: 'Your message' })
  await page.getByRole('button', { name: 'Preview email' }).click()
  await expect(message).toBeFocused()
  await expect(page.locator('.draft-preview')).toHaveCount(0)
  await message.fill('   ')
  await page.getByRole('button', { name: 'Preview email' }).click()
  await expect(page.locator('.draft-preview')).toHaveCount(0)
  await page.getByRole('textbox', { name: 'Your name (optional)' }).fill('Alex & Pat')
  await page.getByLabel('What would you like to discuss?').selectOption('project')
  const content = 'Let’s discuss STM32 & Python?\n<img src=x onerror=alert(1)>'
  await message.fill(content)
  await page.getByRole('button', { name: 'Preview email' }).click()
  const draft = page.locator('.draft-preview')
  await expect(draft).toBeVisible()
  await expect(draft.locator('img')).toHaveCount(0)
  const mail = new URL(
    await page.getByRole('link', { name: 'Open email app' }).getAttribute('href'),
  )
  expect(mail.pathname).toBe('maagliyosr3@gmail.com')
  expect(mail.searchParams.get('subject')).toBe('Project discussion — Yosr Maagli')
  expect(mail.searchParams.get('body')).toBe(`Hello Yosr,\n\n${content}\n\nAlex & Pat`)
  await page.getByRole('button', { name: 'Copy draft', exact: true }).click()
  await expect.poll(() => page.evaluate(() => window.__copiedText)).toContain(content)
  await message.fill('Updated message')
  await expect(draft).toHaveCount(0)
  await page.reload()
  await page.getByRole('button', { name: 'Prepare an email', exact: true }).click()
  await expect(message).toHaveValue('')
  await expect(page.getByRole('textbox', { name: 'Your name (optional)' })).toHaveValue('')
})

test('contact card downloads with the published contact data', async ({ page, request }) => {
  await page.goto('/#contact')
  const pending = page.waitForEvent('download')
  await page.getByRole('link', { name: 'Save contact', exact: true }).click()
  const download = await pending
  expect(download.suggestedFilename()).toBe('Yosr-Maagli.vcf')
  expect(await download.failure()).toBeNull()
  const response = await request.get('/yosr-maagli.vcf')
  expect(response.ok()).toBe(true)
  const text = await response.text()
  expect(text).toContain('FN:Yosr Maagli')
  expect(text).toContain('EMAIL;TYPE=INTERNET:maagliyosr3@gmail.com')
  expect(text).toContain('ADR;TYPE=WORK:;;;Grombalia;Nabeul;;Tunisia')
})

test('a failed project chunk keeps notes and contact available without another download', async ({
  page,
}) => {
  await page.route('**/assets/ProjectDialog-*.js', async (route) => {
    await route.abort('failed')
  })
  await page.goto('/#projects')
  const trigger = page.locator('.project-card').first().getByRole('link')
  await trigger.click()
  await expect(
    page.getByText('The full view could not load. You can still read the project notes below.'),
  ).toBeVisible()
  await expect(page.getByRole('dialog').getByRole('heading', { level: 2 })).toContainText(
    'Industrial IoT',
  )
  await expect(page.getByRole('dialog').locator('.rich-text')).toContainText('Raspberry Pi')
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).not.toBeVisible()
  await expect(trigger).toBeFocused()
  await trigger.click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.reload()
  await expect(
    page.getByRole('dialog').getByRole('link', { name: 'Discuss this project' }),
  ).toBeVisible()
})

test('expanded features remain accessible in both languages and at phone widths', async ({
  page,
}) => {
  test.setTimeout(90000)
  for (const language of ['en', 'fr']) {
    await page.goto(`/?lang=${language}#contact`)
    if (language === 'fr') await page.getByRole('button', { name: 'Changer le thème' }).click()
    await page
      .getByRole('button', {
        name: language === 'en' ? 'Prepare an email' : 'Préparer un e-mail',
        exact: true,
      })
      .click()
    await page.locator('#contact-message').fill('Bonjour, je souhaite discuter d’un projet.')
    await page
      .getByRole('button', { name: language === 'en' ? 'Preview email' : 'Prévisualiser l’e-mail' })
      .click()
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
    for (const width of [320, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 })
      const overflow = await page.evaluate(() => {
        const width = document.documentElement.clientWidth
        return [...document.querySelectorAll('#contact *, #skills *, #projects *')]
          .filter((el) => {
            const rect = el.getBoundingClientRect()
            return (
              rect.width &&
              rect.height &&
              !el.closest('[aria-hidden="true"]') &&
              getComputedStyle(el).visibility !== 'hidden' &&
              (rect.left < -1 || rect.right > width + 1)
            )
          })
          .map((el) => `${el.tagName}.${el.className}`)
      })
      expect(overflow).toEqual([])
    }
    await page.getByRole('button', { name: 'STM32', exact: true }).click()
    await expect(page.getByRole('dialog')).toBeVisible()
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
    await page.setViewportSize({ width: 320, height: 640 })
    const dialog = page.getByRole('dialog')
    const box = await dialog.boundingBox()
    expect(box.x).toBeGreaterThanOrEqual(0)
    expect(box.x + box.width).toBeLessThanOrEqual(321)
    await page.keyboard.press('Escape')
    await page.emulateMedia({ media: 'print' })
    await expect(page.locator('.email-composer')).not.toBeVisible()
    await expect(page.locator('.project-search')).not.toBeVisible()
    await expect(page.locator('.skill-button')).toHaveCount(34)
    await page.emulateMedia({ media: 'screen' })
  }
})
