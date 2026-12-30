'use client';
import { use, useState } from 'react';
import Link from 'next/link';
import { products, inr } from '@/lib/data';
import ProductCard from '@/components/product-card';

export default function Product({ params }) {
  const { slug } = use(params);
  const p = products.find(x => x.slug === slug) || products[0];
  const [size, setSize] = useState(null);
  const [qty, setQty] = useState(1);
  const [chart, setChart] = useState(false);
  const [zoom, setZoom] = useState(false);
  const sizes = ['3.5', '4', '5', '6', '6.5', '7.5', '8', '9', '9.5', '10.5'];
  return (
    <>
      <div className="pdp">
        <div>
          <p className="breadcrumb">Home › Shop › {p.audience || 'Men'} › {p.category} ›<br /><span className="crumb-current">{p.name}</span></p>
          <div className="gallery-carousel">
            {[1, 2, 3, 4].map(i => <button key={i} className="gallery-slide" onClick={() => setZoom(true)} aria-label="Open product image" />)}
          </div>
          <div className="gallery-dots"><i className="on" /><i /><i /><i /></div>
        </div>
        <div>
          <p className="mono grey">{p.category}</p>
          <h1 className="display">{p.name}</h1>
          <p className="pdp-price">( {inr(p.price)} )</p>
          <p className="grey">Inclusive of all taxes</p>
          <div className="row" style={{ margin: '1.4rem 0' }}><span className="mono stock">● In stock</span><button className="size-guide" onClick={() => setChart(true)}>Size guide</button></div>
          <p className="mono">Size</p>
          <p className="mono size-toggle"><button className="mono-btn grey">EU</button> <button className="mono-btn" style={{ textDecoration: 'underline' }}>UK</button></p>
          <div className="sizes">
            {sizes.map(s => (
              <button key={s} className={size === s ? 'on' : ''}  onClick={() => setSize(s)}>[ {s} ]</button>
            ))}
          </div>
                    <p className="mono" style={{ marginTop: '1.6rem' }}>Colour</p>
          <div className="colours mono">
            <button>[ <i className="swatch swatch-black" /> Black ]</button>
            <button>[ <i className="swatch swatch-white" /> White ]</button>
          </div>
          <div style={{ marginTop: '1.2rem' }}>
            <span className="qty">
              <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease">−</button>
              <span>{qty}</span>
              <button onClick={() => setQty(qty + 1)} aria-label="Increase">+</button>
            </span>
          </div>
          <div className="pdp-actions">
            <button className="btn btn-black btn-block" disabled={!size}>Add to cart</button>
            <a className="btn btn-outline btn-block" href="https://wa.me/?text=Hi%20Caliva%20Brothers%2C%20I%20want%20to%20order" target="_blank" rel="noreferrer">Order on WhatsApp</a>
          </div>
          <p style={{ display: 'flex', gap: '1.6rem', fontWeight: 700 }}><span>♡ Wishlist</span><span>↗ Share</span></p>
          <p className="mono grey" style={{ marginTop: '2rem' }}>⌖ Delivery to your pincode</p>
          <form className="pincode-form">
            <input placeholder="Enter pincode" aria-label="Enter pincode" />
            <button className="btn btn-outline">Check</button>
          </form>
          <div className="trust">
            <span>Pan-India shipping</span><span>48-hour replacement</span><span>Secure checkout</span>
          </div>
          {['Description', 'Specifications', 'Shipping & returns'].map((t, i) => (
            <details key={t} className="accordion" open={i === 0}>
              <summary><span><span className="mono flame-text">0{i + 1} </span><span className="display">{t}</span></span><span>+</span></summary>
              <div>
                <p>Upgrade your everyday style with this piece, featuring a timeless design that pairs effortlessly with casual, streetwear, and smart-casual outfits.</p>
                <h3 className="display" style={{ margin: '1.6rem 0 1rem' }}>Key features</h3>
                <ul className="features">
                  <li>Classic colour combination</li>
                  <li>Timeless silhouette</li>
                  <li>Versatile styling for everyday outfits</li>
                  <li>Available in men's and women's sizes</li>
                  <li>Size range: 36-45</li>
                  <li>Includes a presentation box, keychain, and extra laces</li>
                </ul>
                <p>Inspired product.</p>
                <p>Every order undergoes 3 quality checks before dispatch. If a product does not pass our quality inspection, we reserve the right to cancel the order to ensure only our best-quality products are shipped.</p>
              </div>
            </details>
          ))}
        </div>
      </div>
      <section className="block" style={{ paddingTop: 0 }}>
        <p className="mono grey">You may also like</p>
        <h2 className="display" style={{ fontSize: '2.4rem', margin: '.7rem 0 1.4rem' }}>Related pieces</h2>
        <div className="grid">{products.filter(x => x.slug !== p.slug).slice(0, 8).map(x => <ProductCard key={x.slug} p={x} />)}</div>
      </section>
      <div className="sticky-bar">
        <span className="card-price">{inr(p.price)}</span>
        <button className="btn btn-black" disabled={!size}>Add to cart</button>
      </div>
      {zoom && (
        <div className="modal-wrap zoom-wrap" role="dialog" aria-label="Product image">
          <button className="drawer-close zoom-close" onClick={() => setZoom(false)} aria-label="Close image">×</button>
          <div className="gallery-carousel zoom-carousel">
            {[1, 2, 3, 4].map(i => <div key={i} className="gallery-slide zoom-slide" />)}
          </div>
          <div className="gallery-dots"><i className="on" /><i /><i /><i /></div>
        </div>
      )}
      {chart && (
        <div className="modal-wrap" role="dialog" aria-label="Size chart">
          <div className="size-chart">
            <div className="row"><h2 className="display">Size chart <small>(Unisex footwear)</small></h2><button className="drawer-close" onClick={() => setChart(false)} aria-label="Close size chart">×</button></div>
            <div className="chart-tabs mono"><span className="on">Men's</span><span className="grey">Women's</span></div>
            <table className="chart-table">
              <thead><tr><th>EU</th><th>UK</th></tr></thead>
              <tbody>{[[40,'6.5'],[41,'7.5'],[42,'8'],[43,'9'],[44,'9.5'],[45,'10.5']].map(([eu,uk]) => <tr key={eu}><td>{eu}</td><td>{uk}</td></tr>)}</tbody>
            </table>
            <p className="grey">This chart is for this pair. Makers cut their lasts differently, so the same EU size can be a different UK size from one shoe to the next – the numbers here are the ones for this style. Between two sizes, take the larger.</p>
          </div>
        </div>
      )}
    </>
  );
}
