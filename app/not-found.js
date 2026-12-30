import Link from 'next/link';
export default function NotFound() {
  return (
    <div className="page center">
      <div className="empty-giant display">404</div>
      <p className="display" style={{ fontSize: '2rem' }}>Page not found</p>
      <p style={{ marginTop: '2rem' }}><Link href="/shop" className="btn btn-black">Back to shop</Link></p>
    </div>
  );
}
