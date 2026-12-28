import { go } from '../nav.js'
import { TalkLink } from './Chrome.jsx'

const drills = [
  {
    id: 'inbox',
    kicker: 'About 60 seconds',
    title: 'Spot the Phish',
    body: 'Five messages a small office might actually get. Read the sender, preview the real URL, then call legit or phish.',
    action: 'Open the inbox',
  },
  {
    id: 'backup',
    kicker: 'The 6:00 PM question',
    title: 'Backup Test',
    body: 'Pick the backup you actually have. Simulate a 9:00 AM ransomware hit and see the downtime in hours and dollars.',
    action: 'Run the morning',
  },
]

export default function Hub() {
  return (
    <div className="mx-auto max-w-5xl px-4 pb-4 pt-8 sm:px-6 sm:pt-14">
      <p className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-blue">
        60-second cyber checkup
      </p>
      <h1
        tabIndex={-1}
        className="font-display mt-3 max-w-3xl text-4xl font-semibold leading-[1.05] text-navy outline-none sm:text-6xl"
      >
        A clearer picture of Monday, before the coffee cools.
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/90">
        Two short drills from neteffect in Charlotte. Spot the message that wants a payment, then price a ransomware
        morning against the backup you really have. No signup, and no lecture.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <TalkLink />
        <p className="text-sm text-muted">Stays in this browser. Built to share.</p>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {drills.map((drill) => (
          <button
            key={drill.id}
            type="button"
            onClick={() => go(drill.id)}
            className="group rounded-3xl border border-line bg-white p-6 text-left shadow-[0_16px_40px_rgba(15,58,101,0.06)] transition hover:-translate-y-0.5 hover:border-blue/40"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-orange">{drill.kicker}</p>
            <h2 className="font-display mt-2 text-3xl font-semibold text-navy">{drill.title}</h2>
            <p className="mt-3 leading-relaxed text-muted">{drill.body}</p>
            <span className="mt-6 inline-flex items-center gap-2 font-display font-semibold text-blue">
              {drill.action}
              <span aria-hidden="true" className="transition group-hover:translate-x-0.5">
                →
              </span>
            </span>
          </button>
        ))}
      </div>

      <ol className="mt-8 grid gap-3 sm:grid-cols-3">
        {[
          ['Read the sender', 'The display name is a costume. The address is the person.'],
          ['Preview the URL', 'The button label and the destination are allowed to disagree.'],
          ['Price the morning', 'A reminder, a drawer, and a tested copy are not the same backup.'],
        ].map(([title, body]) => (
          <li key={title} className="rounded-2xl bg-white/70 px-4 py-4 ring-1 ring-line">
            <p className="font-display font-semibold text-navy">{title}</p>
            <p className="mt-1 text-sm leading-relaxed text-muted">{body}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
