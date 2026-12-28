import { useEffect, useRef, useState } from 'react'
import {
  MESSAGES,
  feedbackHeadline,
  feedbackNote,
  scoreMessages,
  shareText,
} from '../data.js'
import { go } from '../nav.js'
import { TalkLink } from './Chrome.jsx'

function answerLabel(value) {
  return value === 'phish' ? 'phish' : 'legit'
}

export default function Phish() {
  const [cursor, setCursor] = useState(0)
  const [answers, setAnswers] = useState({})
  const [showScore, setShowScore] = useState(false)
  const [listMode, setListMode] = useState(true)
  const [nudge, setNudge] = useState(false)
  const [copied, setCopied] = useState(false)
  const [manual, setManual] = useState('')
  const headingRef = useRef(null)
  const message = MESSAGES[cursor]
  const answer = answers[message.id]
  const revealed = Boolean(answer)
  const score = scoreMessages(answers)
  const firstOpen = MESSAGES.findIndex((item) => !answers[item.id])

  useEffect(() => {
    headingRef.current?.focus()
  }, [showScore])

  useEffect(() => {
    setNudge(false)
  }, [cursor])

  function choose(verdict) {
    if (revealed) return
    setAnswers((current) => ({ ...current, [message.id]: verdict }))
  }

  function openMessage(index) {
    if (firstOpen !== -1 && index > firstOpen) return
    setCursor(index)
    setShowScore(false)
    setListMode(false)
  }

  function restart() {
    setAnswers({})
    setCursor(0)
    setShowScore(false)
    setListMode(true)
    setCopied(false)
    setManual('')
  }

  async function copyResult() {
    const text = shareText({
      correct: score.correct,
      total: score.total,
      href: `${window.location.origin}${window.location.pathname}#inbox`,
    })
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setManual('')
    } catch {
      setCopied(false)
      setManual(text)
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 pb-4 pt-6 sm:px-6 sm:pt-10">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">Spot the Phish</p>
      <h1
        ref={headingRef}
        tabIndex={-1}
        className="font-display mt-2 text-3xl font-semibold text-navy outline-none sm:text-5xl"
      >
        60-second inbox challenge
      </h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-muted">
        Harbor Street Supply is fictional, and so is every message. Domains end in .example so nothing is live. Judge
        them the way you would a .com: is it actually the company it claims?
      </p>

      {showScore ? (
        <ScoreCard
          score={score}
          copied={copied}
          manual={manual}
          onCopy={copyResult}
          onRestart={restart}
        />
      ) : (
        <div className="mt-6 overflow-hidden rounded-3xl border border-line bg-white shadow-[0_18px_50px_rgba(15,58,101,0.07)]">
          <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
            <p className="font-display font-semibold text-navy">Inbox · Harbor Street Supply</p>
            <p className="text-sm text-muted">
              {Object.keys(answers).length} of {MESSAGES.length} called
            </p>
          </div>
          <div className="md:grid md:grid-cols-[250px_1fr]">
            <div className={`${listMode ? 'block' : 'hidden'} border-line md:block md:border-r`}>
              <ul>
                {MESSAGES.map((item, index) => {
                  const locked = firstOpen !== -1 && index > firstOpen
                  const picked = answers[item.id]
                  const active = index === cursor
                  return (
                    <li key={item.id} className="border-b border-line last:border-b-0">
                      <button
                        type="button"
                        disabled={locked}
                        onClick={() => openMessage(index)}
                        className={`w-full px-4 py-3 text-left disabled:cursor-not-allowed disabled:opacity-45 ${
                          active ? 'bg-blue/5' : 'bg-white'
                        }`}
                        aria-current={active ? 'true' : undefined}
                      >
                        <span className="flex items-baseline justify-between gap-3">
                          <span className="font-medium text-navy">{item.fromName}</span>
                          <span className="shrink-0 text-xs text-muted">{item.time}</span>
                        </span>
                        <span className="mt-1 block text-sm text-ink">{item.subject}</span>
                        <span className="mt-1 block truncate text-xs text-muted">{item.preview}</span>
                        {picked && (
                          <span
                            className={`mt-2 inline-block text-xs font-semibold ${
                              picked === item.verdict ? 'text-good' : 'text-bad'
                            }`}
                          >
                            {picked === item.verdict ? 'Caught' : 'Missed'} · {item.verdict === 'phish' ? 'Phish' : 'Legit'}
                          </span>
                        )}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>

            <article className={`${listMode ? 'hidden' : 'block'} px-4 py-4 sm:px-6 sm:py-5 md:block`}>
              <button type="button" className="mb-3 text-sm font-medium text-blue md:hidden" onClick={() => setListMode(true)}>
                ← Inbox
              </button>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                {message.channel === 'text' ? 'Text message' : 'Email'} · {message.time}
              </p>
              <h2 className="font-display mt-1 text-2xl font-semibold text-navy">{message.subject}</h2>

              <div
                className={`mt-4 rounded-2xl px-4 py-3 ${
                  revealed
                    ? message.verdict === 'phish'
                      ? 'bg-bad-bg ring-1 ring-bad/20'
                      : 'bg-good-bg ring-1 ring-good/20'
                    : 'bg-paper ring-1 ring-line'
                }`}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Sender</p>
                <p className="mt-1 font-medium text-navy">{message.fromName}</p>
                <p className="mt-1 break-all font-mono text-sm text-ink">{message.fromDetail}</p>
              </div>

              <div className="mt-4 space-y-3 text-[15px] leading-relaxed">
                {message.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              {message.attachment && (
                <p className="mt-4 inline-flex rounded-xl border border-line bg-paper px-3 py-2 text-sm text-navy">
                  {message.attachment}
                  <span className="ml-2 text-muted">Not a real file</span>
                </p>
              )}

              <div
                className={`mt-4 rounded-2xl px-4 py-3 ${
                  revealed && message.linkUrl
                    ? 'bg-bad-bg ring-1 ring-bad/20'
                    : revealed
                      ? 'bg-good-bg ring-1 ring-good/20'
                      : 'bg-paper ring-1 ring-line'
                }`}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                  {message.linkUrl ? 'Real URL' : 'Links'}
                </p>
                {message.linkUrl ? (
                  <>
                    <button
                      type="button"
                      className="mt-2 rounded-lg bg-navy px-3 py-2 text-sm font-medium text-white"
                      onClick={() => setNudge(true)}
                    >
                      {message.linkLabel}
                    </button>
                    <p className="mt-3 break-all font-mono text-sm text-ink">{message.linkUrl}</p>
                    {nudge && !revealed && (
                      <p className="mt-2 text-sm text-navy">
                        Nothing opened. On a real phone or laptop, this is where a lookalike page would ask you to sign
                        in. The destination is the address above.
                      </p>
                    )}
                  </>
                ) : (
                  <p className="mt-1 text-sm text-ink">No link and no attachment. Nothing is asking for a click.</p>
                )}
              </div>

              {revealed ? (
                <div
                  role="status"
                  className={`mt-5 rounded-2xl px-4 py-4 ${answer === message.verdict ? 'bg-good-bg' : 'bg-bad-bg'}`}
                >
                  <p className="font-display text-xl font-semibold text-navy">{feedbackHeadline(message, answer)}</p>
                  <p className="mt-1 text-sm text-ink">
                    You said {answerLabel(answer)}. {feedbackNote(message, answer)}
                  </p>
                  <ul className="mt-3 space-y-2">
                    {message.flags.map((flag) => (
                      <li key={flag} className="flex gap-2 text-sm leading-relaxed">
                        <span
                          className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${
                            message.verdict === 'phish' ? 'bg-bad' : 'bg-good'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{flag}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 font-medium text-navy">{message.takeaway}</p>
                  <button
                    type="button"
                    className="cta mt-4"
                    onClick={() => {
                      if (cursor < MESSAGES.length - 1) {
                        setCursor(cursor + 1)
                        setListMode(false)
                      } else {
                        setShowScore(true)
                      }
                    }}
                  >
                    {cursor < MESSAGES.length - 1 ? 'Next message' : 'See your score'}
                  </button>
                </div>
              ) : (
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    className="min-h-12 rounded-2xl border border-line bg-white font-display text-lg font-semibold text-navy hover:border-blue"
                    onClick={() => choose('legit')}
                  >
                    Legit
                  </button>
                  <button
                    type="button"
                    className="min-h-12 rounded-2xl border border-line bg-white font-display text-lg font-semibold text-navy hover:border-orange"
                    onClick={() => choose('phish')}
                  >
                    Phish
                  </button>
                </div>
              )}
            </article>
          </div>
        </div>
      )}
    </div>
  )
}

function ScoreCard({ score, copied, manual, onCopy, onRestart }) {
  return (
    <div className="mt-6 space-y-4">
      <section className="rounded-3xl border border-line bg-white p-6 shadow-[0_18px_50px_rgba(15,58,101,0.07)] sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">Your score</p>
        <p className="font-display mt-2 text-6xl font-semibold text-navy">
          {score.correct}
          <span className="text-3xl text-muted">/{score.total}</span>
        </p>
        <p className="mt-3 max-w-xl text-lg text-ink">{shareText({ correct: score.correct, total: score.total }).split('\n')[1]}</p>
        <div className="mt-4 flex gap-2" aria-hidden="true">
          {score.rows.map((row) => (
            <span key={row.id} className={`h-2.5 flex-1 rounded-full ${row.correct ? 'bg-good' : 'bg-bad'}`} />
          ))}
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <button type="button" className="ghost" onClick={onCopy}>
            {copied ? 'Copied' : 'Copy Result to Share'}
          </button>
          <TalkLink />
          <button type="button" className="ghost" onClick={() => go('backup')}>
            Try the 6:00 PM backup test
          </button>
          <button type="button" className="ghost" onClick={onRestart}>
            Start over
          </button>
        </div>
        {copied && <p className="mt-3 text-sm text-good">Copied. Paste it on LinkedIn whenever you like.</p>}
        {manual && (
          <label className="mt-4 block text-sm text-muted">
            Clipboard was blocked. Select the result and copy it:
            <textarea className="mt-2 w-full rounded-xl border border-line p-3 font-mono text-sm text-ink" readOnly rows={6} value={manual} onFocus={(event) => event.target.select()} />
          </label>
        )}
      </section>

      <section className="rounded-3xl border border-line bg-white p-6">
        <h2 className="font-display text-2xl font-semibold text-navy">The five tells</h2>
        <ul className="mt-4 space-y-4">
          {score.rows.map((row) => (
            <li key={row.id} className="border-b border-line pb-4 last:border-b-0 last:pb-0">
              <p className="font-medium text-navy">{row.subject}</p>
              <p className={`text-sm font-semibold ${row.correct ? 'text-good' : 'text-bad'}`}>
                {row.correct ? 'Caught' : 'Missed'} · it was {row.verdict === 'phish' ? 'a phish' : 'legit'}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{row.takeaway}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
