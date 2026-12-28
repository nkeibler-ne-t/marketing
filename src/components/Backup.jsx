import { useEffect, useRef, useState } from 'react'
import { BACKUPS, comparisonCopy, impact, money } from '../data.js'
import { go } from '../nav.js'
import { TalkLink } from './Chrome.jsx'

const TEAM_MIN = 5
const TEAM_MAX = 150
const RATE_MIN = 25
const RATE_MAX = 250

export default function Backup() {
  const [choiceId, setChoiceId] = useState(null)
  const [team, setTeam] = useState(18)
  const [hourly, setHourly] = useState(75)
  const [phase, setPhase] = useState('idle')
  const [runId, setRunId] = useState(0)
  const [shown, setShown] = useState(0)
  const headingRef = useRef(null)
  const resultRef = useRef(null)
  const choice = BACKUPS.find((item) => item.id === choiceId) ?? null

  useEffect(() => {
    headingRef.current?.focus()
  }, [])

  useEffect(() => {
    if (phase !== 'run' || !choice) return undefined
    const steps = choice.steps.length
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setShown(steps + 1)
      return undefined
    }
    setShown(1)
    const timers = []
    for (let step = 2; step <= steps + 1; step += 1) {
      timers.push(window.setTimeout(() => setShown(step), (step - 1) * 700))
    }
    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [phase, runId, choice])

  useEffect(() => {
    if (choice && shown > choice.steps.length) {
      resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
  }, [shown, choice])

  function pick(id) {
    setChoiceId(id)
    setPhase('idle')
    setShown(0)
  }

  function changeTeam(value) {
    setTeam(value)
    setPhase('idle')
    setShown(0)
  }

  function changeHourly(value) {
    setHourly(value)
    setPhase('idle')
    setShown(0)
  }

  const running = phase === 'run' && choice
  const resultsReady = Boolean(running && shown > choice.steps.length)
  const mine = choice ? impact(choice, team, hourly) : null

  return (
    <div className="mx-auto max-w-5xl px-4 pb-4 pt-6 sm:px-6 sm:pt-10">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">The 6:00 PM backup test</p>
      <h1
        ref={headingRef}
        tabIndex={-1}
        className="font-display mt-2 max-w-3xl text-3xl font-semibold leading-tight text-navy outline-none sm:text-5xl"
      >
        What a 9:00 AM ransomware hit costs with the backup you have.
      </h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-muted">
        Pick the closest match. The dollars are a planning sketch for your team, not a quote. Busy people snooze
        reminders. That is why a real backup has to happen without asking.
      </p>

      <fieldset className="mt-6">
        <legend className="font-display text-lg font-semibold text-navy">Which backup is closest?</legend>
        <div className="mt-3 grid gap-3 lg:grid-cols-3">
          {BACKUPS.map((backup) => {
            const selected = backup.id === choiceId
            return (
              <button
                key={backup.id}
                type="button"
                aria-pressed={selected}
                onClick={() => pick(backup.id)}
                className={`rounded-2xl border bg-white p-4 text-left ${
                  selected ? 'border-blue shadow-[0_0_0_3px_rgba(0,103,177,0.15)]' : 'border-line'
                }`}
              >
                <span className="block font-display text-base font-semibold leading-snug text-navy">{backup.title}</span>
                <span className="mt-2 block text-sm leading-relaxed text-muted">{backup.blurb}</span>
              </button>
            )
          })}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-5 rounded-3xl border border-line bg-white p-5 sm:grid-cols-2 sm:p-6">
        <div>
          <label htmlFor="team-size" className="flex items-baseline justify-between gap-3">
            <span className="font-medium text-navy">Team size</span>
            <span className="font-display text-2xl font-semibold text-blue">{team}</span>
          </label>
          <input
            id="team-size"
            type="range"
            min={TEAM_MIN}
            max={TEAM_MAX}
            step={1}
            value={team}
            onChange={(event) => changeTeam(Number(event.target.value))}
            aria-valuemin={TEAM_MIN}
            aria-valuemax={TEAM_MAX}
            aria-valuenow={team}
            aria-valuetext={`${team} people`}
          />
          <div className="flex justify-between text-xs text-muted">
            <span>{TEAM_MIN}</span>
            <span>{TEAM_MAX}</span>
          </div>
        </div>
        <div>
          <label htmlFor="hourly-cost" className="flex items-baseline justify-between gap-3">
            <span className="font-medium text-navy">Average hourly cost or revenue per person</span>
            <span className="font-display text-2xl font-semibold text-blue">{money(hourly)}</span>
          </label>
          <input
            id="hourly-cost"
            type="range"
            min={RATE_MIN}
            max={RATE_MAX}
            step={5}
            value={hourly}
            onChange={(event) => changeHourly(Number(event.target.value))}
            aria-valuemin={RATE_MIN}
            aria-valuemax={RATE_MAX}
            aria-valuenow={hourly}
            aria-valuetext={`${money(hourly)} per hour`}
          />
          <div className="flex justify-between text-xs text-muted">
            <span>{money(RATE_MIN)}</span>
            <span>{money(RATE_MAX)}</span>
          </div>
        </div>
        <p className="text-sm leading-relaxed text-muted sm:col-span-2">
          {team} people × {money(hourly)} an hour. Use payroll, billable time, or the revenue you would rather not pause.
        </p>
      </div>

      <div className="mt-5 flex flex-col items-start gap-2">
        <button
          type="button"
          className="cta disabled:cursor-not-allowed disabled:opacity-50"
          disabled={!choice}
          onClick={() => {
            setRunId((value) => value + 1)
            setPhase('run')
            setShown(0)
          }}
        >
          Simulate a 9:00 AM ransomware hit
        </button>
        {!choice && <p className="text-sm text-muted">Pick the backup closest to what you have today.</p>}
      </div>

      {running && (
        <section className="mt-6" aria-live="polite">
          <h2 className="font-display text-2xl font-semibold text-navy">{choice.resultTitle}</h2>
          <ol className="timeline mt-4">
            {choice.steps.map((step, index) => (
              <li
                key={step.time}
                className={`rounded-2xl border border-line bg-white p-4 ${index < shown ? 'is-on' : ''}`}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-orange">{step.time}</p>
                <p className="font-display mt-1 text-lg font-semibold text-navy">{step.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{step.body}</p>
              </li>
            ))}
          </ol>

          {resultsReady && mine && (
            <div ref={resultRef} className="mt-4 rounded-3xl border border-line bg-white p-5 sm:p-6">
              <div className="grid gap-3 sm:grid-cols-2">
                <Metric label="Time until people can work" value={choice.recoveryLabel} detail={`${choice.recoveryHours} hours in the math`} />
                <Metric label="Work that has to be redone" value={choice.dataLossLabel} detail={`${choice.dataLossHours} hours per person`} />
                <Metric label="Estimated downtime" value={money(mine.downtime)} detail={`${team} × ${money(hourly)} × ${choice.recoveryHours} hours`} />
                <Metric label="Recreating lost work" value={money(mine.rework)} detail={`${team} × ${money(hourly)} × ${choice.dataLossHours} hours`} />
              </div>

              <div className="mt-6">
                <p className="text-sm font-medium text-navy">Hours until the office can work</p>
                <Bar
                  label={choice.recoveryLabel}
                  hours={choice.recoveryHours}
                  max={Math.max(choice.recoveryHours, choice.id === 'immutable' ? 24 : 24)}
                  tone="orange"
                />
                <Bar
                  label={choice.id === 'immutable' ? 'Snoozed reminder, for contrast' : 'Tested immutable backups'}
                  hours={choice.id === 'immutable' ? 24 : 3}
                  max={24}
                  tone="blue"
                />
              </div>

              <p className="mt-5 leading-relaxed text-ink">{comparisonCopy(choice, team, hourly)}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Downtime dollars are people × hourly rate × hours until work resumes. Recreate dollars are the hours of
                work that no longer exist. A sketch for the conversation, not a prediction. The Charlotte team sizes
                backup and disaster recovery to the risk, not to a gadget in a drawer.
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <TalkLink />
                <button type="button" className="ghost" onClick={() => go('inbox')}>
                  Try Spot the Phish
                </button>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  )
}

function Metric({ label, value, detail }) {
  return (
    <div className="rounded-2xl bg-paper px-4 py-4">
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">{label}</p>
      <p className="font-display mt-1 text-2xl font-semibold text-navy sm:text-3xl">{value}</p>
      <p className="mt-1 text-xs text-muted">{detail}</p>
    </div>
  )
}

function Bar({ label, hours, max, tone }) {
  const width = Math.max(8, Math.round((hours / max) * 100))
  return (
    <div className="mt-2">
      <div className="mb-1 flex justify-between text-xs text-muted">
        <span>{label}</span>
        <span>{hours}h</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-line">
        <div
          className={`h-full rounded-full ${tone === 'orange' ? 'bg-orange' : 'bg-blue'}`}
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  )
}
