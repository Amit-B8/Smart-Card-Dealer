export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="home-title">
        <div className="hero-copy">
          <p className="eyebrow">YOUR TABLE. YOUR PEOPLE.</p>
          <h1 id="home-title" tabIndex={-1}>Less dealing.<br /><em>More playing.</em></h1>
          <p className="hero-description">A little help at the table. Bring your friends, pick your seats, and let card night come together.</p>
          <p className="hero-detail">An automated card dealer and interactive game management system for 2–4 players.</p>
          <div className="mode-list" aria-label="Planned game modes">
            <span className="mode-label">On the roadmap</span>
            <span>Blackjack</span><span>Crazy Eights</span><span>Custom dealing</span>
          </div>
        </div>
        <div className="table-illustration" aria-hidden="true">
          <span className="table-caption">A PLACE FOR EVERYONE</span>
          <div className="table-outline">
            <span className="seat seat-top">01</span><span className="seat seat-right">02</span>
            <span className="seat seat-bottom">03</span><span className="seat seat-left">04</span>
            <div className="card-fan">
              <div className="playing-card card-back"><span>♣</span></div>
              <div className="playing-card card-front"><span>A<small>♠</small></span><b>♠</b><span className="card-corner">A<small>♠</small></span></div>
            </div>
          </div>
          <span className="table-note">2–4 PLAYERS · ONE TABLE</span>
        </div>
      </section>
      <section className="entry-options" aria-label="Get started">
        <article className="entry-card host-card">
          <div><span className="entry-icon" aria-hidden="true">♠</span><h2>Bring the table together.</h2><p>Hosting card night? Start with a name and the number of players.</p></div>
          <a className="button button-gold" href="#host">Host Game</a>
        </article>
        <article className="entry-card join-card">
          <div><span className="entry-icon" aria-hidden="true">♧</span><h2>Pull up a seat.</h2><p>Joining friends? Take a look at the player name and game code setup.</p></div>
          <a className="button button-outline" href="#join">Join Game</a>
        </article>
      </section>
      <section className="roadmap" aria-labelledby="roadmap-title">
        <div><p className="eyebrow">THE IDEA IS SIMPLE</p><h2 id="roadmap-title">From setup to the next hand.</h2><p>Here’s the experience we’re building toward.</p></div>
        <div className="roadmap-step"><h3>Gather your players</h3><p>Host a session and invite your friends with a game code.</p></div>
        <div className="roadmap-step"><h3>Find your seats</h3><p>Mark each player’s position so the dealer knows where to aim.</p></div>
        <div className="roadmap-step"><h3>Keep the game moving</h3><p>Deal physical cards, follow turns, and save the results together.</p></div>
      </section>
    </>
  )
}
