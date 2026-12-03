import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Blocks } from '../../components/content/Blocks'
import contentStyles from '../../components/content/content.module.css'
import { coursePath, getCourse, isReading } from '../../content/courses'
import { SIMULATOR_ON } from '../../content/features'
import { safeHtml } from '../../components/content/safeHtml'
import type { Module } from '../../content/types'
import { useLocalized } from '../../content/useLocalized'
import { useModule } from '../../content/useModule'
import { useProgress } from '../../state/useProgress'
import { useWallet } from '../../state/usePlayground'
import { ModuleQuestionsContext } from '../../components/content/moduleQuestions'
import { completeLesson as afterLesson, doubleToday, earnedFreeze, localDay, payoutFor, STREAK_MILESTONES } from '../../domain/progress'
import { PAY_PER_CORRECT } from '../../domain/money'
import { levelUp as reachedLevel } from '../../domain/levels'
import { newBadges, playgroundFacts, progressFacts, unitFacts } from '../../domain/badges'
import { buzz, useCountUp } from '../../components/motion/motion'
import { learnHref, lessonKey, lessonsFor, readTo, type CardStep, type Lesson } from '../../domain/lessons'
import { clearLessonRun, lessonRunStore, saveLessonRun } from '../../state/lessonRun'
import { saveBadges } from '../../state/useBadges'
import { SpaceGuide } from './SpaceGuide'
import { PracticeBlock } from '../../components/playground/PracticeBlock'
import { ActivityDoneContext } from '../../components/content/activityDone'
import { activityIn } from '../../domain/activities'
import { practiceDone } from '../../domain/playground/practice'
import { playgroundStore } from '../../state/playground'
import { useStore } from '../../state/useStore'
import { LessonGate } from './LessonGate'
import { canOpenLesson, lessonOrder } from '../../domain/access'
import { useGuestLimited } from '../../state/useAccess'
import { useTrail } from '../../state/useTrail'
import { useWide } from '../../state/useWide'
import { moneyText } from '../../i18n'
import {
  AnswerFeedback,
  LessonFooter,
  LessonSummary,
  LessonTopBar,
  playAnswerSound,
  QuestionCard,
  useLessonKeys,
} from './LessonParts'
import styles from './LessonPage.module.css'

/** Route `/course/:courseId/:moduleId/learn/:lessonId`: one roadmap lesson. */
export function LessonRoute() {
  const { courseId, moduleId, lessonId } = useParams<{ courseId: string; moduleId: string; lessonId: string }>()
  const { t } = useTranslation()
  const { mod, loading, notFound } = useModule(courseId, moduleId)
  const lessons = useMemo(() => (mod ? lessonsFor(mod) : []), [mod])
  const index = lessons.findIndex((l) => l.id === lessonId)

  if (!getCourse(courseId) || notFound) return <p>{t('moduleNotFound')}</p>
  if (loading || !mod) return <p>{t('loading')}</p>
  if (index === -1) return <p>{t('pageNotFound')}</p>
  // Keyed by lesson so "Continue" to the next lesson starts fresh.
  return (
    <GuestCheck courseId={mod.courseId} moduleId={mod.id} lessonId={lessons[index].id}>
      <CardRun key={lessonId} mod={mod} lesson={lessons[index]} />
    </GuestCheck>
  )
}

/** Guests open only the first lessons of a course (when accounts exist) and the ones they already finished; the rest show
 *  the sign-up gate. */
function GuestCheck({ courseId, moduleId, lessonId, children }: { courseId: string; moduleId: string; lessonId: string; children: ReactNode }) {
  const { t } = useTranslation()
  const guest = useGuestLimited()
  const { chapters, loaded } = useTrail(courseId)
  const { progress } = useProgress()
  if (!guest || progress.lessonsDone.includes(lessonKey(courseId, moduleId, lessonId))) return children
  if (!loaded) return <p>{t('loading')}</p>
  return canOpenLesson(lessonOrder(chapters), moduleId, lessonId, guest) ? children : <LessonGate />
}

