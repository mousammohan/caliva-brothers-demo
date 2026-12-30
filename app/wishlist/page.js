import Link from 'next/link';
export const metadata = { title: 'Wishlist – Caliva Brothers' };
export default function Wishlist() {
  return (
    <div className="page center">
      <h1 className="display">Wishlist</h1>
      <div className="empty-giant display">Empty</div>
      <p><Link href="/shop" className="btn btn-black">Continue shopping</Link></p>
    </div>
  );
}
