export function readScreen() {
  const hash = window.location.hash.replace('#', '')
  if (hash === 'inbox' || hash === 'backup') return hash
  return 'hub'
}

export function go(screen) {
  const url = new URL(window.location.href)
  url.hash = screen === 'hub' ? '' : screen
  window.history.pushState(null, '', `${url.pathname}${url.search}${url.hash}`)
  window.dispatchEvent(new HashChangeEvent('hashchange'))
}
