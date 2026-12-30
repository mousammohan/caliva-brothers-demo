'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { products, inr } from '@/lib/data';
import ProductCard from './product-card';

const menu = [
  ['Collections', '/collections/chronograph-watches'], ['Who We Are', '/about'], ['Journal', '/journal'],
  ['Contact', '/contact'], ['FAQ', '/faq'], ['Wishlist', '/wishlist'],
];

export function Header() {
  const [open, setOpen] = useState(null); // 'menu' | 'search' | 'bag'
  const [query, setQuery] = useState('');
  const [debounced, setDebounced] = useState('');
  useEffect(() => { const t = setTimeout(() => setDebounced(query), 300); return () => clearTimeout(t); }, [query]);
  const close = () => setOpen(null);
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 320 && y > lastY.current + 4);
      if (y < lastY.current - 4) setHidden(false);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const transparent = isHome && !scrolled;
  return (
    <>
      {isHome && <div className="announce"><div className="marquee">
        {Array.from({ length: 4 }).map((_, i) => (
          <span key={i}>Free shipping across India · 48-hour replacement on defects · Secure prepaid checkout ·&nbsp;</span>
        ))}
      </div></div>}
      <header className={`header${transparent ? ' header--transparent' : ''}${hidden ? ' header--hidden' : ''}`}>
        <button className="mono-btn header-menu-btn" onClick={() => setOpen('menu')}>Menu <span aria-hidden="true">+</span></button>
        <Link href="/" className="logo" aria-label="Home"><span className="logo-script">Caliva</span><span className="logo-sm">C<em>B</em></span></Link>
        <nav className="header-icons">
          <button aria-label="Search" onClick={() => setOpen('search')}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.8-3.8" /></svg>
          </button>
          <Link href="/my-account" aria-label="Account">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 5-6 8-6s6.5 2 8 6" /></svg>
          </Link>
          <button aria-label="Bag" onClick={() => setOpen('bag')} className="bag-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 8h14l-1.2 12H6.2L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>
            <sup>0</sup>
          </button>
        </nav>
      </header>

      {open === 'menu' && (
        <div className="overlay">
          <div className="overlay-top"><span className="mono grey">Menu</span><button className="mono-btn" onClick={close}>Close ×</button></div>
          <nav className="menu-links">
            {menu.map(([label, href], i) => (
              <Link key={href + label} href={href} onClick={close}>
                <small className="mono grey">{String(i + 1).padStart(2, '0')}</small>{label}
              </Link>
            ))}
          </nav>
          <div className="overlay-bottom mono">
            <Link href="/track-your-order" onClick={close}>Track order</Link>
            <Link href="/my-account" onClick={close}>Account</Link>
          </div>
        </div>
      )}

      {open === 'search' && (
        <div className="overlay search-overlay">
          <div className="search-bar"><span className="display">Search</span><button onClick={close} aria-label="Close">×</button></div>
          <input className="search-input display" placeholder="What are you looking for?" autoFocus value={query} onChange={e => setQuery(e.target.value)} />
          <div className="chips mono">{['Accessories', 'ETA Watches', 'Handbags', 'Sneakers', 'Sunglasses', 'Watches'].map(c => <Link key={c} href="/shop" onClick={close}>{c}</Link>)}</div>
          <h3 className="display flame-text">Popular products</h3>
          <div className="rail">{products.filter(p => !debounced || p.name.toLowerCase().includes(debounced.toLowerCase())).slice(0, 6).map(p => <ProductCard key={p.slug} p={p} />)}</div>
        </div>
      )}

      {open === 'bag' && (
        <div className="overlay bag-overlay">
          <div className="overlay-top bag-top"><span className="mono flame-text">Your bag</span><span className="mono">[ {bagQty} - Items ]</span><button className="mono-btn" onClick={close}>×</button></div>
          {bagQty > 0 ? (
            <div className="bag-item">
              <div className="bag-thumb" />
              <div className="bag-item-main">
                <div className="row"><h3 className="display">White and Black Terrace Trainers</h3><span className="bag-price">{inr(2999)}</span></div>
                <p className="mono bag-variant"><span>[EU 40 / UK 6.5]</span><span>[White]</span></p>
                <div className="bag-qty">
                  <button onClick={() => setBagQty(Math.max(0, bagQty - 1))} aria-label="Decrease quantity">−</button>
                  <span>{bagQty}</span>
                  <button onClick={() => setBagQty(bagQty + 1)} aria-label="Increase quantity">+</button>
                </div>
                <p className="mono bag-actions"><button onClick={() => setBagQty(0)}>Remove</button><button>Move to wishlist</button></p>
              </div>
            </div>
          ) : <p className="display bag-empty">Your bag is empty.</p>}
          <div className="bag-foot">
            <div className="row"><span className="mono">Subtotal:</span><span className="bag-price">{inr(2999 * bagQty)}</span></div>
            {bagQty > 0 ? (<>
              <Link href="/cart" className="btn btn-outline btn-block" onClick={close}>View cart</Link>
              <Link href="/cart" className="btn btn-black btn-block" onClick={close}>Checkout</Link>
            </>) : <Link href="/shop" className="btn btn-black btn-block" onClick={close}>Start shopping</Link>}
          </div>
        </div>
      )}
    </>
  );
}

