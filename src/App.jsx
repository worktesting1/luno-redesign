import { useState } from 'react';

const navLinks = ['Individual', 'Business', 'Market'];
const products = [
  ['Buy and sell crypto', 'Buy crypto'],
  ['Invest in tokenised stocks', 'Stocks'],
  ['Diversify with bundles', 'Bundles'],
  ['Spend with crypto', 'Spend'],
  ['Stake and grow crypto', 'Staking'],
  ['Earn with crypto', 'Earn'],
  ['Shariah-compliant investing', 'Shariah'],
];

function Arrow() { return <span aria-hidden="true">↗</span>; }

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Luno home">luno<span className="wordmark-dot">.</span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation"><span /><span /></button>
        <nav className={menuOpen ? 'main-nav open' : 'main-nav'}>
          {navLinks.map((link) => <a href={`#${link.toLowerCase()}`} key={link}>{link}</a>)}
          <a href="#signin" className="nav-muted">Sign in</a>
          <a href="#signup" className="button button-small">Sign up <Arrow /></a>
        </nav>
      </header>

      <section className="hero reference-section" id="home">
        <div className="hero-content">
          <p className="eyebrow">Luno</p>
          <h1>Future-ready <em>finance.</em></h1>
          <p className="hero-copy">One place to buy, sell, store, and explore digital assets with clarity.</p>
          <div className="hero-actions"><a className="button" href="#signup">Sign up <Arrow /></a><a className="underlined" href="#products">Explore Luno <Arrow /></a></div>
        </div>
        <div className="hero-art" aria-hidden="true"><div className="sun" /><div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" /><div className="hero-token token-one">₿</div><div className="hero-token token-two">◆</div><div className="hero-token token-three">◎</div></div>
      </section>

      <section className="section product-nav" id="products"><div className="section-label">Explore Luno</div><div className="cards-grid product-links">{products.map(([title, label]) => <a className="info-card mint-card" href={`#${label.toLowerCase()}`} key={label}><span className="card-index">Luno</span><div><h3>{title}</h3><span className="underlined">Explore <Arrow /></span></div><div className="card-symbol">↗</div></a>)}</div></section>

      <section className="section intro"><div className="section-label">Future-ready finance</div><div className="split"><h2>Tomorrow's money, <em>today.</em></h2><div><p>Traditional finance is changing. Luno brings digital assets, new investment opportunities, and everyday money tools together in one clear experience.</p><a className="underlined" href="#learn">Learn more <Arrow /></a></div></div></section>

      <section className="product-band dark-band" id="market"><div className="band-copy"><p className="eyebrow">Tokenised stocks</p><h2>Big names. <em>Smaller pieces.</em></h2><p>Explore fractional tokenised stocks and ETFs alongside your digital assets.</p><a className="button button-light" href="#stocks">Explore stocks <Arrow /></a></div><div className="market-panel"><div className="panel-heading"><span>Market overview</span><b>Live</b></div><strong>50+ assets</strong><div className="market-line"><i /><i /><i /><i /><i /><i /><i /><i /></div><div className="panel-footer"><span>Crypto and stocks</span><span>Available on Luno</span></div></div></section>

      <section className="section cards-section" id="trade"><div className="section-label">More ways to move</div><div className="cards-grid"><article className="info-card mint-card"><span className="card-index">01</span><div><h3>More crypto. Less cryptic.</h3><p>Buy and sell a broad range of digital assets on a regulated platform.</p><a className="underlined" href="#crypto">Buy crypto <Arrow /></a></div><div className="card-symbol">₿</div></article><article className="info-card lilac-card"><span className="card-index">02</span><div><h3>Trade at your pace.</h3><p>Fast execution and advanced tools for active traders.</p><a className="underlined" href="#exchange">Start trading <Arrow /></a></div><div className="card-symbol">↗</div></article><article className="info-card orange-card"><span className="card-index">03</span><div><h3>Offer crypto through your business.</h3><p>Build digital-asset access into products your customers already use.</p><a className="underlined" href="#business">Explore business <Arrow /></a></div><div className="card-symbol">✦</div></article></div></section>

      <section className="security-section section" id="grow"><div className="section-label">Grow your money</div><div className="split security-split"><h2>Invest, save, spend, <em>grow.</em></h2><div><p>Choose the tools that fit your goals, from staking and earning to payments and on-chain money.</p><div className="security-list"><span>Invest</span><span>Save</span><span>Spend</span><span>Grow</span></div><a className="underlined" href="#learn">Explore all products <Arrow /></a></div></div></section>

      <section className="app-section" id="app"><div className="app-copy"><p className="eyebrow">Luno on mobile</p><h2>Everything in <em>one app.</em></h2><p>Track the market, manage your assets, and make your next move wherever you are.</p><div className="store-buttons"><a href="#app-store" className="store-button"><small>Download on the</small><b>App Store</b></a><a href="#google-play" className="store-button"><small>GET IT ON</small><b>Google Play</b></a></div></div><div className="phone"><div className="phone-screen"><span className="phone-logo">luno.</span><strong>Portfolio</strong><small>All your assets in one place</small><div className="phone-chart" /></div></div></section>

      <section className="cta-section" id="signup"><p className="eyebrow">Get started</p><h2>Make your next move.</h2><a className="button button-light" href="#signin">Sign up <Arrow /></a></section>

      <footer className="site-footer"><div className="footer-top"><a className="wordmark" href="#home">luno<span className="wordmark-dot">.</span></a><p>Digital finance, made clearer.</p></div><div className="footer-columns"><div><b>Invest</b><a href="#stocks">Stocks</a><a href="#crypto">Assets</a><a href="#bundles">Bundles</a><a href="#spend">Pay</a></div><div><b>Trade</b><a href="#api">API</a><a href="#exchange">Exchange</a><a href="#business">Business</a></div><div><b>Earn</b><a href="#staking">Staking</a><a href="#spend">Pay</a><a href="#learn">Learn</a></div><div><b>Company</b><a href="#about">About</a><a href="#safety">Safety</a><a href="#legal">Legal</a></div></div><div className="footer-bottom"><span>© 2026 Luno</span><span>Security, compliance, and customer protection</span></div></footer>
    </main>
  );
}

export default App;
