export const metadata = { title: 'Track your order – Caliva Brothers' };
export default function Track() {
  return (
    <div className="page">
      <h1 className="display">Track your order</h1>
      <form style={{ maxWidth: 560, marginTop: '2rem' }}>
        <div className="field"><label>Order ID</label><input /></div>
        <div className="field"><label>Email</label><input type="email" /></div>
        <button className="btn btn-black">Track order</button>
      </form>
    </div>
  );
}