export function Popups() {
  const [news, setNews] = useState(false);
  useEffect(() => {
    const onScroll = () => { if (window.scrollY > 900) setNews(true); };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <>
      {news && (
        <div className="newsletter-pop" role="dialog" aria-label="Newsletter">
          <button className="mono-btn" onClick={() => setNews(false)} aria-label="Close">Close ×</button>
          <p className="mono flame-text">Join the mode</p>
          <h3 className="display">10% off your first order</h3>
          <form className="underline-form" style={{ borderColor: 'var(--ink)' }}>
            <input type="email" placeholder="Email address" aria-label="Email address" style={{ color: 'var(--ink)' }} />
            <button className="mono-btn">Subscribe</button>
          </form>
        </div>
      )}
    </>
  );
}

export function Footer() {
  const cols = [
    [['Shop all', '/shop'], ['New in', '/shop?orderby=date'], ['Who we are', '/about'], ['Journal', '/journal'], ['Contact', '/contact'], ['FAQ', '/faq'], ['Track order', '/track-your-order']],
    [['Privacy policy', '/privacy-policy'], ['Terms & conditions', '/terms-conditions'], ['Refund & cancellation', '/refund-cancellation-policy'], ['Shipping policy', '/shipping-policy'], ['Returns & exchanges', '/returns-exchanges'], ['Cookie policy', '/cookie-policy'], ['Disclaimer', '/disclaimer']],
  ];
  return (
    <>
    <section className="trust-grid">
      {[['Pan-India shipping', 'Dispatched quickly, tracked to your door.'], ['48-hour replacement', 'Defective, wrong size or wrong colour, with your unboxing video.'], ['Secure checkout', 'Encrypted payments, trusted gateways.'], ['Talk to us', 'Real people, quick help before you buy.']].map(([t, d]) => (
        <div key={t}><h3>{t}</h3><p className="grey">{d}</p></div>
      ))}
    </section>
    <footer className="footer">
      <div className="footer-links">
        {cols.map((col, i) => (
          <nav key={i}>{col.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</nav>
        ))}
      </div>
      <div className="footer-logo display">S<em>M</em></div>
      <div className="footer-grid">
        <section>
          <h3 className="display">Subscribe <span className="mono flame-text">(Latest news)</span></h3>
          <form className="underline-form"><input type="email" placeholder="Email address" aria-label="Email address" /><button className="mono-btn light">Subscribe</button></form>
        </section>
        <section>
          <h3 className="display">Community <span className="mono flame-text">(WhatsApp)</span></h3>
          <p>Drops, restocks and first looks.</p>
          <a className="btn btn-outline-light" href="#" rel="noreferrer">Join the group ↗</a>
        </section>
      </div>
      <div className="footer-bottom mono">
        <div className="row"><span>© 2026 Caliva Brothers</span><Link href="/privacy-policy">Privacy policy</Link></div>
        <div className="row"><span>Demo store</span><span className="socials">f&nbsp;&nbsp;◎&nbsp;&nbsp;➤&nbsp;&nbsp;𝕏</span></div>
      </div>
    </footer>
    </>
  );
}
