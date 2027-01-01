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

test('portrait, command navigation, theme, grid and recruiter resume', async ({ page }) => {
  await expect(page.locator('h1 strong').first()).toHaveCSS('transform', 'none')
  await expect(page.getByRole('heading', { name: 'Luqman Khan' })).toBeVisible()
  for (const image of ['.portrait img', '.architecture'])
    await expect.poll(() => page.locator(image).evaluate((el) => el.naturalWidth)).toBeGreaterThan(0)
  await page.keyboard.press('Control+k')
  await page.getByRole('combobox', { name: 'Search commands' }).fill('theme')
  await page.keyboard.press('Enter')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await press(page, 'Behind the Build')
  await expect(page.locator('.inspector')).toContainText('HeroSection')
  await expect(page.locator('.inspector')).toContainText('12 cols')
  await page.getByRole('link', { name: 'Explore My Work' }).focus()
  await expect(page.locator('.coords')).toContainText('A · X')
  await expect(page.locator('.token-row')).toContainText('signal')
  await press(page, 'Exit engineering mode')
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
test('3D monitor, map and 2D alternatives', async ({ page }) => {
  await jump(page, '#work')
  await expect(page.locator('.device canvas')).toBeVisible({ timeout: 18000 })
  await page.locator('.device canvas').hover()
  await press(page, 'Next showcase')
  await expect(page.locator('.project-copy h3')).toHaveText('Milbaant')
  await page.keyboard.press('ArrowRight')
  await expect(page.locator('.project-copy h3')).toHaveText('Restaurant POS')
  await jump(page, '#stack')
  await expect(page.locator('.map canvas')).toBeVisible({ timeout: 15000 })
  await page.selectOption('#technology', 'MongoDB')
  await expect(page.locator('.connections')).toContainText('Express')
  await press(page, 'Reset view')
  await expect(page.locator('#technology')).toHaveValue('React')
  await page.selectOption('#technology', 'SQLite')
  await expect(page.locator('.related button')).toHaveCount(2)
  await press(page, 'Zoom in')
  await press(page, 'Use 2D list')
  await page.locator('.layer-list button').filter({ hasText: 'Electron' }).click()
  await expect(page.locator('.related button')).toHaveCount(1)
  await expect(page.locator('.device canvas')).toHaveCount(0)
})
test('mobile menu, archive and reduced motion', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await press(page, 'Open menu')
  await page.getByRole('link', { name: 'Work', exact: true }).click()
  await expect(page.locator('#work h2')).toBeInViewport()
  await expect(page.locator('.monitor')).toBeVisible()
  await page.locator('.index-link').last().click()
  await press(page, 'Add Naan')
  await press(page, 'Send to kitchen')
  await expect(page.locator('.ticket')).toContainText('PKR 50')
  await close(page)
  await jump(page, '#stack')
  await expect(page.locator('.layer-list')).toBeVisible()
  await expect(page.locator('canvas')).toHaveCount(0)
})

test('WebGL loss, recovery and scroll synchronization', async ({ page }) => {
  await jump(page, '#work')
  const screen = page.locator('.device canvas')
  await expect(screen).toBeVisible({ timeout: 15000 })
  await page.waitForTimeout(700)
  await screen.evaluate((canvas) => {
    window.extension = canvas.getContext('webgl2').getExtension('WEBGL_lose_context')
    window.extension.loseContext()
  })
  await expect(page.locator('.monitor')).toBeVisible()
  await page.evaluate(() => window.extension.restoreContext())
  await expect(screen).toBeVisible()
  await page
    .locator('.track')
    .evaluate((el) => window.scrollBy(0, el.getBoundingClientRect().bottom - innerHeight * 0.83))
  await expect(page.locator('.project-copy h3')).toHaveText('Restaurant POS')
  await jump(page, '#stack')
  await expect(page.locator('.map canvas')).toBeVisible()
  await page.waitForTimeout(900)
  const box = await page.locator('.map canvas').boundingBox()
  await page.mouse.click(box.x + box.width * 0.52, box.y + box.height * 0.7)
  await expect(page.locator('#technology')).toHaveValue('Electron')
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
    if (id === 'work') await expect(page.locator('.monitor')).toBeVisible()
  }
  await jump(page, '#stack')
  await expect(page.locator('.layer-list')).toBeVisible()
  await expect(page.locator('canvas')).toHaveCount(0)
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
          (Math.abs(section.getBoundingClientRect().top - top) < 2 ||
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

test('LK separates and reconstructs with synchronized controls', async ({ page }) => {
  await jump(page, '#assembly')
  const figure = page.locator('.sculpture canvas')
  await expect(figure).toBeVisible({ timeout: 15000 })
  const model = page.locator('.model')
  await press(page, 'Assemble')
  await expect(model).toHaveCSS('--spread', '0')
  await page.locator('.part-list button').nth(2).click()
  await expect(model).toHaveCSS('--spread', '1')
  await expect(page.locator('.assembly-text p')).toContainText('invoices')
  await press(page, 'Scroll')
  await expect(page.getByRole('button', { name: 'Scroll', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(page.locator('.model-flat')).toBeVisible()
  await press(page, 'Assemble')
  await expect(model).toHaveCSS('--spread', '0')
  await press(page, 'Separate')
  await expect(model).toHaveCSS('--spread', '1')
})

test('a late resize below an anchor preserves native scroll position', async ({ page }) => {
  await page.goto('/#stack')
  await aligned(page, 'stack')
  await page.locator('#assembly').evaluate((el) => el.scrollIntoView({ block: 'center' }))
  await page.evaluate(async () => {
    document.querySelector('#certificates').style.paddingBottom = '200px'
    await new Promise((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(resolve))),
    )
  })
  await expect(page.locator('.part-list')).toBeInViewport({ ratio: 0.9 })
})
