import { useState } from 'react';

function Arrow() { return <span aria-hidden="true">→</span>; }

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <main>
      <header className="mobile-reference-header">
        <a className="luno-logo" href="#home" aria-label="Luno home">Luno</a>
        <div className="header-actions">
          <a className="sign-in-pill" href="#signin">Sign in</a>
          <button className="dots-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Open menu">•••</button>
        </div>
        {menuOpen && <nav className="reference-menu"><a href="#individual">Individual</a><a href="#business">Business</a><a href="#market">Market</a><a href="#signup">Sign up</a></nav>}
      </header>

      <section className="reference-hero" id="home">
        <div className="hero-gallery" aria-hidden="true">
          <div className="gallery-image gallery-image-left" />
          <div className="gallery-image gallery-image-main" />
          <div className="gallery-image gallery-image-right" />
        </div>
        <div className="hero-glass-label">This is Future-Grade Finance™</div>
      </section>

      <div className="promo-marquee"><span>Tokenised stock is now on Luno</span><b><Arrow /></b><span>Pay with your rands. Get 20% back in Tether Gold</span><b><Arrow /></b><span>Stand a chance to win</span></div>

      <section className="reference-content" id="individual"><p className="reference-kicker">The future is here</p><h1>Future-Grade Finance™</h1><p>Access a simpler way to manage your money, invest in digital assets, and make your next move.</p><a className="reference-cta" href="#signup">Get started <Arrow /></a></section>
      <section className="reference-products" id="market"><article><span>01</span><h2>Buy and sell crypto</h2><a href="#buy">Explore <Arrow /></a></article><article><span>02</span><h2>Invest in tokenised stocks</h2><a href="#stocks">Explore <Arrow /></a></article><article><span>03</span><h2>Spend and grow your money</h2><a href="#spend">Explore <Arrow /></a></article></section>
      <section className="reference-blue" id="business"><p className="reference-kicker">Built for what comes next</p><h2>Your money. Your future. One place.</h2><a className="reference-cta white-cta" href="#signup">Sign up <Arrow /></a></section>
      <footer className="reference-footer"><a className="luno-logo" href="#home">Luno</a><div><a href="#individual">Individual</a><a href="#business">Business</a><a href="#market">Markets</a><a href="#learn">Learn</a></div><small>© 2026 Luno</small></footer>
    </main>
  );
}

export default App;
