import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

async function setLanguage(page, language) {
  // WebKit can finish navigation before React mounts the responsive header.
  await expect(page.getByRole('banner')).toBeVisible()
  const menuButton = page.getByRole('button', { name: /Open navigation menu|Ouvrir le menu/ })
  const mobile = await menuButton.isVisible()
  if (mobile) await menuButton.click()
  await page
    .getByRole('button', { name: language === 'fr' ? 'Français' : 'English', exact: true })
    .filter({ visible: true })
    .click()
  if (mobile)
    await page.getByRole('button', { name: /Close navigation menu|Fermer le menu/ }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', language)
}

async function expectNoOverflow(page) {
  const overflow = await page.evaluate(() => {
    const viewport = document.documentElement.clientWidth
    const tooWide = [...document.querySelectorAll('main *, header *')]
      .filter((element) => {
        const box = element.getBoundingClientRect()
        const style = getComputedStyle(element)
        return (
          box.width &&
          box.height &&
          style.visibility !== 'hidden' &&
          !element.closest('[aria-hidden="true"]') &&
          (box.right > viewport + 1 || box.left < -1)
        )
      })
      .map((element) => `${element.tagName}.${element.className}`)
    return { document: document.documentElement.scrollWidth > viewport, tooWide }
  })
  expect(overflow).toEqual({ document: false, tooWide: [] })
}

test('all sections render without errors, broken images, or narrow-screen overflow', async ({
  page,
}) => {
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
  await expect(page.locator('main section')).toHaveCount(9)
  for (const width of [320, 360, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    await expectNoOverflow(page)
  }
  for (const section of await page.locator('main section').all()) {
    await section.scrollIntoViewIfNeeded()
    await expect(section).toBeVisible()
  }
  for (const image of await page.locator('main img').all()) {
    await expect(image).toHaveJSProperty('complete', true)
    expect(await image.evaluate((element) => element.naturalWidth)).toBeGreaterThan(0)
  }
  expect(errors).toEqual([])
})

test('project filters, detail links, contact links, history and focus work', async ({ page }) => {
  await page.goto('/#projects')
  const cards = page.locator('.project-card:visible')
  await expect(cards).toHaveCount(5)
  await page.getByRole('button', { name: 'Control', exact: true }).click()
  await expect(cards).toHaveCount(2)
  await expect(page.getByRole('status')).toHaveText('2 projects')
  await page.getByRole('button', { name: 'Monitoring', exact: true }).click()
  await expect(cards).toHaveCount(3)
  await page.getByRole('button', { name: 'All projects', exact: true }).click()
  for (const card of await cards.all()) {
    const title = await card.getByRole('heading').textContent()
    const trigger = card.getByRole('link')
    await trigger.click()
    const dialog = page.getByRole('dialog')
    await expect(dialog).toBeVisible()
    await expect(dialog.getByRole('heading', { level: 2 })).toHaveText(title)
    await expect(page).toHaveURL(/\?project=.+#projects/)
    await expect(dialog.getByRole('link', { name: 'Discuss this project' })).toHaveAttribute(
      'href',
      /mailto:maagliyosr3@gmail.com\?subject=.+/,
    )
    await page.keyboard.press('Escape')
    await expect(dialog).not.toBeVisible()
    await expect(trigger).toBeFocused()
  }
  await cards.first().getByRole('link').click()
  await page.goBack()
  await expect(page.getByRole('dialog')).not.toBeVisible()
  await page.goForward()
  await expect(page.getByRole('dialog')).toBeVisible()
})

test('shared project URL opens directly, survives reload and closes without leaving', async ({
  page,
}) => {
  await page.goto('/?project=drone-dashboard#projects')
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.reload()
  await expect(page.getByRole('dialog').getByRole('heading', { level: 2 })).toHaveText(
    'Real-Time Drone Monitoring Dashboard',
  )
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).not.toBeVisible()
  await expect(page).toHaveURL('/#projects')
  await page.goto('/?project=unknown#projects')
  await expect(page.getByRole('dialog')).not.toBeVisible()
  await expect(page.locator('#projects')).toBeVisible()
})

test('mobile navigation reaches every section and restores keyboard focus', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const menuButton = page.getByRole('button', { name: 'Open navigation menu' })
  await menuButton.click()
  await expect(page.getByRole('dialog', { name: 'Main navigation' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(menuButton).toBeFocused()
  for (const id of [
    'experience',
    'projects',
    'skills',
    'education',
    'leadership',
    'milestone',
    'profile',
    'contact',
    'home',
  ]) {
    await menuButton.click()
    await page.locator(`#mobile-navigation a[href="#${id}"]`).click()
    await expect(page.getByRole('dialog')).not.toBeVisible()
    await expect(page).toHaveURL(new RegExp(`#${id}$`))
    await expect(page.locator(`#${id}`)).toBeFocused()
    await expect
      .poll(() =>
        page.locator(`#${id}`).evaluate((section) => {
          const header = document.querySelector('.site-header').getBoundingClientRect().bottom
          return section.getBoundingClientRect().top >= header - 1
        }),
      )
      .toBe(true)
  }
})

test('English and French preferences, metadata and dark mode persist', async ({ page }) => {
  await page.goto('/')
  await setLanguage(page, 'fr')
  await expect(page).toHaveTitle('Yosr Maagli | Ingénieure systèmes embarqués')
  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'fr_FR')
  await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute(
    'content',
    await page.title(),
  )
  await page.getByRole('button', { name: 'Changer le thème' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  for (const width of [320, 390, 768, 1121, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    await expectNoOverflow(page)
  }
  await setLanguage(page, 'en')
  await expect(page).toHaveTitle('Yosr Maagli | Embedded Systems Engineer')
})

test('page, project dialog and mobile menu pass accessibility checks in both themes and languages', async ({
  page,
}) => {
  test.setTimeout(90000)
  await page.goto('/')
  for (const lang of ['en', 'fr']) {
    await setLanguage(page, lang)
    for (const theme of ['light', 'dark']) {
      if ((await page.locator('html').getAttribute('data-theme')) !== theme)
        await page.getByRole('button', { name: /Toggle color mode|Changer le thème/ }).click()
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze()
      expect(results.violations, `${lang} ${theme}`).toEqual([])
    }
  }
  await page.locator('.project-card').first().getByRole('link').click()
  await expect(page.getByRole('dialog')).toBeVisible()
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
  await page.keyboard.press('Escape')
  await page.setViewportSize({ width: 390, height: 844 })
  await page.getByRole('button', { name: 'Ouvrir le menu' }).click()
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
})

test('restricted storage and missing animation API do not hide the portfolio', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new DOMException('Blocked', 'SecurityError')
      },
    })
    delete window.IntersectionObserver
  })
  await page.goto('/')
  await expect(page.locator('#home h1')).toBeVisible()
  await setLanguage(page, 'fr')
  for (const section of await page.locator('main section').all()) {
    await expect(section).toHaveCSS('opacity', '1')
  }
  await page.getByRole('button', { name: 'Changer le thème' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
})

test('print includes all projects and contact details even when filtered or using dark mode', async ({
  page,
}) => {
  await page.goto('/#projects')
  await page.getByRole('button', { name: 'Control', exact: true }).click()
  await page.getByRole('button', { name: 'Toggle color mode' }).click()
  await page.emulateMedia({ media: 'print' })
  await expect(page.locator('.project-card:visible')).toHaveCount(5)
  await expect(page.locator('.site-header')).not.toBeVisible()
  await expect(page.locator('.project-toolbar')).not.toBeVisible()
  await expect(
    page.locator('#contact').getByRole('link', { name: 'maagliyosr3@gmail.com' }),
  ).toBeVisible()
  await expect(page.locator('.portfolio-shell')).toHaveCSS('background-color', 'rgb(255, 255, 255)')
})

test('clipboard success and failure give useful feedback', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: async (value) => {
          window.__copiedText = value
        },
      },
    })
  })
  await page.goto('/#contact')
  await page.getByRole('button', { name: 'Copy email' }).click()
  await expect(page.getByText('Email copied', { exact: true })).toBeVisible()
  expect(await page.evaluate(() => window.__copiedText)).toBe('maagliyosr3@gmail.com')
  await page.goto('/?project=drone-dashboard#projects')
  await page.getByRole('button', { name: 'Copy link', exact: true }).click()
  expect(await page.evaluate(() => window.__copiedText)).toContain(
    '?project=drone-dashboard&lang=en#projects',
  )
  await page.evaluate(() => {
    navigator.clipboard.writeText = async () => {
      throw new Error('Denied')
    }
  })
  await page.getByRole('button', { name: 'Copy link', exact: true }).click()
  await expect(
    page.getByText('Copy the project link from your browser’s address bar.'),
  ).toBeVisible()
})

test('skip link and footer provide keyboard shortcuts through the long page', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Skip to main content' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('main')).toBeFocused()
  await page.locator('footer').getByRole('link', { name: 'Back to top' }).click()
  await expect(page.locator('#home')).toBeFocused()
})
