import { test, expect } from '@playwright/test'

const errors = new WeakMap()
test.beforeEach(async ({ page }) => {
  const messages = []
  errors.set(page, messages)
  page.on('pageerror', (e) => messages.push(e.stack || e.message))
  page.on('response', (r) => {
    if (r.status() >= 400) messages.push(r.url())
  })
  await page.route('https://api.web3forms.com/**', (r) => r.fulfill({ json: { success: true } }))
  await page.route('https://wa.me/**', (r) => r.abort())
  await page.goto('/')
  await expect(page.locator('h1')).toBeVisible()
})
test.afterEach(({ page }) => {
  expect(errors.get(page)).toEqual([])
})
const close = (page) => page.keyboard.press('Escape')
const press = (page, name) => page.getByRole('button', { name, exact: true }).click()
const jump = (page, id) => page.locator(id).evaluate((el) => el.scrollIntoView())

test('portrait, command navigation, theme and recruiter resume', async ({ page }) => {
  await expect(page.locator('h1 svg').first()).toHaveCSS('transform', 'none')
  await expect(page.getByRole('heading', { name: 'Luqman Khan' })).toBeVisible()
  for (const image of ['.portrait img', '.silk'])
    await expect
      .poll(() => page.locator(image).evaluate((el) => el.naturalWidth))
      .toBeGreaterThan(0)
  await page.keyboard.press('Control+k')
  await page.getByRole('combobox', { name: 'Search commands' }).fill('theme')
  await page.keyboard.press('Enter')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await page.getByRole('link', { name: 'Explore work' }).click()
  await aligned(page, 'work')
  await press(page, 'Open menu')
  await press(page, 'Recruiter View')
  await expect(page.locator('.record')).toHaveCount(10)
  await press(page, 'Preview resume')
  await expect(page.locator('.cv-pdf-page-canvas').first()).toBeVisible({ timeout: 18000 })
  const download = page.waitForEvent('download')
  await page.getByRole('link', { name: 'Download', exact: true }).click()
  expect((await download).suggestedFilename()).toBe('Muhammad-Luqman-CV.pdf')
  await close(page)
  await page.keyboard.press('Control+k')
  await expect(page.getByRole('combobox', { name: 'Search commands' })).toBeFocused()
  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('Enter')
  await expect(page.locator('#work h2')).toBeInViewport()
})
test('all project views, galleries and demos', async ({ page }) => {
  await press(page, 'Desktop')
  await expect(page.locator('.index-link')).toHaveCount(2)
  await press(page, 'Web')
  await expect(page.locator('.index-link')).toHaveCount(6)
  await press(page, 'All')
  for (let i = 0; i < 8; i++) {
    await page.locator('.index-link').nth(i).click()
    const modal = page.getByRole('dialog')
    await expect(modal.locator('.shot')).toBeVisible()
    await expect(modal.locator('.diagram span')).toHaveCount(3)
    if (i === 0) {
      await press(page, 'Scholarship Programs')
      await expect(modal.locator('.shot')).toHaveAttribute('src', /programs/)
      await modal.locator('.demo-step select').selectOption({ index: 1 })
      for (let n = 0; n < 3; n++) await press(page, 'Save and continue')
      await press(page, 'Submit application')
      await expect(modal).toContainText('Ali R.')
      await press(page, 'Verify as administrator')
      await expect(modal).toContainText('Documents verified')
    }
    if (i === 1) {
      await modal.getByText(/Switch to Urdu/).click()
      await expect(modal.locator('[lang=ur]')).toBeVisible()
      await press(page, 'Household')
      await expect(modal).toContainText('Six meals received')
    }
    if (i === 6) {
      await press(page, 'Billing')
      await expect(modal).toContainText('Invoice 003')
      await modal.getByRole('checkbox').check()
      await press(page, 'Record cash payment')
      await expect(modal.locator('output')).toHaveText('Paid in cash · PKR 900')
    }
    if (i === 7) {
      await press(page, 'Add Naan')
      await press(page, 'Add Naan')
      await press(page, 'Remove Naan')
      await press(page, 'Add Chicken biryani')
      await expect(modal.locator('output')).toHaveText('PKR 470')
      await press(page, 'Send to kitchen')
      await expect(modal.locator('.ticket')).toContainText('470')
      await press(page, 'New order')
      await expect(modal.locator('output')).toHaveText('PKR 0')
    }
    await close(page)
  }
  await page.locator('.index-actions button').first().click()
  await expect(page.locator('textarea')).toHaveValue(/Milbaant/)
})
test('viewer, focus and contact validation', async ({ page }) => {
  const first = page.locator('.cert-list button').first()
  await first.click()
  await press(page.getByRole('dialog'), 'Zoom in')
  await expect(page.locator('.viewer-controls')).toContainText('150%')
  await press(page, 'Fullscreen preview')
  for (let n = 0; n < 19; n++) {
    await expect(page.locator('.viewer-controls')).toContainText(
      String(n + 1).padStart(2, '0') + ' / 19',
    )
    await expect
      .poll(() => page.locator('.scan img').evaluate((img) => img.naturalWidth))
      .toBeGreaterThan(0)
    await page.keyboard.press('ArrowRight')
  }
  await close(page)
  await expect(first).toBeFocused()
  await page.locator('form [type=submit]').click()
  await expect(page.locator('.field-error')).toHaveCount(3)
  await expect(page.locator('#user-name')).toBeFocused()
  await page.locator('#user-name').fill('Sample User')
  await page.locator('#user-email').fill('demo@example.com')
  await page.locator('textarea').fill('This is a local simulation.')
  await page.evaluate(() => {
    window.open = (url) => {
      window.testURL = url
    }
  })
  await press(page, 'Send on WhatsApp')
  expect(await page.evaluate(() => window.testURL)).toContain('https://wa.me/923363100606')
})
test('project spreads and technology relationships', async ({ page }) => {
  await expect(page.locator('.feature')).toHaveCount(3)
  await page.getByRole('link', { name: 'All 8 projects' }).click()
  await expect(page.locator('#project-index')).toBeInViewport()
  await expect(page.locator('.index-link').first()).toBeInViewport()
  for (const spread of await page.locator('.feature').all()) {
    const title = await spread.locator('h3').textContent()
    await spread.locator('.spread').click()
    await expect(page.locator('.case h2')).toContainText(title.split(' ')[0])
    await close(page)
  }
  await press(page, 'MongoDB')
  await expect(page.locator('.skill-detail')).toContainText('Express')
  await press(page, 'SQLite')
  await expect(page.locator('.related button')).toHaveCount(2)
  await press(page, 'Electron')
  await expect(page.locator('.related button')).toHaveCount(1)
  await page.locator('.related button').click()
  await expect(page.locator('.case h2')).toContainText('Clinic')
})
test('mobile menu, archive and reduced motion', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await press(page, 'Open menu')
  await page.getByRole('link', { name: 'Work', exact: true }).click()
  await expect(page.locator('#work h2')).toBeInViewport()
  await expect(page.locator('.print img').first()).toBeVisible()
  await page.locator('.index-link').last().click()
  await press(page, 'Add Naan')
  await press(page, 'Send to kitchen')
  await expect(page.locator('.ticket')).toContainText('PKR 50')
  await close(page)
  await jump(page, '#stack')
  await expect(page.locator('.layer-list')).toBeVisible()
  await expect(page.locator('.print canvas[width]')).toHaveCount(0)
})

