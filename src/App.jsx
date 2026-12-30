import { useState } from 'react';

const navItems = ['Buy crypto', 'Learn', 'Markets', 'Business'];
const marketData = [
  { name: 'Bitcoin', symbol: 'BTC', price: '$93,412.80', change: '+2.48%' },
  { name: 'Ethereum', symbol: 'ETH', price: '$3,241.18', change: '+1.84%' },
  { name: 'Solana', symbol: 'SOL', price: '$218.44', change: '+4.21%' },
];

function ArrowUpRight() {
  return <span aria-hidden="true">↗</span>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Luno home">
          <span className="brand-mark">◒</span>
          <span>Luno</span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          <span /> <span />
        </button>
        <nav className={menuOpen ? 'main-nav open' : 'main-nav'}>
          {navItems.map((item) => <a href={`#${item.toLowerCase().replace(' ', '-')}`} key={item}>{item}</a>)}
          <a href="#login" className="login-link">Log in</a>
          <a href="#signup" className="button button-small">Get started <ArrowUpRight /></a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">The future of money, made simple</p>
          <h1>Make your <em>move</em> in crypto.</h1>
          <p className="hero-text">Buy, sell, and manage crypto with a platform built to make every step feel clear.</p>
          <div className="hero-actions">
            <a className="button" href="#signup">Create account <ArrowUpRight /></a>
            <a className="text-link" href="#learn">How it works <ArrowUpRight /></a>
          </div>
          <p className="trust-note"><span className="status-dot" /> Trusted by millions of people around the world</p>
        </div>
        <div className="hero-visual" aria-label="Abstract crypto portfolio visualization">
          <div className="orb orb-one" />
          <div className="orb orb-two" />
          <div className="portfolio-card">
            <div className="card-topline"><span>Total balance</span><span className="positive">+8.42%</span></div>
            <strong>$24,680.42</strong>
            <div className="chart"><span /><span /><span /><span /><span /><span /><span /></div>
            <div className="chart-labels"><span>May 01</span><span>May 30</span></div>
          </div>
          <div className="floating-chip chip-btc"><span>₿</span><div><b>Bitcoin</b><small>+2.48%</small></div></div>
          <div className="floating-chip chip-eth"><span>◆</span><div><b>Ethereum</b><small>+1.84%</small></div></div>
        </div>
      </section>

      <section className="ticker" aria-label="Market highlights">
        <span className="ticker-label">Markets today</span>
        {marketData.map((market) => <div className="ticker-item" key={market.symbol}><span className="coin-icon">{market.symbol === 'BTC' ? '₿' : '◆'}</span><b>{market.name}</b><span>{market.price}</span><strong>{market.change}</strong></div>)}
      </section>

      <section className="intro section" id="learn">
        <div className="section-kicker">Built for the curious</div>
        <div className="intro-grid"><h2>Crypto shouldn't feel <em>complicated.</em></h2><p>Whether you're making your first trade or building your next strategy, Luno gives you the tools and confidence to take control of your money.</p></div>
      </section>

      <section className="feature-grid section" id="buy-crypto">
        <article className="feature-card feature-dark"><span className="feature-number">01</span><div><p className="eyebrow">Start here</p><h3>Buy crypto in minutes.</h3><p>Simple, transparent buying with the assets you want, when you want them.</p><a className="card-link" href="#signup">Explore buying <ArrowUpRight /></a></div><div className="mini-visual coin-stack"><span>₿</span><span>◆</span><span>◎</span></div></article>
        <article className="feature-card feature-mint"><span className="feature-number">02</span><div><p className="eyebrow">Stay in control</p><h3>See the bigger picture.</h3><p>Track your portfolio, discover market insights, and make informed decisions.</p><a className="card-link" href="#markets">View markets <ArrowUpRight /></a></div><div className="mini-visual line-visual"><i /><i /><i /><i /><i /></div></article>
        <article className="feature-card feature-lilac"><span className="feature-number">03</span><div><p className="eyebrow">Keep learning</p><h3>Knowledge is power.</h3><p>Clear guides and useful insights to help you understand what's next.</p><a className="card-link" href="#learn">Visit Luno Learn <ArrowUpRight /></a></div><div className="mini-visual book-visual">✦</div></article>
      </section>

      <section className="cta section" id="signup"><div><p className="eyebrow">Your journey starts here</p><h2>Ready to make your move?</h2></div><a className="button button-light" href="#top">Create your free account <ArrowUpRight /></a></section>
      <footer className="site-footer"><a className="brand" href="#top"><span className="brand-mark">◒</span><span>Luno</span></a><p>Making crypto accessible to everyone.</p><span>© 2026 Luno</span></footer>
    </main>
  );
}

export default App;
