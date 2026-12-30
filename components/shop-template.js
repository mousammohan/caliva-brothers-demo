'use client';
import { useState } from 'react';
import Link from 'next/link';
import { products } from '@/lib/data';
import ProductCard from './product-card';

const sorts = ['Featured', 'Newest', 'Best Selling', 'Top Rated', 'Price: Low to High', 'Price: High to Low'];

export default function ShopTemplate({ title, crumb, intro, count }) {
  const [filters, setFilters] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [sort, setSort] = useState('Featured');
  const [openGroup, setOpenGroup] = useState(null);
  const [shown, setShown] = useState(8);
  const items = count ?? products.length;
  return (
    <div className="page">
      <p className="breadcrumb">
        <Link href="/">Home</Link> <span aria-hidden="true">›</span>{' '}
        {crumb === 'Shop' ? <span>Shop</span> : <><Link href="/shop">Shop</Link> <span aria-hidden="true">›</span> <span>{crumb}</span></>}
      </p>
      <h1 className="display">{title}</h1>
      {intro && <p className="page-intro">{intro}</p>}
      <div className="toolbar">
        <div className="toolbar-row mono">
          <button className="mono-btn" onClick={() => setFilters(true)}>Filters +</button>
          <span className="sort-wrap">
            <button className="mono-btn sort-btn" onClick={() => setSortOpen(!sortOpen)}>Sort by {sortOpen ? '×' : '+'} <span className={sortOpen ? 'brush' : 'grey'}>[{sort}]</span></button>
            {sortOpen && (
              <span className="sort-menu">
                {sorts.map(s => (
                  <button key={s} className={sort === s ? 'on' : ''} onClick={() => { setSort(s); setSortOpen(false); }}>{s}</button>
                ))}
              </span>
            )}
          </span>
        </div>
        <p className="toolbar-count mono grey">[ {items} - Items ]</p>
      </div>
      <div className="grid">{products.slice(0, shown).map(p => <ProductCard key={p.slug} p={p} />)}</div>
      {shown < products.length && <p style={{ textAlign: 'center', marginTop: '2rem' }}><button className="btn btn-outline" onClick={() => setShown(shown + 8)}>Load more</button></p>}
      <nav className="pagination" aria-label="Pages">
        <Link href="#" className="on">1</Link><Link href="#">2</Link><Link href="#">3</Link><Link href="#">4</Link>
      </nav>
      {filters && (
        <>
          <div className="scrim" onClick={() => setFilters(false)} />
          <aside className="drawer">
            <div className="row"><h2 className="display">Filters</h2><button className="drawer-close" onClick={() => setFilters(false)} aria-label="Close filters">×</button></div>
            {Object.entries({ Gender: [['Men', 15], ['Women', 2]], Size: [['7', 9], ['7.5', 11], ['8', 13], ['8.5', 10], ['9', 12], ['10', 6]], Colour: [['Black', 14], ['White', 9], ['Blue', 5], ['Gold', 4]], Price: [['Under ₹2,000', 8], ['₹2,000 – ₹5,000', 17], ['Above ₹5,000', 12]], Availability: [['In stock', 34], ['Sold out', 3]] }).map(([f, opts]) => (
              <div key={f} className="filter-group">
                <button className="filter-row mono" onClick={() => setOpenGroup(openGroup === f ? null : f)}>
                  <span>{f} {openGroup === f ? '×' : '+'}</span>
                  <span className={openGroup === f ? 'brush' : 'grey'}>[All]</span>
                </button>
                {openGroup === f && (
                  <div className="filter-opts">
                    {opts.map(([o, n]) => (
                      <button key={o} className="filter-opt mono"><span>{o}</span><span className="grey">{n}</span></button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </aside>
        </>
      )}
    </div>
  );
}
