import { useEffect, useRef, useState } from 'react'
import Home from './pages/Home'
import SessionPreview from './pages/SessionPreview'

type Page = 'home' | 'host' | 'join'

function currentPage(): Page {
  const hash = window.location.hash
  return hash === '#host' ? 'host' : hash === '#join' ? 'join' : 'home'
}

export default function App() {
  const [page, setPage] = useState(currentPage)
  const content = useRef<HTMLElement>(null)

  useEffect(() => {
    function navigate() { setPage(currentPage()) }
    window.addEventListener('hashchange', navigate)
    return () => window.removeEventListener('hashchange', navigate)
  }, [])

  useEffect(() => { content.current?.querySelector('h1')?.focus() }, [page])

  return (
    <>
      <a className="skip-link" href="#main" onClick={event => { event.preventDefault(); content.current?.focus() }}>Skip to content</a>
      <header className="site-header shell">
        <a className="brand" href="#home" aria-label="Smart Card Dealer home">
          <span className="brand-mark" aria-hidden="true">♣</span>
          <span>Smart Card Dealer<span className="brand-caption">SEÑOR DESIGN · TEAM 13</span></span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#home" aria-current={page === 'home' ? 'page' : undefined}>Home</a>
          <a href="#host" aria-current={page === 'host' ? 'page' : undefined}>Host</a>
          <a href="#join" aria-current={page === 'join' ? 'page' : undefined}>Join</a>
        </nav>
      </header>
      <main id="main" className="shell" ref={content} tabIndex={-1}>
        <div className="preview-banner">
          <span className="badge">Frontend preview</span>
          <span>Explore the setup. Multiplayer and the physical dealer are not connected yet.</span>
        </div>
        {page === 'home' ? <Home /> : <SessionPreview key={page} mode={page} />}
      </main>
      <footer className="site-footer shell">
        <span>University of Iowa <span aria-hidden="true">/</span> Senior Design</span>
        <span>Built for a better card night.</span>
      </footer>
    </>
  )
}
