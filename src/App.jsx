import { useState } from 'react';

const primaryLinks = ['Invest', 'Trade', 'Save', 'Spend', 'Learn'];
const serviceLinks = ['Buy crypto', 'Staking', 'Crypto transfers', 'Business'];

function Arrow() { return <span aria-hidden="true">↗</span>; }

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Luno home">luno<span className="wordmark-dot">.</span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation"><span /><span /></button>
        <nav className={menuOpen ? 'main-nav open' : 'main-nav'}>
          {primaryLinks.map((item) => <a href={`#${item.toLowerCase()}`} key={item}>{item}</a>)}
          <a href="#learn">Learn & help</a>
          <a href="#login" className="nav-muted">Log in</a>
          <a href="#get-started" className="button button-small">Get started <Arrow /></a>
        </nav>
      </header>

      <section className="hero reference-section" id="home">
        <div className="hero-content">
          <p className="eyebrow">A clearer way forward</p>
          <h1>Finance for the <em>future.</em></h1>
          <p className="hero-copy">Invest, manage, and move your money with a platform designed to make digital finance feel simple.</p>
          <div className="hero-actions"><a className="button" href="#get-started">Start investing <Arrow /></a><a className="underlined" href="#how-it-works">See how it works <Arrow /></a></div>
        </div>
        <div className="hero-art" aria-hidden="true"><div className="sun" /><div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" /><div className="hero-token token-one">₿</div><div className="hero-token token-two">◆</div><div className="hero-token token-three">◎</div></div>
      </section>

      <section className="value-strip"><p>One platform for your next move</p><div><span>Invest</span><span>Save</span><span>Spend</span><span>Grow</span><span>Explore</span></div></section>

      <section className="section intro" id="invest"><div className="section-label">01 / Invest</div><div className="split"><h2>Make money work <em>harder.</em></h2><div><p>Buy and sell a wide range of digital assets through a straightforward, secure experience built for everyday investors.</p><a className="underlined" href="#buy-crypto">Explore investing <Arrow /></a></div></div></section>

      <section className="product-band dark-band" id="trade"><div className="band-copy"><p className="eyebrow">Built for action</p><h2>Trade with <em>confidence.</em></h2><p>See the market clearly, make informed decisions, and keep your portfolio in one place.</p><a className="button button-light" href="#markets">View markets <Arrow /></a></div><div className="market-panel"><div className="panel-heading"><span>Portfolio</span><b>+8.42%</b></div><strong>$24,680.42</strong><div className="market-line"><i /><i /><i /><i /><i /><i /><i /><i /></div><div className="panel-footer"><span>BTC / USD</span><span>Live market</span></div></div></section>

      <section className="section cards-section" id="save"><div className="section-label">02 / More ways to grow</div><div className="cards-grid"><article className="info-card mint-card"><span className="card-index">01</span><div><h3>Grow your crypto.</h3><p>Put eligible assets to work and earn rewards while you hold them.</p><a className="underlined" href="#staking">Explore rewards <Arrow /></a></div><div className="card-symbol">↗</div></article><article className="info-card lilac-card"><span className="card-index">02</span><div><h3>Move at your pace.</h3><p>Simple transfers and clear tools for managing your digital money.</p><a className="underlined" href="#transfers">Explore transfers <Arrow /></a></div><div className="card-symbol">→</div></article><article className="info-card orange-card"><span className="card-index">03</span><div><h3>Keep learning.</h3><p>Build confidence with practical guides, market context, and useful answers.</p><a className="underlined" href="#learn">Visit Learn & help <Arrow /></a></div><div className="card-symbol">✦</div></article></div></section>

      <section className="security-section" id="safety"><div className="section-label">03 / Security</div><div className="split security-split"><h2>Your money, <em>protected.</em></h2><div><p>Security is part of every layer of the experience, from account controls to asset protection and transparent reporting.</p><div className="security-list"><span>Offline storage</span><span>Account controls</span><span>Transparent reserves</span><span>Secure by design</span></div><a className="underlined" href="#security">How we keep you safe <Arrow /></a></div></div></section>

      <section className="app-section" id="spend"><div className="app-copy"><p className="eyebrow">Your money, wherever you are</p><h2>Everything in <em>your hands.</em></h2><p>Manage your portfolio, follow the market, and make your next move from the Luno app.</p><div className="store-buttons"><a href="#app-store" className="store-button"><small>Download on the</small><b>App Store</b></a><a href="#google-play" className="store-button"><small>GET IT ON</small><b>Google Play</b></a></div></div><div className="phone"><div className="phone-screen"><span className="phone-logo">luno.</span><strong>$24,680</strong><small>Total balance</small><div className="phone-chart" /></div></div></section>

      <section className="cta-section" id="get-started"><p className="eyebrow">Ready when you are</p><h2>Make your next move.</h2><a className="button button-light" href="#signup">Create your account <Arrow /></a></section>

      <footer className="site-footer" id="learn"><div className="footer-top"><a className="wordmark" href="#home">luno<span className="wordmark-dot">.</span></a><p>Digital finance, made clearer.</p></div><div className="footer-columns"><div><b>Invest</b><a href="#buy-crypto">Buy crypto</a><a href="#trade">Trade</a><a href="#staking">Staking</a></div><div><b>Explore</b><a href="#learn">Learn & help</a><a href="#markets">Markets</a><a href="#business">Business</a></div><div><b>Company</b><a href="#about">About Luno</a><a href="#careers">Careers</a><a href="#news">Newsroom</a></div><div><b>Trust</b><a href="#safety">Safety</a><a href="#security">Security</a><a href="#legal">Legal</a></div></div><div className="footer-bottom"><span>© 2026 Luno</span><span>Designed for a more open financial future.</span></div></footer>
    </main>
  );
}

export default App;
