export const metadata = { title: 'Contact – Caliva Brothers' };
export default function Contact() {
  return (
    <div className="page">
      <h1 className="display">Contact<span className="flame-text">.</span></h1>
      <form style={{ maxWidth: 560, marginTop: '2rem' }}>
        <div className="field"><label>Name</label><input /></div>
        <div className="field"><label>Email</label><input type="email" /></div>
        <div className="field"><label>Order ID (optional)</label><input /></div>
        <div className="field"><label>Message</label><textarea rows={4} /></div>
        <button className="btn btn-black">Send message</button>
      </form>
      <div className="values">
        <div><p className="mono grey">Email</p><p>support@example.com</p></div>
        <div><p className="mono grey">Hours</p><p>Mon–Sat, 10am–7pm IST</p></div>
      </div>
    </div>
  );
}
