import { useState } from 'react'
import type { FormEvent } from 'react'

export default function SessionPreview({ mode }: { mode: 'host' | 'join' }) {
  const hosting = mode === 'host'
  const [name, setName] = useState('')
  const [players, setPlayers] = useState('4')
  const [code, setCode] = useState('')
  const [message, setMessage] = useState('')

  function preview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setMessage(hosting
      ? `Setup preview: ${name.trim()} hosting a table for ${players} players, including the host. No game session has been created.`
      : `Join preview for ${name.trim()}. A server is needed to check the game code. You have not joined a session.`)
  }

  return (
    <section className="setup-page" aria-labelledby="setup-title">
      <a className="back-link" href="#home">Back to home</a>
      <div className="setup-grid">
        <div className="setup-intro">
          <p className="eyebrow">{hosting ? 'MAKE ROOM FOR CARD NIGHT' : 'THERE’S A SEAT FOR YOU'}</p>
          <h1 id="setup-title" tabIndex={-1}>{hosting ? 'Your table starts here.' : 'Join the table.'}</h1>
          <p>{hosting ? 'Try the first part of setting up a table. You’ll eventually choose a game and invite your players here.' : 'Try entering your player details. Once multiplayer is added, your host will share a code to connect you to their table.'}</p>
          <aside className="setup-note"><h2>Just a preview for now</h2><p>These details stay in this screen’s memory and reset when you leave or refresh. No server requests are sent, and no game or hardware actions take place.</p></aside>
        </div>
        <form className="setup-form" onSubmit={preview} onChange={() => setMessage('')}>
          <h2>{hosting ? 'Host Game' : 'Join Game'}</h2>
          <p className="form-subtitle">Frontend setup preview</p>
          <label htmlFor="player-name">Your name</label>
          <input id="player-name" name="playerName" autoComplete="nickname" placeholder="e.g. Alex" value={name} onChange={event => setName(event.target.value)} maxLength={40} pattern=".*\S.*" required />
          {hosting ? <>
            <label htmlFor="player-count">Players at the table</label>
            <select id="player-count" name="playerCount" value={players} onChange={event => setPlayers(event.target.value)}>
              <option value="2">2 players</option><option value="3">3 players</option><option value="4">4 players</option>
            </select>
            <p className="field-hint">Includes you, the host.</p>
          </> : <>
            <label htmlFor="game-code">Game code</label>
            <input id="game-code" name="gameCode" className="code-input" autoComplete="off" autoCapitalize="characters" spellCheck={false} placeholder="Code from your host" value={code} onChange={event => setCode(event.target.value.toUpperCase())} pattern=".*\S.*" required aria-describedby="code-hint" />
            <p className="field-hint" id="code-hint">Preview only. Codes cannot be checked yet.</p>
          </>}
          <button className="button button-green" type="submit">{hosting ? 'Preview setup' : 'Preview join'}</button>
          <div className="form-result" role="status">{message}</div>
          <p className="form-switch">{hosting ? 'Have an invitation?' : 'Bringing everyone together?'} <a href={hosting ? '#join' : '#host'}>{hosting ? 'Join Game' : 'Host Game'}</a></p>
        </form>
      </div>
    </section>
  )
}