/** A lesson run: its small content cards, then its questions. Keyed by lesson, so the next lesson starts fresh. */
function CardRun({ mod, lesson }: { mod: Module; lesson: Lesson }) {
  const t = useLocalized()
  const { t: tUi } = useTranslation()
  const navigate = useNavigate()
  const { progress, recordLessonAnswer, completeLesson } = useProgress()
  const wallet = useWallet()
  const { steps } = lesson
  const total = steps.filter((s) => s.kind === 'question').length
  const startedAt = useRef(Date.now())
  // Does finishing this lesson pay? Decided once, on arrival: finishing it marks it done.
  const [pays] = useState(() => payoutFor(progress, 1, lessonKey(mod.courseId, mod.id, lesson.id)) > 0)

  const key = lessonKey(mod.courseId, mod.id, lesson.id)
  // Where they left off, if they quit this lesson half way (not on a replay: that starts from the top)
  const [resume] = useState(() => {
    const run = lessonRunStore.get()
    return pays && run?.key === key && run.index < steps.length ? run : null
  })
  // On a laptop the lesson reads as one page: every step so far stays on screen, and plain reading runs on (readTo)
  // A reading course reads as one page on every screen; card courses do so on a laptop
  const reading = isReading(mod.courseId)
  const wide = useWide() || reading
  const [index, setIndex] = useState(() => (wide ? readTo(steps, resume?.index ?? 0) : (resume?.index ?? 0)))
  const resumedAnswer = resume?.answers[resume.index]
  const [selected, setSelected] = useState<number | null>(resumedAnswer?.settled ? resumedAnswer.selected : null)
  const [checked, setChecked] = useState(!!resumedAnswer?.settled)
  // Each question's answer, by step: the first try is the score (and the review boxes); `settled` once it was right or
  // tried twice. Going back to it shows it as answered; nothing is scored twice, however the learner moves around.
  const [answers, setAnswers] = useState<Record<number, { first: boolean; selected: number; settled: boolean }>>(resume?.answers ?? {})
  const correctCount = Object.values(answers).filter((a) => a.first).length
  const [done, setDone] = useState(false)
  const [paid, setPaid] = useState(0)
  const [freezeEarned, setFreezeEarned] = useState(false)
  const [streakHit, setStreakHit] = useState(0)
  const [seconds, setSeconds] = useState(0)
  // 0 = first try at this question; 1 = a second try (the first was wrong): that one reveals the answer and carries on.
  const [attempt, setAttempt] = useState(resumedAnswer && !(resumedAnswer.settled && resumedAnswer.first) ? 1 : 0)
  // After the last step: the lesson to go to next (the first one not finished yet)
  const { next, chapters, course } = useTrail(mod.courseId)
  // "2× today": decided on arrival, like `pays` (the day's first lesson, with a streak of 3+ days)
  const [double] = useState(() => pays && doubleToday(progress, localDay()))
  const rate = PAY_PER_CORRECT * (double ? 2 : 1)
  // What finishing earned beyond money: a new level, badges, a finished unit or course
  const [levelReached, setLevelReached] = useState<number | null>(null)
  const [badgesEarned, setBadgesEarned] = useState<string[]>([])
  const [ending, setEnding] = useState<{ kind: 'unit' | 'course'; title: string; href: string } | undefined>()

  // Keep the place while the lesson is unfinished
  useEffect(() => {
    if (pays && !done) saveLessonRun({ key, index, answers })
  }, [pays, done, key, index, answers])

  const step = steps[index]
  const isLast = index === steps.length - 1
  // A practice step: the live simulator under the card, and Next waits for the task (not on a replay)
  const pg = useStore(playgroundStore)
  const practiceTask = step.kind === 'content' ? step.blocks.find((b) => b.type === 'practice')?.task : undefined
  const replay = progress.lessonsDone.includes(lessonKey(mod.courseId, mod.id, lesson.id))
  // An activity step (guess, choice, sort, myth): Next waits until it is answered, the first time through
  const [activitiesDone, setActivitiesDone] = useState<Record<number, true>>({})
  const activity = step.kind === 'content' ? activityIn(step.blocks) : undefined
  const blocked = (!!practiceTask && !replay && !practiceDone(practiceTask, pg)) || (!!activity && !replay && !activitiesDone[index])
  const question = step.kind === 'question' ? step.question : undefined
  const isCorrect = checked && question !== undefined && selected === question.answer
  const retry = checked && !isCorrect && attempt === 0 // a wrong first try can be tried again
  const settled = checked && !retry // right, or the second try

  // Each step starts at the top of the screen. On a laptop the page grows instead: the first newly shown step scrolls
  // into view and takes the focus (for the keyboard and screen readers).
  const reveal = useRef<number | null>(null)
  useEffect(() => {
    const from = reveal.current
    reveal.current = null
    // (Statements, not `return window.scrollTo(...)`: newer browsers return a promise from it, and an effect must not)
    if (!wide || from === null) {
      window.scrollTo({ top: 0 })
      return
    }
    const el = document.getElementById(`step-${from}`)
    if (!el) return
    el.focus({ preventScroll: true })
    el.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }, [index, wide])

  function check() {
    if (!question || selected === null || checked) return
    const right = selected === question.answer
    const firstTry = !answers[index]
    setChecked(true)
    setAnswers((a) => ({ ...a, [index]: { first: firstTry ? right : a[index].first, selected, settled: right || !firstTry } }))
    // Only the first try counts for the score and the review boxes.
    if (firstTry) recordLessonAnswer(question.id, selected, right)
    playAnswerSound(right)
    if (right && firstTry) buzz()
  }

  function tryAgain() {
    setAttempt(1)
    setSelected(null)
    setChecked(false)
  }

  /** Show step `i` as the learner left it: an answered question read-only, a question tried once on its second try. */
  function enter(i: number) {
    const a = answers[i]
    setIndex(i)
    setSelected(a?.settled ? a.selected : null)
    setChecked(!!a?.settled)
    setAttempt(a && !(a.settled && a.first) ? 1 : 0)
  }

  /** The step before this one (the arrow by ✕). */
  function back() {
    if (index > 0) enter(index - 1)
  }

  /** "Re-read the lesson card": back to the last content card before this question. On a laptop that card is still on
   *  the page above, so it scrolls there and the question waits for its second try. */
  function reread() {
    const before = steps.slice(0, index).map((s, i) => [s, i] as const).filter(([s]) => s.kind === 'content').pop()
    if (!before) return tryAgain()
    if (wide) {
      tryAgain()
      document.getElementById(`step-${before[1]}`)?.scrollIntoView({ block: 'start' })
      return
    }
    enter(before[1])
  }

  function advance() {
    if (isLast) {
      const today = localDay()
      setPaid(payoutFor(progress, correctCount, key, today))
      const seconds = Math.round((Date.now() - startedAt.current) / 1000)
      const after = afterLesson(progress, correctCount, today, key, total, seconds)
      // A new level, new badges, and whether this lesson finished its unit or the whole course
      const units = chapters.map((c) => ({ c, keys: c.lessons.map((l) => lessonKey(course.id, c.id, l.id)) }))
      const unitsBefore = unitFacts(units.map((u) => u.keys), progress.lessonsDone)
      const unitsAfter = unitFacts(units.map((u) => u.keys), after.lessonsDone)
      setLevelReached(reachedLevel(progress, after))
      const facts = { ...progressFacts(after, today), ...unitsAfter, ...playgroundFacts(pg) }
      setBadgesEarned(newBadges(progress, facts))
      const unit = units.find((u) => u.keys.includes(key))
      if (unitsAfter.courseDone && !unitsBefore.courseDone) setEnding({ kind: 'course', title: t(course.title), href: `/certificate/${course.id}` })
      else if (unit && unit.keys.every((k) => after.lessonsDone.includes(k)) && !unit.keys.every((k) => progress.lessonsDone.includes(k)))
        setEnding({ kind: 'unit', title: t(unit.c.title), href: `/certificate/${course.id}/${unit.c.id}` })
      setFreezeEarned(earnedFreeze(progress, after, today))
      // A streak milestone reached by this very lesson gets its own line on the summary
      setStreakHit(after.streak.count > progress.streak.count && STREAK_MILESTONES.includes(after.streak.count) ? after.streak.count : 0)
      setSeconds(seconds)
      completeLesson(correctCount, key, total, seconds)
      saveBadges(facts)
      clearLessonRun(key)
      setDone(true)
      return
    }
    if (wide) {
      reveal.current = index + 1
      return enter(readTo(steps, index + 1))
    }
    enter(index + 1)
  }

  // Right first tries in a row, up to this step (lesson text between questions does not break the run)
  let combo = 0
  for (let i = index; i >= 0; i--) {
    if (steps[i].kind !== 'question') continue
    if (!answers[i]?.first) break
    combo++
  }
  // The wallet counts up to its new total on Lesson complete
  const shownWallet = useCountUp(done ? wallet - paid : wallet, wallet)

  const onEnter = question && !checked ? check : retry ? tryAgain : blocked ? () => {} : advance
  // On a practice step, Enter belongs to the simulator's own buttons
  useLessonKeys({ enabled: !done && !practiceTask, onEnter, question, checked, onPick: setSelected })

  if (done) {
    return (
      <LessonSummary
        subtitle={SIMULATOR_ON ? tUi('lessonSummaryBank', { title: t(lesson.title), money: moneyText(shownWallet) }) : t(lesson.title)}
        double={SIMULATOR_ON && double && paid > 0}
        levelUp={levelReached}
        badges={badgesEarned}
        ending={ending}
        seconds={seconds}
        // With the wallet hidden, nothing about money shows (0: no payout line, no "practice pays nothing")
        payout={!SIMULATOR_ON ? 0 : pays ? paid : undefined}
        correct={correctCount}
        total={total}
        freezeEarned={freezeEarned}
        streakHit={streakHit}
        // Straight into the next lesson; Learn is one tap away
        action={next ? tUi('lessonNext') : tUi('lessonContinue')}
        onAction={() => navigate(next ? learnHref(mod.courseId, next.mod.id, next.lesson.id) : coursePath(mod.courseId))}
        secondary={next ? tUi('backToLearning') : undefined}
        onSecondary={() => navigate(coursePath(mod.courseId))}
      />
    )
  }

  /** One step: a content card (with its activity or practice task) or a question. Earlier questions on the laptop's
   *  page show read-only, as answered. */
  function stepView(s: CardStep, i: number) {
    const current = i === index
    if (s.kind === 'content') {
      const task = s.blocks.find((b) => b.type === 'practice')?.task
      return (
        <>
          {/* key: a new card replays the entrance animation. */}
          <div key={i} className={`${styles.card} ${contentStyles.content}`}>
            {s.heading && (
              <p className={styles.kicker}>
                {t(s.heading.label)}
                {lesson.parts > 1 && ` · ${lesson.part}/${lesson.parts}`}
              </p>
            )}
            {s.heading?.html && <div dangerouslySetInnerHTML={safeHtml(t(s.heading.html))} />}
            <ActivityDoneContext.Provider value={() => setActivitiesDone((d) => ({ ...d, [i]: true }))}>
              <Blocks blocks={s.blocks} />
            </ActivityDoneContext.Provider>
            {/* Whatever room is left under the step, the guide fills it (nothing when the step fills the screen). */}
            {current && !reading && !task && !activityIn(s.blocks) && <SpaceGuide blocks={s.blocks} step={i} />}
          </div>
          {wide && task && <PracticeBlock task={task} />}
        </>
      )
    }
    if (!current) {
      const a = answers[i]
      return (
        <div className={styles.card}>
          <QuestionCard question={s.question} kicker={tUi('quickCheck')} selected={a?.selected ?? null} checked={!!a?.settled} onSelect={() => {}} />
        </div>
      )
    }
    return (
      <div key={i} className={styles.card}>
        <QuestionCard question={s.question} kicker={tUi('quickCheck')} selected={selected} checked={checked} reveal={!retry} onSelect={setSelected} />
      </div>
    )
  }

  const continueLabel = isLast ? tUi('lessonFinish') : tUi('lessonContinue')

  return (
    <ModuleQuestionsContext.Provider value={mod.questions}>
      <div className={`${styles.lesson} ${wide ? styles.reading : ''}`}>
        {/* On a laptop earlier steps stay on the page above, so there is no back arrow */}
        <LessonTopBar quitTo={coursePath(mod.courseId)} done={index + (settled ? 1 : 0)} total={steps.length} onBack={index > 0 && !wide ? back : undefined} />

        {wide ? (
          // A laptop (or a reading course): the lesson so far as one page, the current step last
          steps.slice(0, index + 1).map((s, i) => (
            <section key={i} id={`step-${i}`} tabIndex={-1} className={styles.readStep} aria-current={i === index ? 'step' : undefined}>
              {stepView(s, i)}
            </section>
          ))
        ) : (
          <>
            {stepView(step, index)}
            {practiceTask && <PracticeBlock task={practiceTask} />}
          </>
        )}

        {question && !checked ? (
          <LessonFooter action={tUi('check')} disabled={selected === null} onAction={check} />
        ) : (
          <LessonFooter
            tone={question ? (isCorrect ? 'right' : 'wrong') : undefined}
            paid={SIMULATOR_ON && !!question && isCorrect && pays && !!answers[index]?.first}
            feedback={
              question && (
                <AnswerFeedback question={question} correct={isCorrect} pays={SIMULATOR_ON && pays && !!answers[index]?.first} firstTry={retry} rate={rate} combo={isCorrect && answers[index]?.first ? combo : 0} />
              )
            }
            action={question ? (retry ? tUi('tryAgain') : continueLabel) : reading ? (isLast ? tUi('lessonFinish') : tUi('readOn')) : tUi('nextBtn')}
            disabled={blocked}
            onAction={retry ? tryAgain : advance}
            secondary={retry ? tUi('reread') : undefined}
            onSecondary={reread}
          />
        )}
      </div>
    </ModuleQuestionsContext.Provider>
  )
}
