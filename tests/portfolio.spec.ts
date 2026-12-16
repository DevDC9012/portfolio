import { test, expect } from '@playwright/test'

const routes = ['/', '/about', '/projects', '/projects/opsagent', '/stack', '/experience', '/contact']
const viewports = [{ width: 1440, height: 900 }, { width: 820, height: 1000 }, { width: 390, height: 844 }]

test('all portfolio routes render without console errors and fit target viewports', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  for (const viewport of viewports) {
    await page.setViewportSize(viewport)
    for (const route of routes) {
      await page.goto(route)
      await expect(page.locator('#main-content')).toBeVisible()
      await expect(page.locator('h1').first()).toBeVisible()
      await expect(page.locator('body')).toHaveJSProperty('scrollWidth', await page.evaluate(() => document.documentElement.clientWidth))
      await page.screenshot({ path: `test-results/screenshots/${route.replaceAll('/', '_') || 'home'}-${viewport.width}.png`, fullPage: true })
    }
  }
  expect(errors).toEqual([])
})

test('homepage omits the hero image and redundant menu', async ({ page }) => {
  await page.goto('/')

  await expect(page.locator('.hero img')).toHaveCount(0)
  await expect(page.locator('.menu-panel, .menu-list, .menu-help')).toHaveCount(0)
  await expect(page.locator('.status-nav a')).toHaveCount(5)
  await expect(page.getByRole('heading', { name: 'Software engineer, mostly backend.' })).toBeVisible()
})

test('primary navigation supports keyboard movement', async ({ page }) => {
  await page.goto('/')
  const first = page.locator('.status-nav a').first()
  await first.focus()
  await page.keyboard.press('ArrowDown')
  await expect(page.locator('.status-nav a').nth(1)).toBeFocused()
  await page.keyboard.press('Home')
  await expect(first).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/\/about$/)
})

test('contact page omits resume row and request', async ({ page }) => {
  const resumeRequests: string[] = []
  page.on('request', request => {
    if (new URL(request.url()).pathname === '/resume.pdf') {
      resumeRequests.push(request.url())
    }
  })

  await page.goto('/contact')
  await expect(page.locator('.key-values dt', { hasText: 'resume' })).toHaveCount(0)
  expect(resumeRequests).toHaveLength(0)
})

test('day/night mode switches and persists', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Switch to day mode' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'day')
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(255, 255, 255)')
  await expect.poll(() => page.locator('body').evaluate(element =>
    Array.from(new Set(Array.from(element.querySelectorAll('*'), child => getComputedStyle(child).color))),
  )).toEqual(['rgb(0, 0, 0)'])
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'day')
  const toggleFont = await page.getByRole('button', { name: 'Switch to night mode' }).evaluate(element => {
    const style = getComputedStyle(element)
    return { family: style.fontFamily, size: style.fontSize }
  })
  expect(toggleFont.family).toContain('Spline Sans Mono')
  expect(toggleFont.size).toBe('11px')
  await page.getByRole('button', { name: 'Switch to night mode' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'night')
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(0, 0, 0)')
  await expect.poll(() => page.locator('body').evaluate(element =>
    Array.from(new Set(Array.from(element.querySelectorAll('*'), child => getComputedStyle(child).color))),
  )).toEqual(['rgb(255, 255, 255)'])
})
