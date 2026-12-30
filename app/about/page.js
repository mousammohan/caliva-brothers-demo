export const metadata = { title: 'Who we are – Caliva Brothers' };
export default function About() {
  return (
    <div className="page">
      <div className="row mono"><span className="flame-text">About</span><span className="grey">(Who we are)</span></div>
      <h1 className="display" style={{ borderTop: '1px solid var(--mist)', paddingTop: '1.2rem', marginTop: '1rem' }}>Dress with intent</h1>
      <p className="page-intro" style={{ fontSize: '1.35rem' }}>A considered edit of footwear, watches and everyday carry, selected piece by piece.</p>
      <div className="wide-media display">Store image</div>
      <div className="values">
        {[['Material', 'Chosen for how it feels up close, not just how it photographs.'],
          ['Proportion', 'Sized and shaped to sit right on the body, every day.'],
          ['Finish', 'The small details you notice over time, checked before dispatch.']].map(([t, d], i) => (
          <div key={t}><p className="mono flame-text">0{i + 1}</p><h3 className="display">{t}</h3><p>{d}</p></div>
        ))}
      </div>
    </div>
  );
}
