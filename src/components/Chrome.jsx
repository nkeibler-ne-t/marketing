import { go } from '../nav.js'

export function TalkLink({ className = '' }) {
  return (
    <a className={`cta ${className}`} href="https://ne-t.com" target="_blank" rel="noopener noreferrer">
      Talk to a real Charlotte engineer
      <span aria-hidden="true">→</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}

export function Header({ screen }) {
  return (
    <header className="sticky top-0 z-20 border-b border-navy/10 bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <button type="button" className="rounded-md bg-transparent p-0" onClick={() => go('hub')}>
          <img src="/neteffect-logo.svg" alt="neteffect technologies" className="h-8 w-auto sm:h-10" />
        </button>
        <div className="flex items-center gap-2">
          {screen !== 'hub' && (
            <button type="button" className="ghost !min-h-10 !px-3 text-sm" onClick={() => go('hub')}>
              Both drills
            </button>
          )}
          <p className="hidden text-right text-xs font-medium uppercase tracking-[0.14em] text-muted sm:block">
            Charlotte, NC
          </p>
        </div>
      </div>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="mt-16 border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-8 text-sm text-muted sm:px-6">
        <img src="/neteffect-logo.svg" alt="" className="h-7 w-auto self-start" />
        <p>
          neteffect technologies · Managed IT and cybersecurity · Charlotte, NC, since 1991.
          <br />
          8809 Lenox Pointe Drive, Suite G ·{' '}
          <a className="font-medium text-blue underline-offset-2 hover:underline" href="tel:17046887153">
            704-688-7153
          </a>
        </p>
        <p className="max-w-xl">
          This checkup is a training sketch. Harbor Street Supply is fictional. Nothing you tap is a live login, and
          your score stays in this browser.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <TalkLink />
          <a
            className="text-sm font-medium text-blue underline-offset-2 hover:underline"
            href="https://www.linkedin.com/company/neteffect-technologies/"
            target="_blank"
            rel="noopener noreferrer"
          >
            neteffect on LinkedIn
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
