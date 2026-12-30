import Link from 'next/link';
import { inr } from '@/lib/data';

export default function ProductCard({ p }) {
  return (
    <article className="card">
      <Link href={`/product/${p.slug}`} className="card-media" style={{ background: p.tone }}>
        {p.badge && <span className={`badge badge-${p.badge.toLowerCase().replace(' ', '-')}`}>{p.badge}</span>}
        <span className="wishlist" aria-hidden="true">♡</span>
        <span className="card-sizes" aria-hidden="true"><span>(7)</span><span>(7.5)</span><span>(8)</span><span>(9)</span></span>
        <span className="card-arrows" aria-hidden="true"><i>‹</i><i>›</i></span>
        <span className="card-dots" aria-hidden="true"><i className="on" /><i /><i /></span>
      </Link>
      <p className="mono grey card-cat">{p.audience || p.category}</p>
      <h3 className="display card-title"><Link href={`/product/${p.slug}`}>{p.name}</Link></h3>
      <p className="card-price">{inr(p.price)}</p>
    </article>
  );
}
