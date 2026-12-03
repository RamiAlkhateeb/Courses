import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import { revolution } from '../src/content/courses/digital-marketing/revolution'
import { causality } from '../src/content/courses/economics/causality'
import type { Module } from '../src/content/types'

// Reading courses (Digital Marketing): a lesson is one long page on a phone too, with its quick checks inline.
const LESSON = 'course/digital-marketing/revolution/learn/analog-digital'
const KEY = 'digital-marketing/revolution/analog-digital'

const start = (page: Page, lang: 'en' | 'ar' = 'en') =>
  page.addInitScript((lang) => {
    if (!localStorage.getItem('profile:v1')) localStorage.setItem('profile:v1', JSON.stringify({ onboarded: true }))
    if (!localStorage.getItem('lang')) localStorage.setItem('lang', lang)
  }, lang)

const current = (page: Page) => page.locator('section[aria-current="step"]')
const T = {
  en: { read: 'Continue reading', check: 'Check answer', go: ['Continue', 'Finish'], next: 'Next lesson', nav: 'From analog to digital' },
  ar: { read: 'تابع القراءة', check: 'تحقّق من الإجابة', go: ['متابعة', 'إنهاء'], next: 'الدرس التالي', nav: 'من التناظري إلى الرقمي' },
}

/** Read the whole lesson, answering every check right, until Lesson complete. Returns how many checks it met. */
async function readThrough(page: Page, lang: 'en' | 'ar', mod: Module = revolution) {
  const t = T[lang]
  const right = new Set(mod.questions.map((q) => q.options[q.answer][lang]))
  let checks = 0
  for (let i = 0; i < 20; i++) {
    if (await page.getByRole('button', { name: t.next }).count()) return checks
    const radios = current(page).getByRole('radio')
    if (await radios.count()) {
      const names = await radios.evaluateAll((els) => els.map((el) => el.getAttribute('aria-label') ?? el.textContent ?? ''))
      const pick = names.findIndex((n) => [...right].some((r) => !!r && n.includes(r)))
      expect(pick, names.join(' | ')).toBeGreaterThanOrEqual(0)
      await radios.nth(pick).click()
      await page.getByRole('button', { name: t.check }).click()
      checks++
      const go = page.getByRole('button', { name: new RegExp(`^(${t.go.join('|')})$`) })
      await go.first().click()
    } else {
      // The footer reads on, or finishes after the last part
      await page.getByRole('button', { name: new RegExp(`^(${t.read}|${t.go[1]})$`) }).click()
    }
  }
  throw new Error('the lesson never finished')
}

for (const lang of ['en', 'ar'] as const)
  for (const width of [390, 1440])
    test(`a reading lesson is one page with its checks inline (${lang}, ${width}px)`, async ({ page }) => {
      await page.setViewportSize({ width, height: width > 1000 ? 900 : 844 })
      await start(page, lang)
      await page.goto(LESSON)
      // One page: the first part is a section of the page, and the footer reads on
      await expect(page.locator('#step-0')).toBeAttached()
      await expect(page.getByRole('button', { name: T[lang].read })).toBeVisible()
      await expect(current(page).getByRole('radio')).toHaveCount(0)
      await page.getByRole('button', { name: T[lang].read }).click()
      // Earlier parts stay on the page; no back arrow
      await expect(page.locator('#step-0')).toBeAttached()
      await expect(page.locator('#step-1')).toBeAttached()
      expect(await readThrough(page, lang)).toBeGreaterThanOrEqual(2)
      const saved = JSON.parse((await page.evaluate(() => localStorage.getItem('progress:v2')))!)
      expect(saved.lessonsDone).toContain(KEY)
      expect(saved.streak.count).toBe(1)
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
      // Learn marks it done
      await page.goto('course/digital-marketing')
      await expect(page.getByRole('link', { name: new RegExp(T[lang].nav) }).first()).toBeVisible()
    })

test('a half-read lesson resumes where it was, fits 320px and passes axe', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 })
  await start(page)
  await page.goto(LESSON)
  await page.getByRole('button', { name: 'Continue reading' }).click()
  await expect(page.locator('#step-1')).toBeAttached()
  const shown = await page.locator('section[id^="step-"]').count()
  await page.reload()
  await expect(page.locator('section[id^="step-"]')).toHaveCount(shown)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
  await page.waitForTimeout(500) // entrance animation
  const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze()
  const serious = violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')
  expect(serious.map((v) => `${v.id}: ${v.nodes[0]?.target}`)).toEqual([])
})

test('Home offers Digital Marketing beside Investing, and its path lists the four units', async ({ page }) => {
  await start(page)
  await page.goto('')
  await page.getByRole('link', { name: /Digital Marketing/ }).first().click()
  await expect(page).toHaveURL(/\/course\/digital-marketing$/)
  for (const unit of ['The digital marketing revolution', 'Dominance through efficiency', 'Dominance through democracy', 'Digital marketing in practice'])
    await expect(page.getByText(unit).first()).toBeVisible()
})

test('on a laptop, a lesson opened by link opens its course in the sidebar and marks the lesson', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await start(page)
  await page.goto(LESSON)
  const outline = page.getByRole('navigation', { name: 'Courses' })
  await expect(outline.getByRole('button', { name: /Digital Marketing/ })).toHaveAttribute('aria-expanded', 'true')
  await expect(outline.getByRole('link', { name: /From analog to digital/ })).toHaveAttribute('aria-current', 'page')
})

// Economics for Decision Makers: the third offered course, also a reading course
for (const lang of ['en', 'ar'] as const)
  test(`Economics: Home offers it and its first lesson reads through (${lang})`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await start(page, lang)
    await page.goto('')
    await page.getByRole('link', { name: lang === 'en' ? /Economics for Decision Makers/ : /الاقتصاد لصنّاع القرار/ }).first().click()
    await expect(page).toHaveURL(/\/course\/economics$/)
    await page.goto('course/economics/causality/learn/experiment')
    await expect(page.locator('#step-0')).toBeAttached()
    expect(await readThrough(page, lang, causality)).toBeGreaterThanOrEqual(2)
    const saved = JSON.parse((await page.evaluate(() => localStorage.getItem('progress:v2')))!)
    expect(saved.lessonsDone).toContain('economics/causality/experiment')
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
  })
