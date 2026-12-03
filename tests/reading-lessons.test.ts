import { describe, expect, it } from 'vitest'
import { checkedCourses } from '../src/content/courses'
import type { Block, Module } from '../src/content/types'
import { blockWords } from '../src/domain/chunks'
import { lessonsFor } from '../src/domain/lessons'

// Reading courses (`format: 'reading'`): one longer lesson per section, read as one page, with its quick checks inline.
// The shape follows a stand-alone lesson: what you will learn, three to five parts with a check after some of them,
// then the key takeaways.
async function readingModules() {
  const mods: Module[] = []
  for (const course of checkedCourses) if (course.format === 'reading') for (const load of Object.values(course.loaders)) mods.push(await load())
  return mods
}

/** Words of text in one language. */
function words(blocks: Block[], lang: 'en' | 'ar') {
  return blocks.reduce((n, b) => {
    if (lang === 'en') return n + blockWords(b)
    // blockWords counts the English text; swap each Localized to its Arabic side to count that one
    const swapped = JSON.parse(JSON.stringify(b), (_k, v) => (v && typeof v === 'object' && 'en' in v && 'ar' in v ? { ...v, en: v.ar } : v))
    return n + blockWords(swapped)
  }, 0)
}

describe('reading lessons', () => {
  it('there is at least one reading course to check', async () => {
    expect((await readingModules()).length).toBeGreaterThan(0)
  })

  it('every lesson has 450 to 1,600 words in each language', async () => {
    const off: string[] = []
    for (const mod of await readingModules())
      for (const lesson of lessonsFor(mod)) {
        const blocks = lesson.steps.flatMap((s) => (s.kind === 'content' ? s.blocks : []))
        for (const lang of ['en', 'ar'] as const) {
          const n = words(blocks, lang)
          if (n < 450 || n > 1600) off.push(`${mod.courseId}/${mod.id}/${lesson.id} (${lang}): ${n} words`)
        }
      }
    expect(off).toEqual([])
  })

  it('every lesson has 2 to 4 quick checks, inline: never first, and no run of more than 900 words without one', async () => {
    const off: string[] = []
    for (const mod of await readingModules())
      for (const lesson of lessonsFor(mod)) {
        const where = `${mod.courseId}/${mod.id}/${lesson.id}`
        const checks = lesson.steps.filter((s) => s.kind === 'question').length
        if (checks < 2 || checks > 4) off.push(`${where}: ${checks} checks`)
        if (lesson.steps[0]?.kind !== 'content') off.push(`${where}: starts with a question`)
        // The text after the last check is the wrap-up, so only runs that end in a check count
        let run = 0
        for (const s of lesson.steps) {
          if (s.kind === 'content') run += words(s.blocks, 'en')
          else {
            if (run > 900) off.push(`${where}: ${run} words before a check`)
            run = 0
          }
        }
      }
    expect(off).toEqual([])
  })

  it('every lesson opens with what you will learn and ends with the key takeaways', async () => {
    const off: string[] = []
    for (const mod of await readingModules())
      for (const lesson of lessonsFor(mod)) {
        const blocks = lesson.steps.flatMap((s) => (s.kind === 'content' ? s.blocks : []))
        if (blocks[0]?.type !== 'objectives') off.push(`${mod.courseId}/${mod.id}/${lesson.id}: no objectives first`)
        if (blocks.at(-1)?.type !== 'takeaways') off.push(`${mod.courseId}/${mod.id}/${lesson.id}: no takeaways last`)
      }
    expect(off).toEqual([])
  })
})
