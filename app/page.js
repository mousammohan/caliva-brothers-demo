import Link from 'next/link';
import { categories, products } from '@/lib/data';
import ProductCard from '@/components/product-card';

function SectionHead({ num, title, href }) {
  return (
    <div className="section-head">
      <h2 className="display"><span className="num">{num}.</span> {title}</h2>
      <Link href={href} className="mono">[ See all ]</Link>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <section className="hero-slider" aria-label="Featured">
        {[0, 1].map(i => (
          <div key={i} className={`hero hero-slide${i ? ' hero-slide-2' : ''}`}>
            <div className="hero-inner">
              <p className="mono">Caliva Brothers</p>
              <h1 className="display">Wear The Brothers</h1>
              <p>Sneakers, bags, clothing, accessories and watches. Demo store, order on WhatsApp.</p>
              <div className="hero-ctas">
                <Link href="/shop" className="btn btn-black">Shop now</Link>
                <Link href="/shop?orderby=date" className="btn btn-outline-light">New arrivals</Link>
              </div>
            </div>
            <div className="hero-counter"><span className={i === 0 ? "on display" : "off"}>01</span><span className="off">/</span><span className={i === 1 ? "on display" : "off"}>02</span></div>
          </div>
        ))}
      </section>

      <section className="block">
        <div className="rail cat-rail">
          {categories.map(c => (
            <Link key={c.slug} href={`/shop?swm_cat=${c.slug}`} className="cat-card">
              <span className="vertical">{c.name}</span>
              <span className="count">[ {c.count} ]</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="block" style={{ paddingTop: 0 }}>
        <SectionHead num="01" title="New arrivals" href="/shop?orderby=date" />
        <div className="rail">{products.slice(0, 10).map(p => <ProductCard key={p.slug} p={p} />)}</div>
      </section>

      <section className="editorial">
        <div className="editorial-media" />
        <div className="editorial-body">
          <p className="mono flame-text">Caliva Brothers</p>
          <h2 className="display">Quiet pieces, worn loud</h2>
          <p>Our buyers select each piece for material, proportion and finish – the details you notice up close and trust over time.</p>
          <Link href="/shop" className="btn btn-outline-light">Explore Caliva</Link>
        </div>
      </section>

      <section className="block">
        <p className="mono flame-text">Categories</p>
        <div className="row" style={{ marginBottom: '1rem' }}>
          <span />
          <Link href="/shop" className="mono">[ See collection ]</Link>
        </div>
        <Link href="/category/men" className="panel"><h3 className="display">Men <small>(Shop)</small></h3></Link>
        <Link href="/category/women" className="panel"><h3 className="display">Women <small>(Shop)</small></h3></Link>
      </section>

      <section className="block" style={{ paddingTop: 0 }}>
        <SectionHead num="02" title="Most wanted" href="/shop" />
        <div className="rail">{[...products].reverse().slice(0, 10).map(p => <ProductCard key={p.slug} p={p} />)}</div>
      </section>

      <section className="block center">
        <p className="mono flame-text">Delivered</p>
        <h2 className="display" style={{ fontSize: 'clamp(2.2rem,6vw,3.75rem)', marginTop: '.6rem' }}>Straight from the doorstep</h2>
        <p className="grey" style={{ marginTop: '.8rem' }}>Real orders, photographed by the people who received them.</p>
        <div className="collage">Customer photos<br />circular collage</div>
      </section>

      <section className="block center" style={{ paddingTop: 0 }}>
        <p className="mono flame-text">Reviews</p>
        <h2 className="display" style={{ fontSize: 'clamp(2.2rem,6vw,3.75rem)', marginTop: '.6rem' }}>What customers say</h2>
        <p className="stars">★★★★★</p>
        <p className="review-quote">“The quality delivered by Caliva Brothers is evident in every detail, and the support they provide is second to none. Plus, they're so versatile, I can wear them with anything from jeans to dresses, and they always elevate my look. A definite must-have shopping experience for anyone who values both fashion and function in their footwear.!”</p>
        <p className="mono" style={{ margin: '1rem 0' }}>Jessita Laimayum</p>
        <div className="review-nav"><button className="arrow-btn" aria-label="Previous review">←</button><span className="review-dots"><i /><i className="on" /><i /></span><button className="arrow-btn" aria-label="Next review">→</button></div>
        <p style={{ marginTop: '1.2rem' }}><a href="#" className="mono" style={{ textDecoration: 'underline' }}>See our reviews on Google</a></p>
      </section>

      <section className="block center campaign" style={{ paddingTop: 0 }}>
        <p className="mono flame-text">Campaign</p>
        <h2 className="display">New in</h2>
        <p className="grey" style={{ margin: '1rem auto', maxWidth: '34rem', lineHeight: 1.6 }}>Considered pieces, shot on the street. Built for the way you actually wear them.</p>
        <p className="mono grey">Scroll to dive</p>
        <div className="dive display" aria-hidden="true">M</div>
        <Link href="/shop?orderby=date" className="btn btn-flame">See the collection</Link>
      </section>
    </>
  );
}