test('pointer distortion yields to the original image on context loss', async ({ page }) => {
  await jump(page, '#work')
  const img = page.locator('.print img').first()
  await expect.poll(() => img.evaluate((el) => el.naturalWidth)).toBeGreaterThan(0)
  await img.hover()
  const lens = page.locator('.print canvas').first()
  await expect(lens).toHaveAttribute('width', /\d+/)
  await lens.evaluate((canvas) =>
    canvas.getContext('webgl').getExtension('WEBGL_lose_context').loseContext(),
  )
  await expect(lens).toHaveCSS('opacity', '0')
  await img.click()
  await expect(page.locator('.case')).toBeVisible()
})
test('desktop fallback without WebGL and section navigation', async ({ page }) => {
  await page.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      return type.startsWith('webgl') ? null : get.call(this, type, ...args)
    }
  })
  await page.reload()
  for (const id of ['work', 'about', 'experience', 'certificates', 'contact', 'home']) {
    await page.locator('header a[href="#' + id + '"]').click()
    await expect(page.locator('#' + id)).toBeInViewport()
    if (id === 'work') await expect(page.locator('.print img').first()).toBeVisible()
  }
  await jump(page, '#stack')
  await expect(page.locator('.layer-list')).toBeVisible()
  await expect(page.locator('.print canvas[width]')).toHaveCount(0)
})
test('mocked Web3Forms submit handles failure, retry and success', async ({ page }) => {
  test.skip(
    !page.url().includes(':5173/'),
    'This test intercepts the unbundled config module on the development server',
  )
  await page.route('**/src/config/config.js*', async (route) => {
    const response = await route.fetch()
    const body = (await response.text()).replace(
      /export const WEB3FORMS_KEY = [^\n]+/,
      "export const WEB3FORMS_KEY = 'simulated'",
    )
    await route.fulfill({ response, body })
  })
  let submissions = 0
  await page.route('https://api.web3forms.com/**', (route) =>
    route.fulfill({ json: { success: ++submissions > 1 } }),
  )
  await page.reload()
  await page.locator('#user-name').fill('Sample User')
  await page.locator('#user-email').fill('demo@example.com')
  await page.locator('textarea').fill('This is a local simulation.')
  await press(page, 'Send Message')
  await expect(page.locator('.status-err')).toBeVisible()
  await press(page, 'Send Message')
  await expect(page.locator('.status-ok')).toBeVisible()
  await expect(page.locator('textarea')).toHaveValue('')
})

