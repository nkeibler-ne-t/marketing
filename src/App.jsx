import { useEffect, useState } from 'react'
import Backup from './components/Backup.jsx'
import { Footer, Header } from './components/Chrome.jsx'
import Hub from './components/Hub.jsx'
import Phish from './components/Phish.jsx'
import { readScreen } from './nav.js'

const titles = {
  hub: '60-Second Cyber Checkup · neteffect technologies',
  inbox: 'Spot the Phish · 60-Second Cyber Checkup',
  backup: 'The 6:00 PM Backup Test · neteffect technologies',
}

export default function App() {
  const [screen, setScreen] = useState(readScreen)

  useEffect(() => {
    const onHash = () => setScreen(readScreen())
    window.addEventListener('hashchange', onHash)
    window.addEventListener('popstate', onHash)
    return () => {
      window.removeEventListener('hashchange', onHash)
      window.removeEventListener('popstate', onHash)
    }
  }, [])

  useEffect(() => {
    document.title = titles[screen]
  }, [screen])

  return (
    <div className="flex min-h-screen flex-col">
      <Header screen={screen} />
      <main className="flex-1">
        {screen === 'hub' && <Hub />}
        {screen === 'inbox' && <Phish />}
        {screen === 'backup' && <Backup />}
      </main>
      <Footer />
    </div>
  )
}
