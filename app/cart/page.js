import Link from 'next/link';
import { products } from '@/lib/data';
import ProductCard from '@/components/product-card';
export const metadata = { title: 'Your Bag – Caliva Brothers' };
export default function Cart() {
  return (
    <div className="page">
      <p className="breadcrumb">Home / Cart</p>
      <h1 className="display">Your Bag</h1>
      <div className="empty-giant display">Empty</div>
      <p className="center" style={{ marginBottom: '3rem' }}><Link href="/shop" className="btn btn-black">Continue shopping</Link></p>
      <h2 className="display" style={{ fontSize: '2rem', marginBottom: '1.2rem' }}>Popular products</h2>
      <div className="rail">{products.slice(0, 6).map(p => <ProductCard key={p.slug} p={p} />)}</div>
    </div>
  );
}