async function aligned(page, id) {
  await expect
    .poll(() =>
      page.evaluate((id) => {
        const section = document.getElementById(id)
        if (!section) return false
        const top = document.querySelector('.top').getBoundingClientRect().bottom
        const title = section.querySelector('h1,h2').getBoundingClientRect()
        return (
          title.top >= top - 1 &&
          title.bottom < innerHeight &&
          (Math.abs(section.getBoundingClientRect().top - (id === 'home' ? 0 : top)) < 2 ||
            scrollY + innerHeight >= document.documentElement.scrollHeight - 1)
        )
      }, id),
    )
    .toBe(true)
  await expect(page.locator('header [aria-current=location]')).toHaveAttribute('href', '#' + id)
}
test('direct hashes, reloads and resize respect the measured header', async ({ page }) => {
  for (const id of ['home', 'work', 'about', 'stack', 'experience', 'certificates', 'contact']) {
    await page.goto('/#' + id)
    await page.reload()
    await aligned(page, id)
  }
  await page.goto('/#about')
  await aligned(page, 'about')
  await press(page, 'Open menu')
  await press(page, 'Recruiter View')
  await expect(page.locator('.record')).toHaveCount(10)
  await close(page)
  await page.setViewportSize({ width: 390, height: 844 })
  await aligned(page, 'about')
  await expect(page.locator('.about-photo img')).toHaveAttribute('src', /karachi-about/)
  await page.goto('/#stack')
  await page.reload()
  await aligned(page, 'stack')
})
test('interrupt, repeat and traverse section links', async ({ page }) => {
  const link = (id) => page.locator('header a[href="#' + id + '"]').click()
  await link('contact')
  await link('stack')
  await aligned(page, 'stack')
  await link('stack')
  await page.goBack()
  await aligned(page, 'contact')
  await page.goForward()
  await aligned(page, 'stack')
  await link('home')
  await aligned(page, 'home')
})

test('mobile skills open inline and link to their projects', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await jump(page, '#stack')
  await press(page, 'SQLite')
  await expect(page.locator('.layer-list .skill-detail')).toBeInViewport()
  await page.locator('.related button').first().click()
  await expect(page.locator('.case h2')).toContainText('Clinic')
})
test('a late resize below an anchor preserves native scroll position', async ({ page }) => {
  await page.goto('/#stack')
  await aligned(page, 'stack')
  await page.locator('#experience').evaluate((el) => el.scrollIntoView({ block: 'center' }))
  await page.evaluate(async () => {
    document.querySelector('#certificates').style.paddingBottom = '200px'
    await new Promise((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(resolve))),
    )
  })
  await expect(page.locator('.timeline')).toBeInViewport({ ratio: 0.7 })
})
