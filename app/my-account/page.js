export const metadata = { title: 'My account – Caliva Brothers' };
export default function Account() {
  return (
    <div className="page">
      <h1 className="display">My account</h1>
      <div className="account-card">
        <h2 className="display" style={{ fontSize: '1.8rem', marginBottom: '1.4rem' }}>Login</h2>
        <form>
          <div className="field"><label>Email</label><input type="email" /></div>
          <div className="field"><label>Password</label><input type="password" /></div>
          <button className="btn btn-black btn-block">Log in</button>
        </form>
        <p className="mono grey" style={{ marginTop: '1.2rem' }}>New here? Register</p>
      </div>
    </div>
  );
}
